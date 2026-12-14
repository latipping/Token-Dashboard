import test from 'node:test'
import assert from 'node:assert/strict'
import {dashboard} from './server.mjs'
import {mkdtempSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {once} from 'node:events'

test('authenticated sync, pagination, streaming usage and restart',async t=>{
 const dir=mkdtempSync(join(tmpdir(),'dashboard-'))
 const password='local-test-password'
 let calls=0
 async function fake(url,opt){
  if(url.startsWith('https://api.openai.com/v1/organization/')){
   calls++
   assert.equal(opt.headers.Authorization,'Bearer sk-admin-example')
   const page=url.includes('page=next')
   return Response.json({data:[{start_time:Math.floor(Date.now()/1000),results:[{model:page?'B':'A',input_tokens:10,output_tokens:5,num_model_requests:1}]}],has_more:!page,next_page:page?null:'next'})
  }
  if(url==='https://api.openai.com/v1/responses')return Response.json({model:'test',usage:{input_tokens:21,output_tokens:4}})
  assert.equal(opt.headers['x-goog-api-key'],'gemini-key-example')
  assert.equal(url,'https://generativelanguage.googleapis.com/v1beta/models/test:streamGenerateContent?alt=sse')
  return new Response([4,12].map(n=>'data: '+JSON.stringify({usageMetadata:{promptTokenCount:3,totalTokenCount:n}})+'\n\n').join(''),{headers:{'content-type':'text/event-stream'}})
 }
 let server,base
 async function start(){
  server=dashboard(dir,fake,password).listen(0,'127.0.0.1')
  await once(server,'listening')
  base='http://127.0.0.1:'+server.address().port
 }
 await start()
 t.after(()=>{server.close();rmSync(dir,{recursive:true})})
 const call=(path,obj,authorization='Basic '+Buffer.from('owner:'+password).toString('base64'))=>fetch(base+path,{method:obj?'POST':'GET',body:JSON.stringify(obj),headers:{authorization,'Content-Type':'application/json'}})
 const status=async()=> (await call('/api/status')).json()
 assert.equal((await call('/api/status',undefined,'')).status,401)
 await call('/api/keys',{kind:'admin',key:'sk-admin-example'})
 let s=await status()
 assert.equal(calls,2)
 assert.equal(s.rows.length,2)
 assert(!JSON.stringify(s).includes('sk-admin'))
 await call('/api/refresh',{})
 assert.equal((await status()).rows.length,2)
 await call('/api/keys',{kind:'gemini',key:'gemini-key-example'})
 const path='/gemini/v1beta/models/test:streamGenerateContent'
 assert.equal((await call(path,{},'Bearer invalid')).status,401)
 const auth='Bearer '+s.token
 await (await call(path,{},auth)).text()
 assert.equal((await status()).rows.at(-1).output,9)
 await call('/api/keys',{kind:'openai',key:'sk-project-example'})
 await (await call('/openai/v1/responses',{},auth)).text()
 server.close()
 await start()
 s=await status()
 assert.deepEqual(s.rows.map(r=>r.input),[3,21])
 assert.equal(s.token,auth.slice(7))
})
