'use strict'
const $=s=>document.querySelector(s)
const all=s=>Array.from(document.querySelectorAll(s))
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const phone=matchMedia('(max-width:730px)')
const fine=matchMedia('(pointer: fine)')
const menu=$('#menu'), nav=$('#nav')
// Let just the chosen project travel across the page boundary.
function isolateCover(event, url){
 if(!event.viewTransition)return
 if(reduced.matches){event.viewTransition.skipTransition();return}
 const key=url?.match(/project-([a-z0-9-]+)\.html/)?.[1]
 for(const image of all('.picture')){
  if(!key||image.style.viewTransitionName!=='art-'+key){
   const name=image.style.viewTransitionName
   image.style.viewTransitionName='none'
   event.viewTransition.finished.then(()=>{image.style.viewTransitionName=name})
  }
 }
}
addEventListener('pageswap',e=>isolateCover(e,e.activation?.entry?.url))
addEventListener('pagereveal',e=>isolateCover(e,window.navigation?.activation?.from?.url||document.referrer))
function closeMenu(){menu.setAttribute('aria-expanded','false');nav.classList.remove('open');menu.textContent='Menu'}
menu.onclick=()=>{
 if(nav.classList.contains('open'))return closeMenu()
 menu.setAttribute('aria-expanded','true');nav.classList.add('open');menu.textContent='Close'
 nav.querySelector('a').focus()
}
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&nav.classList.contains('open')){closeMenu();menu.focus()}
})
document.addEventListener('click',e=>{if(!e.target.closest('header'))closeMenu()})
phone.addEventListener('change',closeMenu)
matchMedia('(min-height:590px)').addEventListener('change',()=>{if($('.journey'))location.reload()})
if($('time')){
 const clock=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit'})
 function tick(){$('time').textContent=clock.format(new Date())+' IST'}
 tick();setInterval(tick,15000)
}
if($('#copy'))$('#copy').onclick=async()=>{
 const url=$('.social a').href
 try{await navigator.clipboard.writeText(url);$('#notice').textContent='Copied'}
 catch{$('#notice').textContent=url}
}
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
let lenis
const rig={turn:.73,drag:-1,bend:1,shift:0,zoom:0,manual:1}
const object=$('.object')
const journey=$('.journey')
const overHTTP=location.protocol!=='file:'
async function sculpture(){
 if(!object||!overHTTP||reduced.matches)return
 const canvas=object.querySelector('canvas')
 let engine
 try{engine=(await import('./sculpture.js')).mount(canvas)}catch{return}
 if(!engine)return
 const s=engine.state
 let paused=false,mx=0,my=0,x=0,y=0,angle=0,targetAngle=0,grab=null,visible=true,time=0,slow=0,frames=0,last=0,lowered=0,disposed=false
 const spin=$('#spin')
 if(spin){
   spin.onclick=()=>{
    paused=!paused
    spin.classList.toggle('paused',paused)
    spin.title=paused?'Resume ambient motion':'Pause ambient motion'
    spin.setAttribute('aria-label',spin.title)
   }
   $('#nudge').onclick=()=>{targetAngle+=Math.PI*.64}
 }
 function release(){
  if(disposed)return
  disposed=true
  object.classList.remove('live');gsap.ticker.remove(render);engine.dispose()
 }
 canvas.addEventListener('webglcontextlost',release,{once:true})
 new IntersectionObserver(entries=>{visible=entries[0].isIntersecting}).observe(object)
 document.addEventListener('pointermove',e=>{
  if(!visible)return
  if(grab!==null){targetAngle+=(e.clientX-grab)*.009;grab=e.clientX}
  if(e.pointerType==='mouse'){
   mx=2*e.clientX/innerWidth-1;my=2*e.clientY/innerHeight-1
  }
 },{passive:true})
 canvas.addEventListener('pointerdown',e=>{
  if(!e.isPrimary)return
  canvas.setPointerCapture(e.pointerId);grab=e.clientX
 })
 canvas.addEventListener('lostpointercapture',()=>{grab=null})
 canvas.addEventListener('dblclick',()=>{targetAngle=0})
 document.documentElement.addEventListener('pointerleave',()=>{mx=my=0})
 function render(now,delta){
  if(disposed||document.hidden||!visible||reduced.matches)return
  const dt=Math.min(48,delta)/1000
  if(!paused)time+=dt
  const ease=1-Math.exp(-dt*6.5)
  x+=(mx-x)*ease;y+=(my-y)*ease;angle+=(targetAngle-angle)*ease*1.6
  s.turn=rig.turn;s.shift=rig.shift;s.zoom=rig.zoom
  s.x=x*rig.manual;s.y=rig.bend+y*rig.manual
  s.drag=rig.drag+angle*rig.manual
  engine.draw(time)
  if(now-last<.2&&time>1&&lowered<3){
    frames++;if(now-last>.024)slow++
    if(frames>=55){
      if(slow>21){engine.lower();lowered++}
      frames=slow=0
    }
  }
  last=now
 }
 Object.assign(s,{turn:rig.turn,drag:rig.drag,y:rig.bend});engine.draw(0)
 object.classList.add('live')
 gsap.ticker.add(render)
}
function sequence(){
 if(!journey||!$('.portal .feature')||innerHeight<590)return
 document.body.classList.add('motion')
 const intro=$('.hero'),story=$('.story'),portal=$('.portal')
 const mobile=()=>phone.matches
 let chapter=-1
 function activate(part){
  if(chapter===part)return
  chapter=part
  object.classList.toggle('passing',part!==0);intro.inert=part!==0;story.inert=part!==1;portal.inert=part!==2
 }
 activate(0)
 gsap.set(object,{xPercent:-50,yPercent:-50,x:0,y:0})
 const tl=gsap.timeline({defaults:{ease:'power1.inOut'},scrollTrigger:{
  trigger:journey,start:'top top',end:'bottom bottom',scrub:true,invalidateOnRefresh:true
 },onUpdate(){const t=this.time();activate(t<.27?0:t<.78?1:2)}})
 tl.to('.hero h1',{yPercent:-82,scale:.78,opacity:0,duration:.28},0)
 .to('.heroLabel,.lower,.guidance',{autoAlpha:0,y:-32,duration:.15},0)
 .to(object,{left:()=>mobile()?'50%':'17%',top:()=>mobile()?'26%':'50%',scale:()=>mobile()?Math.min(1.18,innerHeight/innerWidth*.52):Math.min(1.72,innerWidth/innerHeight*.98),duration:.43},0)
 .to(rig,{turn:-.66,drag:.87,bend:.34,manual:0,shift:.9,duration:.45},0)
 .fromTo(story,{autoAlpha:0,y:65},{autoAlpha:1,y:0,duration:.2},.19)
 .from('.story p,.story a',{opacity:0,y:26,stagger:.026,duration:.16},.25)
 .to(story,{autoAlpha:0,y:-82,duration:.17},.55)
 .to(object,{left:'50%',top:'50%',scale:1.32,duration:.25},.54)
 .to(rig,{turn:.09,bend:0,drag:-.22,shift:0,duration:.27},.52)
 .to(rig,{zoom:.27,duration:.18,ease:'power1.in'},.74)
 .to(object,{scale:7.6,duration:.19,ease:'power2.in'},.748)
 .to(object,{opacity:0,duration:.052},.87)
 .set(portal,{visibility:'visible'},.72)
 .fromTo(portal,{clipPath:'circle(0vmax at 50% 50%)'},{clipPath:'circle(74vmax at 50% 50%)',ease:'power2.in',duration:.19},.72)
 .fromTo('.portal .picture',{scale:1.38},{scale:1,duration:.28},.72)
 .fromTo('.portal .caption',{opacity:0,y:64},{opacity:1,y:0,duration:.13},.87)
 .set(object,{visibility:'hidden'},.93)
 const second=$('main>.feature')
 if(second){
  gsap.to(portal.querySelector('.field'),{scale:.88,opacity:.34,yPercent:16,ease:'none',scrollTrigger:{trigger:second,start:'top bottom',end:'top top',scrub:true}})
  gsap.fromTo(second.querySelector('.caption'),{yPercent:18,opacity:.3},{yPercent:0,opacity:1,ease:'none',scrollTrigger:{trigger:second,start:'top 91%',end:'top 18%',scrub:true}})
 }
}
function enhancements(){
 if(!window.gsap||!window.ScrollTrigger||reduced.matches)return
 gsap.registerPlugin(ScrollTrigger)
 ScrollTrigger.config({ignoreMobileResize:true})
 sequence()
 if(!scrollY&&!location.hash){
  if(journey){
   gsap.fromTo('.hero h1 span,.hero h1 em',{opacity:0,filter:'blur(8px)'},{opacity:1,filter:'blur(0px)',stagger:.1,ease:'power2.out',duration:.65,clearProps:'filter'})
   gsap.from('.object img,.object canvas',{scale:.78,rotation:-12,duration:1.25,ease:'power3.out',clearProps:'transform'})
  }else gsap.from('.inner h1',{y:32,opacity:0,duration:.7,ease:'power3.out'})
 }
 sculpture()
 for(const el of all('.collection .tile,.beyond,.entry,.caseBody,.heading,.invitation')){
  gsap.from(el,{scrollTrigger:{trigger:el,start:'top 96%',once:true},y:50,opacity:0,duration:.8,ease:'power3.out',clearProps:'opacity,transform'})
 }
 for(const frame of all('main>.feature,.panorama,.window')){
  const image=frame.querySelector('img')
  if(image)gsap.fromTo(image,{scale:1.19,yPercent:-7},{scale:1.19,yPercent:7,ease:'none',scrollTrigger:{trigger:frame,start:'top bottom',end:'bottom top',scrub:true}})
 }
 if(fine.matches){
  for(const tile of all('.tile')){
   const face=tile.querySelector('.field')
   const turn=gsap.quickTo(face,'rotationY',{duration:.42,ease:'power3.out'})
   const lean=gsap.quickTo(face,'rotationX',{duration:.42,ease:'power3.out'})
   tile.addEventListener('pointermove',e=>{
    const bounds=tile.getBoundingClientRect(),x=(e.clientX-bounds.x)/bounds.width,y=(e.clientY-bounds.y)/bounds.height
    turn((x-.5)*11);lean((.5-y)*10)
    face.style.setProperty('--mx',x*100+'%');face.style.setProperty('--my',y*115+'%')
   })
   tile.addEventListener('pointerleave',()=>{turn(0);lean(0)})
  }
  const cursor=$('.cursor')
  gsap.set(cursor,{xPercent:-50,yPercent:-50,scale:0})
  const rx=gsap.quickTo(cursor,'x',{duration:.19,ease:'power3'}),ry=gsap.quickTo(cursor,'y',{duration:.19,ease:'power3'})
  document.body.classList.add('point')
  document.addEventListener('pointermove',e=>{rx(e.clientX);ry(e.clientY)},{passive:true})
  for(const item of all('[data-pointer]')){
   item.onpointerenter=e=>{
    cursor.textContent=item.dataset.pointer
    gsap.set(cursor,{x:e.clientX,y:e.clientY})
    gsap.to(cursor,{scale:1,opacity:1,duration:.36,overwrite:'auto'})
   }
   item.onpointerleave=()=>gsap.to(cursor,{scale:0,opacity:0,duration:.2,overwrite:'auto'})
  }
 }
 if(overHTTP&&fine.matches){
  import('./lib/lenis.js').then(({Lenis})=>{
   lenis=new Lenis({lerp:.12,smoothWheel:true,autoRaf:false})
   lenis.on('scroll',ScrollTrigger.update)
   gsap.ticker.add(s=>lenis.raf(s*1000))
  }).catch(()=>{})
 }
 for(const a of all('a[href^="#"]')){
  if(a.classList.contains('skip'))continue
  a.onclick=e=>{
   const dest=$(a.hash)
   if(!dest)return
   e.preventDefault()
   if(lenis)lenis.scrollTo(dest,{duration:a.hash==='#selected'?1.85:1.1})
   else dest.scrollIntoView({behavior:'smooth'})
  }
 }
 if(!document.startViewTransition){
  document.addEventListener('click',e=>{
   const a=e.target.closest('a')
   if(!a||!a.getAttribute('href').endsWith('.html')||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return
   e.preventDefault()
   gsap.fromTo('.veil',{scaleY:0,transformOrigin:'bottom'},{scaleY:1,ease:'power3.inOut',duration:.42,onComplete:()=>location.href=a.href})
  })
 }
 document.fonts.ready.then(()=>ScrollTrigger.refresh())
}
enhancements()
reduced.addEventListener('change',()=>location.reload())
window.addEventListener('pageshow',e=>{if(e.persisted){$('.veil').style.transform='scaleY(0)';$('.cursor').style.opacity='0';window.ScrollTrigger?.refresh()}})
