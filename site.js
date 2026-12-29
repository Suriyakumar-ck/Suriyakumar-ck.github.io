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
const art=$('#sculpture')
if(art){
 const shapes=[[1,2,3,5,7,2,2,4,6,5,1,3,5,4,3,2,4,3,2,2,1,2,2,1,1],[2,3,4,3,2,3,5,6,5,3,4,6,7,6,4,3,5,6,5,3,2,3,4,3,2],[6,5,2,3,1,5,4,3,2,1,3,2,1,4,3,2,1,3,6,4,1,2,4,5,3]]
 let mode=0
 function paint(){
 let s=''
 for(let k=0;k<9;k++)for(let i=0;i<5;i++){
 const j=k-i;if(j<0||j>4)continue
 const n=shapes[mode][j*5+i],x=290+(i-j)*42,y=208+k*21
 let bars=''
 for(let a=0;a<n;a++){
 let hue=224+Math.round(6*i/4),l=36+5*a+2*j
 bars+='<g transform="translate(0 '+(-a*31)+')" stroke="#fff" stroke-opacity=".3" stroke-width=".75" stroke-linejoin="round"><path fill="hsl('+hue+' 95% '+l+'%)" d="M-39 0 0 19.5V48L-39 28.5Z"/><path fill="hsl('+(hue+4)+' 89% '+(l-13)+'%)" d="M39 0 0 19.5V48L39 28.5Z"/><path fill="url(#cap)" d="M-39 0 0-19.5 39 0 0 19.5Z"/></g>'
 }
 s+='<g transform="translate('+x+' '+y+')"><g >'+bars+'</g></g>'
 }
 return template.replace(/<g id="blocks"><\/g>/,()=>'<g>'+s+'</g>')
 }
 const svg=art.querySelector('svg')
 const template=svg.outerHTML.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" width="1160" height="980" ')
 const pictures=shapes.map((_,i)=>{
   mode=i
   const img=new Image()
   img.alt=''
   img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(paint())
   img.style.opacity=i?'0':'1'
   return img
 })
 mode=0
 svg.replaceWith(...pictures)
 art.onclick=()=>{
   pictures[mode].style.opacity='0'
   mode=(mode+1)%pictures.length
   pictures[mode].style.opacity='1'
   $('#pattern').textContent=['Growth','Peak','Valley'][mode]
 }
}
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
