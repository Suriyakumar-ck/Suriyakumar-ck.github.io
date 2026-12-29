import {Lenis} from './lib/lenis.js'
 
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const menu=$('#menu'),nav=$('nav')
let paused=reduced.matches||sessionStorage.getItem('motion')==='off',busy=false,lenis
const home=!!$('#world')
menu.onclick=()=>menu.setAttribute('aria-expanded',nav.classList.toggle('open'))
function close(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}
addEventListener('keydown',e=>{if(e.key==='Escape')close()})
function motion(){
 document.body.classList.toggle('paused',paused)
 lenis?.destroy();lenis=null
 if(!paused&&!home){
  lenis=new Lenis({lerp:.105,autoRaf:true})
  lenis.on('scroll',ScrollTrigger.update)
 }
}
gsap.registerPlugin(ScrollTrigger)
motion()
for(const button of all('[data-filter]'))button.onclick=()=>{
 for(const b of all('[data-filter]'))b.setAttribute('aria-pressed',b===button)
 for(const tile of all('[data-category]')){
  tile.hidden=!(button.dataset.filter==='All'||tile.dataset.category===button.dataset.filter)
 }
 if(!reduced.matches&&window.gsap)gsap.fromTo('.tile:not([hidden])',{y:30,opacity:.2},{y:0,opacity:1,duration:.44,stagger:.055,overwrite:true,ease:'power3.out'})
 window.ScrollTrigger?.refresh()
}
const result=$('#result')
if($('#area')){
 const area=$('#area')
 area.oninput=()=>{result.textContent=area.value&&area.validity.valid?(Number(area.value)/435.6).toLocaleString('en-IN',{maximumFractionDigits:3})+' cents':'Enter an area from 0 to 10,000,000 sq ft.'}
 area.oninput()
}
if($('#price')){
 const stock=[['Drop earrings',450,true],['Gold-tone jhumkas',890,false],['Glass bangles',1250,true],['Necklace set',2450,true]]
 function filter(){
  const max=Number($('#price').value)
  $('#budget').textContent='₹'+max.toLocaleString('en-IN')
  const filtered=stock.filter(([,amount,ready])=>amount<=max&&(ready||!$('#stock').checked))
  $('#products').innerHTML=filtered.map(([item,amount,ready])=>'<div><span>'+item+(ready?'':' · Sold out')+'</span> ₹'+amount.toLocaleString('en-IN')+'</div>').join('')
  result.textContent=filtered.length+(filtered.length===1?' match':' matches')
 }
 $('#price').oninput=filter;$('#stock').onchange=filter;filter()
}
if($('.menuChoices')){
 result.textContent='Choose your dishes'
 all('.menuChoices button').forEach(b=>b.onclick=()=>{
  const active=b.getAttribute('aria-pressed')!=='true'
  b.setAttribute('aria-pressed',active);b.lastElementChild.textContent=active?'✓':'+'
  const choices=all('.menuChoices [aria-pressed=true]').map(a=>a.firstChild.textContent)
  result.textContent=choices.length?'Party list · '+choices.join(', '):'Choose your dishes'
 })
}
const sample=$('#sample')
if(sample){
 const orders=[['Delivered',24000],['Pending',12000],['Delivered',18000],['Cancelled',6000]]
 function refresh(){
  const v=sample.value
  if(sample.dataset.sql==='true'){
   const rows=orders.filter(r=>v==='All'||r[0]===v)
   $('.insight').textContent=v==='All'?'Including pending and cancelled orders adds ₹18,000 to the delivered total.':v==='Delivered'?'This view counts only orders that reached the customer.':'These orders are excluded from delivered sales.'
   $('#orders').innerHTML=rows.map(([state,total])=>'<tr><td>'+state+'</td><td>₹'+total.toLocaleString('en-IN')+'</td></tr>').join('')
   $('#code').textContent='SELECT SUM(amount) AS sales\nFROM orders'+(v==='All'?'':"\nWHERE status = '"+v+"'")+';'
   $('#result').textContent='₹'+rows.reduce((s,r)=>s+r[1],0).toLocaleString('en-IN')+' across '+rows.length+(rows.length===1?' order':' orders')
  }else{
   const [plan,made,rejected]=[[1000,960,24],[600,580,10],[400,380,14]][Number(v)],accepted=made-rejected
   $('#bar').style.width=(100*accepted/plan)+'%'
   $('#bad').style.width=(rejected/plan*100)+'%'
   $('.insight').textContent=((accepted/plan)*100).toFixed(1)+'% of target. Of the '+(plan-accepted)+' missing units, '+(plan-made)+' were never built and '+rejected+' failed inspection.'
   $('#math').textContent=made+' produced − '+rejected+' rejected = '+accepted+' accepted'
   $('#result').textContent=accepted+' accepted of '+plan+' planned · '+(plan-accepted)+' short'
  }
 }
 sample.onchange=refresh;refresh()
}

