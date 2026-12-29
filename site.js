const $=s=>document.querySelector(s)
const all=s=>document.querySelectorAll(s)
const menu=$('#menu')
menu.onclick=()=>{let open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',open);$('nav').classList.toggle('open',open)}
document.onkeydown=e=>{if(e.key==='Escape'&&$('nav').classList.contains('open')){menu.click();menu.focus()}}
all('[data-filter]').forEach(b=>b.onclick=()=>{
 all('[data-filter]').forEach(a=>a.setAttribute('aria-pressed',a===b))
 all('[data-kind]').forEach(p=>p.hidden=b.dataset.filter!=='All'&&b.dataset.filter!==p.dataset.kind)
})
if($('#copy'))$('#copy').onclick=async()=>{try{await navigator.clipboard.writeText($('#profile').href);$('#copy').textContent='Link copied'}catch{$('#copy').textContent='Copy the LinkedIn link above'}}
const select=$('#sample')
if(select){
 const sql=select.dataset.sql==='true'
 const records=[['Delivered',24000],['Pending',12000],['Delivered',18000],['Cancelled',6000]]
 function refresh(){
 const v=select.value
 if(sql){
 const rows=records.filter(r=>v==='All'||r[0]===v)
 $('#orders').innerHTML=rows.map(([status,amount])=>'<tr><td>'+status+'</td><td>₹'+amount.toLocaleString('en-IN')+'</td></tr>').join('')
 $('#code').textContent='SELECT SUM(amount) AS sales\nFROM orders'+(v==='All'?'':"\nWHERE status = '"+v+"'")+';'
 $('#result').textContent='₹'+rows.reduce((s,r)=>s+r[1],0).toLocaleString('en-IN')+' across '+rows.length+(rows.length===1?' order':' orders')
 }else{
 let [target,made,bad]=[[1000,960,24],[600,580,10],[400,380,14]][+v],good=made-bad
 $('#result').textContent=good+' accepted of '+target+' planned · '+(target-good)+' short'
 $('#bar').style.width=good/target*100+'%'
 $('#math').textContent=made+' produced − '+bad+' rejected = '+good+' accepted'
 }
 }
 select.onchange=refresh;refresh()
}
const stage=$('.stage')
if(stage){
 const scenes=[...all('.scene')],buttons=[...all('.ticks button')]
 let active=0
 function show(n){
 active=(n+scenes.length)%scenes.length
 scenes.forEach((s,i)=>{s.inert=i!==active;buttons[i].setAttribute('aria-pressed',i===active)})
 $('#current').textContent='0'+(active+1)
 }
 buttons.forEach((b,i)=>b.onclick=()=>show(i))
 $('#prev').onclick=()=>show(active-1)
 $('#next').onclick=()=>show(active+1)
 stage.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){show(active+(e.key==='ArrowLeft'?-1:1));buttons[active].focus()}})
 let x,y
 stage.addEventListener('touchstart',e=>{x=e.touches[0].clientX;y=e.touches[0].clientY},{passive:true})
 stage.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-x;if(Math.abs(dx)>65&&Math.abs(dx)>Math.abs(e.changedTouches[0].clientY-y)*1.5)show(active+(dx<0?1:-1))},{passive:true})
 $('.embers').innerHTML=Array.from({length:16},(_,i)=>'<i style="left:'+((i*37)%100)+'%;bottom:'+((i*23)%55)+'%;animation-delay:-'+(i*.34)+'s"></i>').join('')
}
const observer=new IntersectionObserver(list=>list.forEach(o=>{if(o.isIntersecting){o.target.classList.add('seen');observer.unobserve(o.target)}}))
all('.project,.row,.strip').forEach(a=>observer.observe(a))
