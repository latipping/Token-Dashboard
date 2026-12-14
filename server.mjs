import http from 'node:http'
import {readFileSync,writeFileSync,renameSync,mkdirSync,existsSync} from 'node:fs'
import {randomBytes,createHash,timingSafeEqual} from 'node:crypto'
import {join} from 'node:path'
import {homedir} from 'node:os'
import {once} from 'node:events'
import {pathToFileURL} from 'node:url'

const day=86400000
const date=ms=>new Date(ms).toISOString().slice(0,10)
const equal=(a,b)=>timingSafeEqual(...[a,b].map(x=>createHash('sha256').update(x).digest()))
export function dashboard(dir,request=fetch,password=''){
 mkdirSync(dir,{recursive:true,mode:0o700})
 const file=join(dir,'usage.json')
 const db=existsSync(file)?JSON.parse(readFileSync(file,'utf8')):{token:randomBytes(24).toString('hex'),rows:[],keys:{},synced:null}
 function persist(){
  writeFileSync(file+'.tmp',JSON.stringify(db),{mode:0o600})
  renameSync(file+'.tmp',file)
 }
 if(!db.token)db.token=randomBytes(24).toString("hex")
 persist()
 let error='',pending,revision=0
 function refresh(){
  if(!db.keys.admin)return
  if(pending)return pending
  const version=revision
  pending=(async()=>{
   const today=Math.floor(Date.now()/day)
   const start=db.synced?Math.max(today-179,Math.floor(Date.parse(db.synced)/day)-2):today-179
   const rows=[]
   let page
   do{
    const q=new URLSearchParams({start_time:start*86400,bucket_width:'1d',group_by:'model',limit:'31'})
    if(page)q.set('page',page)
    const r=await request('https://api.openai.com/v1/organization/usage/completions?'+q,{headers:{Authorization:'Bearer '+db.keys.admin},signal:AbortSignal.timeout(20000),redirect:'error'})
    if(!r.ok)throw Error(String(r.status))
    const body=await r.json()
    for(const bucket of body.data)for(const item of bucket.results)rows.push({provider:'OpenAI',date:date(bucket.start_time*1000),model:item.model||'Unknown',input:item.input_tokens,output:item.output_tokens,requests:item.num_model_requests})
    page=body.has_more?body.next_page:null
   }while(page&&revision===version)
   if(revision!==version)return
   db.rows=db.rows.filter(x=>x.date>=date((today-179)*day)&&(x.provider!=='OpenAI'||x.date<date(start*day))).concat(rows)
   db.synced=new Date().toISOString()
   persist()
   error=''
  })().catch(e=>{if(revision===version)error='OpenAI sync failed '+(/^\d{3}$/.test(e.message)?'('+e.message+')':'')+'. Check the admin key and connection. Retrying in 5 minutes.'}).finally(()=>{pending=null;if(version!==revision)refresh()})
  return pending
 }
 function record(provider,model,u){
  const input=u.promptTokenCount??u.prompt_tokens??u.input_tokens??0
  const output=u.totalTokenCount!=null?u.totalTokenCount-input:u.completion_tokens??u.output_tokens
  if(![input,output].every(n=>Number.isSafeInteger(n)&&n>=0))return
  const today=date(Date.now())
  let row=db.rows.find(x=>x.provider===provider&&x.model===model&&x.date===today)
  if(!row){row={provider,model,date:today,input:0,output:0,requests:0};db.rows.push(row)}
  row.input+=input;row.output+=output;row.requests++
  db.rows=db.rows.filter(x=>x.date>=date(Date.now()-179*day))
  persist()
 }
 refresh()
 const timer=setInterval(refresh,300000)
 timer.unref()
 const server=http.createServer(async(req,res)=>{
  res.setHeader('Cache-Control','no-store')
  res.setHeader('X-Content-Type-Options','nosniff')
  res.setHeader('Content-Security-Policy',"default-src 'self'; img-src 'self' data:; style-src 'unsafe-inline'; frame-ancestors 'none'; base-uri 'none'")
  function send(status,obj){
   res.writeHead(status,{'Content-Type':'application/json'})
   res.end(JSON.stringify(obj))
  }
  try{
   const url=new URL(req.url,'http://localhost'),path=url.pathname
   const gem=path.match(/^\/gemini\/(v1(?:beta)?)\/models\/([a-zA-Z0-9._-]+):(generateContent|streamGenerateContent)$/)
   const ai=/^\/openai\/v1\/(chat\/completions|responses)$/.test(path)
   const auth=req.headers.authorization||''
   const dashboardAuth='Basic '+Buffer.from('owner:'+password).toString('base64')
   if(!gem&&!ai){
    if(!password&&!/^(localhost|127\.0\.0\.1)(:\d+)?$/.test(req.headers.host||''))return send(403,'Local access only')
    if(password&&!equal(auth,dashboardAuth)){
     res.setHeader('WWW-Authenticate','Basic realm="Tokenboard"')
     return send(401,'Sign in as owner')
    }
    if(req.headers['sec-fetch-site']==='cross-site'&&path.startsWith('/api/'))return send(403,'Cross-site request blocked')
   }else if(!equal(auth.replace(/^Bearer /,'' )||req.headers['x-goog-api-key']||url.searchParams.get('key')||'',db.token))return send(401,'Use the dashboard routing token')
   if(req.method==='GET'){
    if(path==='/api/status')return send(200,{rows:db.rows,connected:Object.keys(db.keys),token:db.token,synced:db.synced,error,pending:!!pending})
    if(['/','/index.html','/app.js'].includes(path)){
     res.setHeader('Content-Type',path==='/app.js'?'text/javascript':'text/html; charset=utf-8')
     return res.end(readFileSync(new URL(path==='/app.js'?'./app.js':'./index.html',import.meta.url)))
    }
    return send(404,'Unknown path')
   }
   if(req.method!=='POST'||!/^application\/json\b/i.test(req.headers['content-type']||''))return send(400,'Expected JSON')
   const chunks=[]
   let size=0
   for await(const chunk of req){size+=chunk.length;if(size>(gem||ai?32000000:4096))return send(413,'Request too large');chunks.push(chunk)}
   const body=JSON.parse(Buffer.concat(chunks))
   if(path==='/api/keys'){
    const {kind,key}=body
    if(!['admin','gemini','openai'].includes(kind)||typeof key!=='string'||(key&&!/^[!-~]{12,512}$/.test(key)))return send(400,'Check your key format')
    if(kind==='admin'&&key&&!key.startsWith('sk-admin-'))return send(400,'Use an organization admin key for history')
    if(kind==='openai'&&key.startsWith('sk-admin-'))return send(400,'Use a project key for routed requests')
    if(db.keys[kind]===key)return send(200,true)
    const provider=kind==='gemini'?'Gemini':'OpenAI'
    db.rows=db.rows.filter(r=>r.provider!==provider)
    if(provider==='OpenAI'){
     revision++;db.synced=null;error=''
     delete db.keys.admin;delete db.keys.openai
    }
    if(key)db.keys[kind]=key
    else delete db.keys[kind]
    persist()
    if(kind==='admin')refresh()
    return send(200,true)
   }
   if(path==='/api/refresh'){refresh();return send(200,true)}
   if(!gem&&!ai)return send(404,'Unknown path')
   const kind=gem?'gemini':'openai',key=db.keys[kind]
   if(!key)return send(409,'Connect a project key first')
   const endpoint=gem?'https://generativelanguage.googleapis.com'+path.slice(7)+(gem[3]==='streamGenerateContent'?'?alt=sse':''):'https://api.openai.com'+path.slice(7)
   if(ai&&body.stream&&path.endsWith('completions'))body.stream_options={...body.stream_options,include_usage:true}
   const headers={'Content-Type':'application/json',...(gem?{'x-goog-api-key':key}:{Authorization:'Bearer '+key})}
   const upstream=await request(endpoint,{method:'POST',headers,body:JSON.stringify(body),signal:AbortSignal.timeout(600000),redirect:'error'})
   const stream=upstream.headers.get('content-type')?.includes('text/event-stream')
   res.writeHead(upstream.status,{'Content-Type':stream?'text/event-stream':'application/json'})
   let usage,model=gem?gem[2]:body.model,buffer=''
   function inspect(raw){
    try{
     const parsed=JSON.parse(raw),data=parsed.response||parsed
     if(data.usageMetadata||data.usage){usage=data.usageMetadata||data.usage;model=data.modelVersion||data.model||model}
    }catch{}
   }
   for await(const chunk of upstream.body.pipeThrough(new TextDecoderStream())){
    if(res.destroyed)return
    if(!res.write(chunk))await once(res,'drain',{signal:AbortSignal.timeout(30000)})
    buffer+=chunk
    if(stream){
     const lines=buffer.split('\n');buffer=lines.pop()
     for(const l of lines)if(l.startsWith('data:'))inspect(l.slice(5))
    }
   }
   inspect(buffer.replace(/^data:/,''))
   if(upstream.ok&&usage&&db.keys[kind]===key)record(gem?'Gemini':'OpenAI',model||'Unknown',usage)
   res.end()
  }catch(e){if(!res.headersSent)send(502,'Request failed. Check connection, key and server storage.');else res.end()}
 })
 server.on('close',()=>clearInterval(timer))
 return server
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 const pass=process.env.DASHBOARD_PASSWORD||''
 if(pass&&pass.length<16)throw Error('Use a dashboard password of at least 16 characters')
 const port=Number(process.env.PORT||3000)
 dashboard(process.env.DATA_DIR||join(homedir(),'.tokenboard'),fetch,pass).listen(port,pass?'0.0.0.0':'127.0.0.1',()=>console.log('Tokenboard listening on port '+port))
}
