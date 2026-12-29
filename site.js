import {Lenis} from './lib/lenis.js'
import {Vector3,CubicBezierCurve3} from './lib/three.core.min.js'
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
 if(!paused){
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
 const lens=$('#lens'),world=$('#world'),frame=$('#frame'),pilot=$('#pilot'),rain=$('#rain'),pen=rain.getContext('2d')
 const clock=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit'})
 function tick(){$('time').textContent=clock.format(new Date())+' IST'}
 tick();setInterval(tick,15000)
 $('#sound').onclick=audio
 $('#turbo').onclick=()=>{
  const high=document.body.classList.toggle('boost')
  $('#turbo').setAttribute('aria-pressed',high)
  if(!paused){rush();gsap.fromTo('.warp',{opacity:.9,scale:.7},{opacity:0,scale:1.7,duration:.72})}
 }
 const drops=Array.from({length:220},()=>[Math.random(),Math.random(),Math.random()])
 let w,h,d,targets={},mobile,tracker,mx=0,my=0,last=0
 const view={x:0,y:0}
 function shower(now){
  if(paused||progress>.6||document.hidden||now-last<32)return
  const speed=document.body.classList.contains('boost')?2.9:1
  const dt=Math.min(now-last,80);last=now
  pen.clearRect(0,0,rain.width,rain.height)
  pen.strokeStyle='#b9faff55';pen.lineWidth=.7;pen.beginPath()
  for(const a of drops){
   a[1]=(a[1]+dt*.00085*(.5+a[2])*speed)%1
   const x=a[0]*rain.width,y=a[1]*rain.height
   pen.moveTo(x,y);pen.lineTo(x-2,y+speed*(3+14*a[2]))
  }
  pen.stroke()
 }
 gsap.ticker.add((t,dt)=>{
  shower(t*1000)
  if(paused||busy||progress)return
  const blend=1-Math.exp(-dt/144)
  if(Math.abs(mx-view.x)+Math.abs(my-view.y)<.04)return
  view.x+=(mx-view.x)*blend;view.y+=(my-view.y)*blend
  world.style.transform='translate3d('+view.x+'px,'+view.y+'px,0)'
 })
 function place(selector,x,y,z,width,height,angle=0,extra=''){
  const el=$(selector),s=(d-z)/d,pt=new Vector3((x-.5)*w*s,(y-.5)*h*s,z)
  Object.assign(el.style,{width:width+'px',height:height?height+'px':'auto',
   transform:'translate3d('+pt.x+'px,'+pt.y+'px,'+z+'px) translate(-50%,-50%) rotateY('+angle+'deg) '+extra+' scale('+s+')'})
  return {el,pt,s,width,height,angle}
 }
 function layout(){
  w=frame.clientWidth;h=frame.clientHeight;mobile=w/h<.97;d=Math.max(w*.83,h*1.18)
  lens.style.perspective=d+'px'
  const sw=mobile?Math.max(w*1.16,h*1.25):w*1.045
  place('.sky',.5,.496,-d*.76,sw,h*1.04)
  place('#rain',.5,.37,-d*.54,w*1.06,h*.77)
  rain.width=Math.min(1100,w);rain.height=rain.width*h*.73/w
  const size=Math.min(w*(mobile?.156:.092),h*.174)
  place('.headline',.5,mobile?.244:.266,-d*.32,w,0).el.style.fontSize=size+'px'
  const side=mobile?.286:.207,center=mobile?.378:.264
  for(const [key,x,r,a] of [['about',mobile?.15:.224,side,19],['work',mobile?.5:.477,center,0],['experience',mobile?.85:.73,side,-19]]){
   const ht=mobile?Math.min(h*.191,w*.367)*(a?.85:1):Math.min(h*.292,w*r*.67)*(a?.9:1)
   const p=place('.'+key,x,(mobile?.491:.708-ht/2/h),a?d*.044:0,w*r,ht,a)
   p.el.style.fontSize=Math.min(ht*.143,w*r*(mobile?.105:.091))+'px'
   const rad=a*Math.PI/180,len=d*Math.min(p.width/w,p.height/h)*p.s*.82
   const end=p.pt.clone().add(new Vector3(Math.sin(rad)*len,0,Math.cos(rad)*len))
   end.z=d-end.z
   const sign=a>0?-1:1
   targets[key]={angle:a,curve:new CubicBezierCurve3(new Vector3(),new Vector3(sign*w*.11,-h*.098,d*.32),new Vector3(end.x*1.15,end.y*.7,d*.46),end)}
  }
  const pw=mobile?Math.min(w*.78,h*.41):Math.min(h*.513,w*.298)
  place('#pilot',mobile?.348:.335,1.032-pw*.576/h,d*.48,pw,0)
  const tw=mobile?Math.min(w*.33,h*.204):Math.min(w*.159,h*.305)
  place('#turbo',mobile?.833:.908,(mobile?.865:.839)-tw*.75/h,d*.129,tw,0).el.style.fontSize=tw*.084+'px'
  place('#keys',mobile?.48:.548,.839,d*.24,w*(mobile?.48:.224),h*.132,0,'rotateX(64deg)')
  render(progress)
 }
 const clamp=gsap.utils.clamp(0,1)
 render=(t,key='work')=>{
  progress=t
  const {angle,curve}=targets[key],pos=curve.getPoint(t),arc=Math.sin(t*Math.PI)
  const yaw=-angle*t+arc*(angle?Math.sign(angle)*9:-4)
  world.style.transform='translateZ('+d+'px) rotateZ('+arc*(angle>0?5:-4)+'deg) rotateY('+yaw+'deg) translate3d('+(-pos.x+view.x*(1-t))+'px,'+(-pos.y+view.y*(1-t))+'px,'+(pos.z-d)+'px)'
  pilot.style.opacity=clamp(1.68-t*3.25)
  $('.headline').style.opacity=clamp(1-t*3.4)
  $('.hud').style.opacity=clamp(1-t*4)
  $('.hud').style.pointerEvents=t>.26?'none':'auto'
  const wipe=clamp((t-.82)/.18)
  frame.style.opacity=busy?clamp((1-t)*7):1
  frame.style.visibility=!busy&&t>=1?'hidden':'visible'
  frame.style.clipPath=!mobile&&wipe>0&&!busy?'polygon(0 '+(wipe*123)+'%,100% '+(wipe*123-23)+'%,100% 100%,0 100%)':'none'
  const archive=$('.archive')
  archive.style.opacity=busy?0:paused||wipe>0?1:0
  archive.style.clipPath=mobile||paused||wipe===1?'none':'polygon(0 0,100% 0,100% '+((wipe*123-23)*h/100)+'px,0 '+((wipe*123)*h/100)+'px)'
  archive.style.pointerEvents=paused||t>.94?'auto':'none'
  archive.style.transform='translateY('+(paused||mobile?0:-(1-wipe)*h*.252)+'px)'
  if(mobile&&!paused&&!busy){
   frame.style.opacity=clamp(1-wipe*2)
   archive.style.opacity=clamp(wipe*2-1)
  }
  archive.inert=!paused&&t<.94;world.inert=t>.94
  if(!busy)$('.warp').style.opacity=clamp((t-.42)*2)*clamp((1-t)*5)
 }
 function track(){
  tracker?.kill()
  layout()
  if(!paused)tracker=ScrollTrigger.create({trigger:'#trip',start:'top top',end:'bottom bottom',onUpdate:s=>{if(!busy)render(s.progress)}})
  else render(0)
  $('#motion').textContent=paused?'Motion off':'Motion on'
  $('#motion').setAttribute('aria-pressed',!paused)
 }
 $('#motion').onclick=()=>{paused=!paused;sessionStorage.setItem('motion',paused?'off':'on');motion();track();ScrollTrigger.refresh()}
 track()
 addEventListener('resize',layout)
 addEventListener('pointermove',e=>{
  if(paused||busy||progress||e.pointerType!=='mouse')return
  mx=(.5-e.clientX/w)*16;my=(.5-e.clientY/h)*9

 })
 const onScroll=()=>{
  document.body.classList.toggle('down',scrollY>h*.85)
  if(!paused&&scrollY>h*1.27)nav.querySelectorAll('a').forEach(a=>a.getAttribute('href')==='work.html'?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'))
  else nav.querySelectorAll('a').forEach(a=>a.getAttribute('href')==='index.html'?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'))
 }
 onScroll();addEventListener('scroll',onScroll)
 fly=key=>{
  const v={t:key==='work'?progress:0}
  gsap.to(v,{t:1,duration:1.07,ease:'power2.inOut',onUpdate:()=>render(v.t,key)})
  gsap.fromTo('.warp',{scale:.55,opacity:0},{scale:1.4,opacity:.78,duration:.48,delay:.34,ease:'power3.in'})
  rush()
 }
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
  .from('.glass',{scaleY:.008,opacity:.15,stagger:.075,duration:.38,ease:'power4.out'},.53)
  .from('.headline span',{yPercent:55,opacity:0,duration:.43,stagger:.04,ease:'power3.out'},.56)
  .from('.headline p,header,.hud',{opacity:0,duration:.45,stagger:.075,clearProps:'opacity'},.84)
 }
 skip.onclick=()=>start(true)
 if(paused||sessionStorage.getItem('started'))start()
 else{
  const tasks=[...all('#world img').map(i=>i.decode()),document.fonts.ready]
  let count=0
  for(const task of tasks)Promise.resolve(task).catch(()=>{}).then(()=>{
   const t=++count/tasks.length
   gsap.to('.load i',{scaleX:t,duration:.31});$('#boot output').textContent=Math.round(t*100)+'%'
   if(t===1)setTimeout(()=>start(),480)
  })
  setTimeout(()=>start(true),3700)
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
 if(home&&id==='index'){lenis.scrollTo(0);return}
 busy=true
 lenis.stop()
 const camera=home&&progress<.68&&['work','about','experience'].includes(id)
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
 if(home){gsap.set('.warp',{clearProps:'all'});render(paused?0:Math.min(1,scrollY/Math.max(1,$('#trip').offsetHeight-$('#frame').offsetHeight)))}
}})
if(!home&&!paused){
 gsap.from('main',{clipPath:'polygon(0 0,100% 0,100% 0,0 12%)',duration:.77,clearProps:'clipPath',ease:'power4.out'})
 gsap.from('h1',{xPercent:-9,duration:.9,ease:'expo.out'})
 for(const item of all('.entry,.detail,.tile'))gsap.from(item,{y:55,opacity:0,duration:.7,clearProps:'all',scrollTrigger:{trigger:item,start:'top 97%',once:true}})
}