let fly,render,progress=0,ctx,gain,noise
function audio(){
 if(!ctx){
  ctx=new AudioContext()
  gain=ctx.createGain();gain.gain.value=0;gain.connect(ctx.destination)
  const b=ctx.createBuffer(1,ctx.sampleRate*4,ctx.sampleRate),arr=b.getChannelData(0)
  for(let i=0;i<arr.length;i++)arr[i]=Math.random()*2-1
  noise=ctx.createBufferSource();noise.loop=true;noise.buffer=b
  const filter=ctx.createBiquadFilter();filter.frequency.value=1350
  noise.connect(filter).connect(gain);noise.start()
 }
 ctx.resume()
 const on=$('#sound').getAttribute('aria-pressed')!=='true'
 $('#sound').setAttribute('aria-pressed',on);gain.gain.setTargetAtTime(on?.117:0,ctx.currentTime,.12)
}
function rush(){
 if(!ctx)return
 const f=ctx.createBiquadFilter(),g=ctx.createGain(),t=ctx.currentTime
 f.type='bandpass';f.frequency.setValueAtTime(100,t);f.frequency.exponentialRampToValueAtTime(3000,t+.57)
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(2,t+.36);g.gain.linearRampToValueAtTime(0,t+.86)
 noise.connect(f).connect(g).connect(gain)
 setTimeout(()=>{noise.disconnect(f);g.disconnect()},1000)
}
if(home){
 const lens=$('#lens'),world=$('#world'),frame=$('#frame')
 const clock=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit'})
 function tick(){$('time').textContent=clock.format(new Date())+' IST'}
 tick();setInterval(tick,15000)
 $('#sound').onclick=audio

 let engine
 const state={index:0,x:0,y:0,light:1,boost:false,paused,zoom:0,key:'work',hover:'',purr:0,tap:0}
 const loadScene=import('./desk.js').then(m=>m.createDesk(state)).then(instance=>{
  engine=instance;world.classList.add('live')
 }).catch(err=>console.warn('Simplified studio',err))
 const aim=(x,y)=>{if(!paused&&!busy)gsap.to(state,{x,y,duration:.85,overwrite:'auto',ease:'power3.out'})}
 frame.onpointermove=e=>{if(e.pointerType==='mouse'&&!state.zoom)aim(e.clientX/innerWidth-.5,e.clientY/innerHeight-.5)}
 frame.onpointerleave=()=>aim(0,0)
 for(const a of all('.monitor')){
  a.onpointerenter=a.onfocus=()=>{state.hover=a.getAttribute('href').split('.')[0]}
  a.onpointerleave=a.onblur=()=>state.hover=''
 }
 $('#turbo').onclick=()=>{
  state.boost=!state.boost
  $('#turbo').setAttribute('aria-pressed',state.boost)
  if(!paused){rush();gsap.fromTo('.warp',{opacity:.8,scale:.7},{opacity:0,scale:1.7,duration:.65})}
 }
 $('#lamp').onclick=()=>{
  const on=world.classList.toggle('dim')
  $('#lamp').setAttribute('aria-pressed',!on)
  gsap.to(state,{light:on?0:1,duration:paused?0:.4,overwrite:'auto'})
 }
 $('#pet').onclick=()=>{
  const heart=$('#heart')
  heart.textContent='♥'
  gsap.fromTo(heart,{opacity:1,y:0,scale:.75},{opacity:0,y:paused?0:-54,scale:1.3,duration:1.6,overwrite:true})
  state.purr=performance.now()
 }
 $('#type').onclick=()=>state.tap=performance.now()
 function preference(){
  state.paused=paused
  $('#motion').textContent=paused?'Motion off':'Motion on'
  $('#motion').setAttribute('aria-pressed',!paused)
 }
 preference()
 $('#motion').onclick=()=>{paused=!paused;sessionStorage.setItem('motion',paused?'off':'on');motion();preference()}
 let wheel=0,last=0,down
 function enter(){if(!state.zoom&&!busy&&!nav.classList.contains('open')&&!$('#boot'))$('.monitor.work').click()}
 frame.addEventListener('wheel',e=>{
  if(e.deltaY< -45&&document.body.classList.contains('zoomed')){back();return}
  if(e.ctrlKey||e.deltaY<=0||state.zoom)return
  wheel=performance.now()-last<250?wheel+e.deltaY:e.deltaY;last=performance.now()
  if(wheel>52||e.deltaMode)enter()
 },{passive:true})
 frame.ontouchstart=e=>down=e.touches[0].clientY
 frame.ontouchend=e=>{if(down-e.changedTouches[0].clientY>65)enter();else if(down-e.changedTouches[0].clientY< -65)back()}
 addEventListener('keydown',e=>{
  if(e.key==='PageDown'||(e.key==='ArrowDown'&&e.target===document.body))enter()
 })
 render=()=>{focusing=false;deck.hidden=true;world.inert=false;document.body.classList.remove('zoomed');state.zoom=0;gsap.set('.headline,.hud',{clearProps:'opacity,transform'});gsap.set('.sky',{clearProps:'scale'})}
 fly=key=>{
  rush();state.key=key
  gsap.to(state,{zoom:1,duration:1.08,ease:'power2.inOut'})
  gsap.to('.headline,.hud',{opacity:0,y:-24,duration:.31})
  gsap.to('.sky',{scale:1.25,duration:1})
  if(!engine)gsap.to(world,{scale:2.5,transformOrigin:key==='work'?'50% 55%':key==='about'?'25% 55%':'74% 55%',duration:1})
 }
 const deck=$('#deck'),projects=JSON.parse($('#data').textContent)
 let focusing=false
 function pick(inc){
  if(!projects.length)return
  state.index=(state.index+projects.length+inc)%projects.length
  const item=projects[state.index]
  $('#caseLink').href='project-'+item.slug+'.html'
  $('#caseLink').textContent=item.title+' ↗'
 }
 function back(){
  if(!focusing||busy)return
  focusing=false;deck.hidden=true;world.inert=false
  document.body.classList.remove('zoomed')
  gsap.to(state,{zoom:0,duration:.88,overwrite:true,ease:'power3.inOut',onComplete:()=>$('.monitor.work').focus({preventScroll:true})})
  gsap.to('.headline,.hud',{opacity:1,y:0,duration:.35,delay:.48,overwrite:true})
 }
 $('.monitor.work').addEventListener('click',e=>{
  if(!engine||paused||busy||!projects.length||e.metaKey||e.ctrlKey||e.shiftKey)return
  e.preventDefault();e.stopPropagation()
  if(focusing)return
  focusing=true;pick(0);state.key='work';rush()
  gsap.to('.headline,.hud',{opacity:0,y:-25,duration:.3,overwrite:true})
  gsap.to(state,{zoom:1,duration:1.29,overwrite:true,ease:'power3.inOut',onComplete:()=>{
   if(!focusing)return
   document.body.classList.add('zoomed');deck.hidden=false;world.inert=true
   gsap.fromTo(deck,{opacity:0,y:10},{opacity:1,y:0,duration:.25})
   $('#caseLink').focus({preventScroll:true})
  }})
 })
 $('#prev').onclick=()=>pick(-1);$('#next').onclick=()=>pick(1);$('#exit').onclick=back
 document.addEventListener('keydown',e=>{
  if(!focusing)return
  if(e.key==='Escape')back()
  if(e.key==='ArrowLeft')pick(-1)
  if(e.key==='ArrowRight')pick(1)
 })
 $('.brand').addEventListener('click',()=>back())
 $('nav a').addEventListener('click',()=>back())
 const boot=$('#boot'),skip=$('#boot button')
 let done=false
 function start(skipNow=false){
  if(done)return
  done=true
  if(paused||skipNow||scrollY||sessionStorage.getItem('started')){boot.remove();return}
  sessionStorage.setItem('started','1')
  const intro=gsap.timeline({onComplete:()=>boot.remove()})
  skip.onclick=()=>intro.progress(1)
  intro.to('#boot>div',{opacity:0,scale:1.3,duration:.19})
  .to(boot,{clipPath:'polygon(0 0,100% 0,100% 0,0 0)',duration:.62,ease:'power4.inOut'},.12)
  .from(lens,{scale:1.25,duration:1.3,ease:'expo.out'},.3)
  .from('.glass',{y:12,opacity:0,clearProps:'transform,opacity',stagger:.075,duration:.38,ease:'power4.out'},.53)
  .from('.headline span',{yPercent:55,opacity:0,duration:.43,stagger:.04,ease:'power3.out'},.56)
  .from('.headline p,header,.hud',{opacity:0,duration:.45,stagger:.075,clearProps:'opacity'},.84)
 }
 skip.onclick=()=>start(true)
 if(paused||sessionStorage.getItem('started'))loadScene.finally(()=>start())
 else{
  const tasks=[...all('#world img').map(i=>i.decode()),document.fonts.ready,loadScene]
  let count=0
  for(const task of tasks)Promise.resolve(task).catch(()=>{}).then(()=>{
   const t=++count/tasks.length
   gsap.to('.load i',{scaleX:t,duration:.31});$('#boot output').textContent=Math.round(t*100)+'%'
   if(t===1)setTimeout(()=>start(),480)
  })
  setTimeout(()=>start(true),5200)
 }
}

