const $=id=>document.getElementById(id), day=86400000,today=Math.floor(Date.now()/day),iso=n=>new Date(n*day).toISOString().slice(0,10)
const names=['OpenAI','Gemini'],colors=['#7055ed','#20bba5'],fmt=n=>n.toLocaleString('en-US'),short=n=>n>=1e6?(n/1e6).toFixed(2)+'M':n>=1000?+(n/1000).toFixed(1)+'K':fmt(n)
const icon=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`
document.querySelectorAll('[data-i]').forEach(e=>e.innerHTML=icon(e.dataset.i))
const logos=['<img alt="OpenAI" src="data:image/svg+xml;base64,PHN2ZyBmaWxsPSJjdXJyZW50Q29sb3IiIGZpbGwtcnVsZT0iZXZlbm9kZCIgaGVpZ2h0PSIxZW0iIHN0eWxlPSJmbGV4Om5vbmU7bGluZS1oZWlnaHQ6MSIgdmlld0JveD0iMCAwIDI0IDI0IiB3aWR0aD0iMWVtIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjx0aXRsZT5PcGVuQUk8L3RpdGxlPjxwYXRoIGQ9Ik05LjIwNSA4LjY1OHYtMi4yNmMwLS4xOS4wNzItLjMzMy4yMzgtLjQyOGw0LjU0My0yLjYxNmMuNjE5LS4zNTcgMS4zNTYtLjUyMyAyLjExNy0uNTIzIDIuODU0IDAgNC42NjIgMi4yMTIgNC42NjIgNC41NjYgMCAuMTY3IDAgLjM1Ny0uMDI0LjU0N2wtNC43MS0yLjc1OWEuNzk3Ljc5NyAwIDAwLS44NTYgMGwtNS45NyAzLjQ3M3ptMTAuNjA5IDguOFYxMi4wNmMwLS4zMzMtLjE0My0uNTctLjQyOS0uNzM3bC01Ljk3LTMuNDczIDEuOTUtMS4xMThhLjQzMy40MzMgMCAwMS40NzYgMGw0LjU0MyAyLjYxN2MxLjMwOS43NiAyLjE4OSAyLjM3OCAyLjE4OSAzLjk0OCAwIDEuODA4LTEuMDcgMy40NzMtMi43NiA0LjE2M3pNNy44MDIgMTIuNzAzbC0xLjk1LTEuMTQyYy0uMTY3LS4wOTUtLjIzOS0uMjM4LS4yMzktLjQyOFY1Ljg5OWMwLTIuNTQ1IDEuOTUtNC40NzIgNC41OTEtNC40NzIgMSAwIDEuOTI3LjMzMyAyLjcxMi45MjhMOC4yMyA1LjA2N2MtLjI4NS4xNjYtLjQyOC40MDQtLjQyOC43Mzd2Ni44OTh6TTEyIDE1LjEyOGwtMi43OTUtMS41N3YtMy4zM0wxMiA4LjY1OGwyLjc5NSAxLjU3djMuMzNMMTIgMTUuMTI4em0xLjc5NiA3LjIzYy0xIDAtMS45MjctLjMzMi0yLjcxMi0uOTI3bDQuNjg2LTIuNzEyYy4yODUtLjE2Ni40MjgtLjQwNC40MjgtLjczN3YtNi44OThsMS45NzQgMS4xNDJjLjE2Ny4wOTUuMjM4LjIzOC4yMzguNDI4djUuMjMzYzAgMi41NDUtMS45NzQgNC40NzItNC42MTQgNC40NzJ6bS01LjYzNy01LjMwM2wtNC41NDQtMi42MTdjLTEuMzA4LS43NjEtMi4xODgtMi4zNzgtMi4xODgtMy45NDhBNC40ODIgNC40ODIgMCAwMTQuMjEgNi4zMjd2NS40MjNjMCAuMzMzLjE0My41NzEuNDI4LjczOGw1Ljk0NyAzLjQ0OS0xLjk1IDEuMTE4YS40MzIuNDMyIDAgMDEtLjQ3NiAwem0tLjI2MiAzLjljLTIuNjg4IDAtNC42NjItMi4wMjEtNC42NjItNC41MTkgMC0uMTkuMDI0LS4zOC4wNDctLjU3bDQuNjg2IDIuNzFjLjI4Ni4xNjcuNTcxLjE2Ny44NTYgMGw1Ljk3LTMuNDQ4djIuMjZjMCAuMTktLjA3LjMzMy0uMjM3LjQyOGwtNC41NDMgMi42MTZjLS42MTkuMzU3LTEuMzU2LjUyMy0yLjExNy41MjN6bTUuODk5IDIuODNhNS45NDcgNS45NDcgMCAwMDUuODI3LTQuNzU2QzIyLjI4NyAxOC4zMzkgMjQgMTUuODQgMjQgMTMuMjk2YzAtMS42NjUtLjcxMy0zLjI4Mi0xLjk5OC00LjQ0OC4xMTktLjUuMTktLjk5OS4xOS0xLjQ5OCAwLTMuNDAxLTIuNzU5LTUuOTQ3LTUuOTQ2LTUuOTQ3LS42NDIgMC0xLjI2LjA5NS0xLjg4LjMxQTUuOTYyIDUuOTYyIDAgMDAxMC4yMDUgMGE1Ljk0NyA1Ljk0NyAwIDAwLTUuODI3IDQuNzU3QzEuNzEzIDUuNDQ3IDAgNy45NDUgMCAxMC40OWMwIDEuNjY2LjcxMyAzLjI4MyAxLjk5OCA0LjQ0OC0uMTE5LjUtLjE5IDEtLjE5IDEuNDk5IDAgMy40MDEgMi43NTkgNS45NDYgNS45NDYgNS45NDYuNjQyIDAgMS4yNi0uMDk1IDEuODgtLjMwOWE1Ljk2IDUuOTYgMCAwMDQuMTYyIDEuNzEzeiI+PC9wYXRoPjwvc3ZnPg==">','<svg aria-label="Gemini" viewBox="0 0 24 24"><defs><linearGradient id="blue" x2="1" y2="1"><stop stop-color="#ee556a"/><stop offset=".46" stop-color="#8174f3"/><stop offset=".75" stop-color="#3688fa"/><stop offset="1" stop-color="#42d8ca"/></linearGradient></defs><path fill="url(#blue)" d="M12 0Q13 11 24 12Q13 13 12 24Q11 13 0 12Q11 11 12 0"/></svg>']
let saved=[],visible=[],current={connected:[]}
const sum=a=>a.reduce((x,y)=>x+y,0)
function render(){
 const n=+$('days').value, data=saved
 const dates=Array.from({length:2*n},(_,i)=>iso(today-2*n+i+1)), byDate=new Map(dates.map(d=>[d,[0,0]]))
 for(const r of data)if(byDate.has(r.date))byDate.get(r.date)[names.indexOf(r.provider)]+=r.input+r.output
 visible=data.filter(r=>r.date>=dates[n]&&r.date<=dates.at(-1))
 const series=[...byDate.values()],values=series.slice(n),totals=[0,1].map(i=>sum(values.map(v=>v[i]))),total=sum(totals)
 $('cards').innerHTML=['Total tokens',...names].map((label,i)=>{
 const a=series.map(v=>i?v[i-1]:sum(v)),now=sum(a.slice(n)),prev=sum(a.slice(0,n)),delta=prev?(now-prev)*100/prev:0,c=['#7055ed','#13ac91','#4588fc'][i]
 const s=a.slice(-Math.min(n,22)),y=v=>48-v/Math.max(1,...s)*43,x=j=>j*140/(s.length-1)
 let line='M0 '+y(s[0])
 s.slice(1).forEach((v,j)=>{let m=x(j+.5);line+=' C'+m+' '+y(s[j])+' '+m+' '+y(v)+' '+x(j+1)+' '+y(v)})
 return `<article class=card><div class=label><span class=badge style="background:${['#eeeaff','#e4faf4','#ecf4ff'][i]}">${i?logos[i-1]:icon('M4 19v-6m6 6V5m6 14V9m5 10V3')}</span>${label}</div><div class=num title="${fmt(now)}">${short(now)}</div><small>${prev?`<span class=trend style="color:${delta<0?'#c0445e':''}">${delta<0?'−':'+'} ${Math.abs(delta).toFixed(1)}%</span>vs previous ${n} days`: 'No prior usage'}</small><svg class=spark viewBox="0 0 140 56" preserveAspectRatio="none"><defs><linearGradient id="g${i}" x2="0" y2="1"><stop stop-color="${c}" stop-opacity=".22"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></linearGradient></defs><path d="${line} V56 H0Z" fill="url(#g${i})"/><path d="${line}" stroke="${c}" stroke-width="2.3" fill="none"/></svg></article>`
 }).join('')
 const pct=total?100*totals[0]/total:0
 $('split').innerHTML=`<div class=ring style="background:${!total?'#eee':pct===100?colors[0]:!pct?colors[1]:'conic-gradient(var(--p) 0 '+(pct-.4)+'%, white 0 '+(pct+.4)+'%,var(--t) 0 99.6%,white 0)'}"><div class=core><b>${short(total)}</b><small>Total tokens</small></div></div>`+names.map((p,i)=>`<div class="row share"><span><i class=dot style="background:${colors[i]}"></i>${p}</span><span class=push>${short(totals[i])}</span><b>${(total?(i?100-pct:pct):0).toFixed(1)}%</b></div>`).join('')
 const size=$('interval').value==='Daily'?1:7,groups=[]
 values.forEach((v,i)=>{if(i%size===0)groups.push([0,0]);v.forEach((z,j)=>groups.at(-1)[j]+=z)})
 const max=Math.max(4,...groups.map(sum)),unit=10**Math.floor(Math.log10(max/4)),top=Math.ceil(max/4/unit)*unit*4
 const date=i=>new Date(dates[n+i]).toLocaleDateString('en-US',{month:'short',day:'numeric',timeZone:'UTC'})
 const ticks=Math.ceil(groups.length/($('plot').clientWidth<420?4:7))
 $('plot').innerHTML=Array.from({length:5},(_,i)=>`<div class=line style="bottom:${i*25}%"><span>${short(top*i/4)}</span></div>`).join('')+ '<div class=bars>'+groups.map((v,i)=>`<div class=col tabindex=0><div class=bar style="height:${100*sum(v)/top}%"><div style="height:${100*v[1]/(sum(v)||1)}%;background:var(--t)"></div></div>${i%ticks?'':'<span class=tick>'+date(i*size)+'</span>'}</div>`).join('')+'</div><div hidden class=tip></div>'
 const tip=document.querySelector('.tip')
 document.querySelectorAll('.col').forEach((el,i)=>{
 const v=groups[i],label=date(i*size)+(size>1?' – '+date(Math.min(n-1,i*size+size-1)):'')
 el.setAttribute('aria-label',label+' OpenAI '+v[0]+' Gemini '+v[1])
 el.onfocus=el.onmouseenter=()=>{tip.hidden=false;tip.style.left=i<groups.length/2?el.offsetLeft+el.offsetWidth+'px':Math.max(0,el.offsetLeft-165)+'px';tip.innerHTML='<b>'+label+'</b><br>OpenAI '+fmt(v[0])+'<br>Gemini '+fmt(v[1])+'<br>Total '+fmt(sum(v))}
 el.onblur=el.onmouseleave=()=>tip.hidden=true
 })
 const map=new Map()
 for(const r of visible){
 if($('provider').selectedIndex&&$('provider').value!==r.provider)continue
 const k=r.provider+r.model
 if(!map.has(k))map.set(k,{...r,input:0,output:0,requests:0,total:0})
 const m=map.get(k);m.input+=r.input;m.output+=r.output;m.requests+=r.requests;m.total+=r.input+r.output
 }
 $('models').replaceChildren()
 for(const m of [...map.values()].sort((a,b)=>b.total-a.total)){
 const tr=$('models').insertRow()
 tr.insertCell().innerHTML='<div class=row>'+logos[names.indexOf(m.provider)]+'</div>'
 tr.cells[0].firstChild.append(m.model)
 for(const k of ['requests','input','output','total'])tr.insertCell().textContent=fmt(m[k])
 }
 if(!map.size)$('models').innerHTML='<tr><td colspan=5>No usage for this selection</td></tr>'
}
const fields=['date','provider','model','input','output','requests']
function csv(rows,file){
 const link=document.createElement('a')
 link.href=URL.createObjectURL(new Blob([[fields.join(','),...rows.map(r=>fields.map(k=>'"'+String(r[k]).replace(/^[=+@-]/,"'$&").replaceAll('"','""')+'"').join(','))].join('\n')],{type:'text/csv'}))
 link.download=file+'.csv';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),1000)
}
$('download').onclick=()=>csv(visible,(saved?'usage':'demo-usage')+'-'+$('days').value+'d')
const has=k=>current.connected.includes(k)
const activeAI=()=>has('admin')?'admin':'openai'
const offline='Start the Node server to connect keys. See the repository README for setup.'
let serial=0
async function api(path,payload){
 if(location.protocol!=='https:'&&!['localhost','127.0.0.1'].includes(location.hostname))throw Error('Use HTTPS or localhost to connect keys.')
 const r=await fetch('/api/'+path,payload?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)}:{cache:'no-store'})
 if(!r.headers.get('content-type')?.includes('application/json'))throw Error(offline)
 const data=await r.json()
 if(!r.ok)throw Error(data)
 return data
}
function connections(){
 $('aiStatus').textContent=has('admin')?current.error|| (current.pending?'Syncing…':'Admin key connected'):has('openai')?'Project key saved · waiting for routed calls or reporting usage':'Disconnected'
 $('gStatus').textContent=has('gemini')?'Key saved · usage recorded on successful routed calls':'Disconnected'
 $('aiClear').hidden=!has(activeAI())
 $('gClear').hidden=!has('gemini')
 $('aiRoute').hidden=!has('openai')
 $('gRoute').hidden=!has('gemini')
 $('aiRoute').textContent='OpenAI SDK base URL · '+location.origin+'/openai/v1'
 $('gRoute').textContent='Google Gen AI SDK base URL · '+location.origin+'/gemini'
 $('routing').hidden=!has('openai')&&!has('gemini')
 $('token').value=current.token||''
}
async function update(){
 if(Math.floor(Date.now()/day)!==today)return location.reload()
 const id=++serial
 try{
  const data=await api('status')
  if(id!==serial)return
  current=data
  saved=data.rows
  $('mode').textContent=!data.connected.length?'Set up':data.error?'Sync error':data.pending?'Syncing':'Tracking'
  $('summary').textContent=[has('admin')?('OpenAI · '+(data.synced?'last sync '+new Date(data.synced).toLocaleString():'waiting for sync')):has('openai')?'OpenAI · routed calls':'',has('gemini')?'Gemini · routed calls':''].filter(Boolean).join('   /   ')||'Select API keys to start automatic tracking.'
  $('state').textContent=data.error||(!saved.length&&data.connected.length&&!data.pending?'No usage received yet. Project keys only count calls routed through this server.':'')
  connections()
  render()
 }catch(e){$('state').textContent=e.message;$('mode').textContent='Offline';$('summary').textContent='Automatic updates unavailable.'}
}
$('kind').onchange=()=>$('help').textContent=$('kind').value==='admin'?'Sync organization completions every 5 minutes. Requires an OpenAI organization admin key.':'Change your client’s base URL and key after connecting. Only routed calls count.'
$('manage').onclick=()=>{
 $('status').textContent=''
 $('kind').value=has('openai')?'openai':'admin'
 $('kind').onchange()
 $('modal').showModal()
}
document.querySelector('.close').onclick=()=>$('modal').close()
$('modal').onclose=()=>{$('aiKey').value=$('gKey').value='';$('token').type='password';$('reveal').textContent='Show token'}
$('reveal').onclick=()=>{
 const show=$('token').type==='password'
 $('token').type=show?'text':'password'
 $('reveal').textContent=show?'Hide token':'Show token'
}
async function change(kind,input,clear=false){
 const key=clear?'':$(input).value.trim()
 if(!clear&&!key)return $('status').textContent='Enter a key to connect.'
 if(has(kind==='gemini'?kind:activeAI())&&!confirm('Clear stored usage for this provider and '+(clear?'disconnect':'replace the key')+'?'))return
 try{
  await api('keys',{kind,key})
  $(input).value=''
  $('status').textContent=clear?'Disconnected.':kind==='admin'?'Sync started.':'Key saved. Complete client setup below.'
  await update()
 }catch(e){$('status').textContent=e.message}
}
$('aiConnect').onclick=()=>change($('kind').value,'aiKey')
$('gConnect').onclick=()=>change('gemini','gKey')
$('gClear').onclick=()=>change('gemini','gKey',true)
$('aiClear').onclick=()=>change(activeAI(),'aiKey',true)
for(const id of ['interval','provider','days'])$(id).onchange=render
window.onresize=render
document.addEventListener('visibilitychange',()=>{if(!document.hidden)update()})
render()
update()
setInterval(()=>{if(!document.hidden)update()},5000)

// A manual check never reloads a tab or clears the user's offline data.
document.addEventListener("click", async event => {
  const button = event.target.closest?.("#refreshNow");
  if (!button || button.disabled) return;
  const status = document.getElementById("appUpdateStatus");
  if (!/^https?:$/.test(location.protocol)) {
    status.textContent = "Open the hosted app to check for updates.";
    return;
  }
  const controller = new AbortController();
  const deadline = setTimeout(() => controller.abort(), 20000);
  button.disabled = true;
  status.textContent = "Checking for updates…";
  try {
    const current = document.querySelector('meta[name="tokenboard-version"]').content;
    async function readVersion(token) {
      const url = new URL("./", location.href);
      url.searchParams.set("app-check", token);
      const response = await fetch(url, {
        cache: "no-store", redirect: "error", mode: "same-origin", signal: controller.signal
      });
      if (!response.ok) throw Error("App unavailable");
      const text = await response.text();
      const version = text.match(/<meta name="tokenboard-version" content="(\d+\.\d+(?:\.\d+)?)"/)?.[1];
      if (!version) throw Error("Unrecognised release");
      return version;
    }
    const latest = await readVersion(String(Date.now()));
    if (latest === current) {
      status.textContent = "Up to date · v" + current;
      return;
    }
    if (latest.localeCompare(current, "en", {numeric: true}) < 0) {
      status.textContent = "This copy is newer than the hosted version.";
      return;
    }
    if (!button.isConnected) return;
    if (!button.isConnected || controller.signal.aborted) return;
    status.textContent = "Version " + latest + " is available. Save any changes before opening it. ";
    const open = document.createElement("button");
    open.type = "button";
    open.className = button.className;
    open.textContent = "Open update";
    open.onclick = async () => {
      if (open.isConnected) location.reload();
    };
    status.append(open);
  } catch {
    status.textContent = "Couldn’t check for updates. Check your connection and try again.";
  } finally {
    clearTimeout(deadline);
    button.disabled = false;
  }
});