const cut=$('#cut')
document.addEventListener('click',e=>{
 const a=e.target.closest('a')
 if(!a||e.ctrlKey||e.shiftKey||e.metaKey||e.altKey||e.button!==0||a.origin!==location.origin)return
 close()
 if(paused)return
 e.preventDefault()
 if(busy)return
 const id=a.getAttribute('href').split('.')[0]
 if(home&&id==='index'){window.scrollTo(0,0);return}
 busy=true
 lenis?.stop()
 const camera=home&&!document.body.classList.contains('zoomed')&&progress<.68&&['work','about','experience'].includes(id)
 const label={work:'Projects',experience:'Experience',about:'About',index:'Studio',contact:'Contact'}[id]||a.querySelector('h2')?.textContent||'Project'
 if(camera)fly(id)
 cut.style.display='grid';$('#cut b').textContent=label
 const shift=()=>location.assign(a.href)
 const line=gsap.timeline({delay:camera?.64:0,onComplete:shift})
 line.fromTo('#cut i',{yPercent:125,skewY:-10,y:0},{yPercent:0,skewY:-10,y:0,duration:.38,stagger:.055,ease:'power4.inOut'})
 .from('#cut b',{xPercent:-15,clipPath:'inset(0 100% 0 0)',duration:.26,ease:'expo.out'},.29)
 .to('#cut b',{xPercent:8,opacity:0,duration:.17,ease:'power2.in'},.62)
})
addEventListener('pageshow',e=>{if(e.persisted){
 busy=false;cut.style.display='none';gsap.set('#cut i,#cut b',{clearProps:'all'});lenis?.start()
 if(home){gsap.set('.warp,#world',{clearProps:'all'});render(paused?0:Math.min(1,scrollY/Math.max(1,$('#trip').offsetHeight-$('#frame').offsetHeight)))}
}})
if(!home&&!paused){
 gsap.from('main',{clipPath:'polygon(0 0,100% 0,100% 0,0 12%)',duration:.77,clearProps:'clipPath',ease:'power4.out'})
 gsap.from('h1',{xPercent:-9,duration:.9,ease:'expo.out'})
 for(const item of all('.entry,.detail,.tile'))gsap.from(item,{y:55,opacity:0,duration:.7,clearProps:'all',scrollTrigger:{trigger:item,start:'top 97%',once:true}})
}




