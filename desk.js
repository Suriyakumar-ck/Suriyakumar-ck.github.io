import * as T from './lib/three.module.min.js'
const $=s=>document.querySelector(s)
const PI=Math.PI, TAU=PI*2, V=T.Vector3
const basic=(color,opts={})=>new T.MeshBasicMaterial({color,...opts})
const metal=(color,m=.16,r=.48)=>new T.MeshStandardMaterial({color,metalness:m,roughness:r})
function add(parent,obj,x=0,y=0,z=0){parent.add(obj);obj.position.set(x,y,z);return obj}
function group(parent,...p){return add(parent,new T.Group(),...p)}
function mesh(parent,geo,mat,...p){return add(parent,new T.Mesh(geo,mat),...p)}
const unit=new T.BoxGeometry()
function box(p,m,x,y,z,w,h,d){
 const o=mesh(p,unit,m,x,y,z);o.scale.set(w,h,d);return o
}
function face(p,m,x,y,z,w,h){return mesh(p,new T.PlaneGeometry(w,h),m,x,y,z)}
function ring(p,m,x,y,z,r,t){return mesh(p,new T.TorusGeometry(r,t,8,48),m,x,y,z)}
function texture(w,h,draw){
 const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h)
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t
}
function wallpaper(i){
 return texture(1024,520,(c,w,h)=>{
  const palette=[['#594056','#c48166','#ffb859','#733f48','#462336','#23192b'],['#153450','#4b8087','#ffbe79','#296368','#163d4b','#101f30'],['#412547','#a66068','#f5a466','#754354','#4d2744','#26182f']][i]
  const g=c.createLinearGradient(0,0,0,425)
  for(let n=0;n<3;n++)g.addColorStop(n/2,palette[n])
  c.fillStyle=g;c.fillRect(0,0,w,h)
  c.fillStyle='#ffdb9d';c.beginPath();c.arc([190,795,814][i],321,86,0,TAU);c.fill()
  for(let j=0;j<3;j++){
   c.beginPath();c.moveTo(0,h)
   for(let x=0;x<=w;x+=3){
    const k=x*.012+i*5+j*9
    const y=326+j*65+Math.sin(k*.62)*54+Math.sin(k*1.5)*15+Math.cos(k*2.3)*9+Math.sin(k*12)*3
    c.lineTo(x,y)
    if(j===2&&x%12===0){const a=9+Math.abs(Math.sin(k*16))*33;c.lineTo(x+5,y-a);c.lineTo(x+10,y)}
   }
   c.lineTo(w,h);c.closePath();c.fillStyle=palette[3+j];c.fill()
  }
  const shade=c.createLinearGradient(0,0,0,410)
  shade.addColorStop(0,'#22182a88');shade.addColorStop(.55,'#100f2044');shade.addColorStop(1,'#100f2000')
  c.fillStyle=shade;c.fillRect(0,0,w,h)
  c.fillStyle='#fff4d9';c.textAlign='left';c.font='500 35px Type, monospace'
  c.fillText('0'+(i+1)+'  /  '+['PROFILE','PORTFOLIO','CAREER'][i],56,76)
  c.lineWidth=7;c.strokeStyle='#fff5df';c.stroke(new Path2D('M918 91L968 41M919 41H968V90'))
  c.textAlign='center';c.shadowBlur=24;c.shadowColor='#211829bb';c.fillStyle='#fff8ec'
  c.font='800 '+[116,132,112][i]+'px Main, sans-serif'
  c.fillText(['About me','Projects','Experience'][i],512,261,862)
 })
}
export async function createDesk(s){
 const canvas=$('#stage'),renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'low-power'})
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(40,1,3,6000)
 const loader=new T.TextureLoader()
 const [guy,kit]=await Promise.all(['guy','kit'].map(n=>loader.loadAsync('art/'+n+'.webp')).concat([document.fonts.load('800 24px Main'),document.fonts.load('14px Type')]))
 for(const t of [guy,kit])t.colorSpace=T.SRGBColorSpace
 scene.add(new T.HemisphereLight(0xffedd5,0xe7a584,1.55))
 const sun=add(scene,new T.DirectionalLight(0xffe5bb,2.25),-400,550,420)
 const lamp=add(scene,new T.PointLight(0xffac4f,90000,1200),-590,45,230)
 const dark=metal(0x242029),edge=metal(0x655058,.45),copper=metal(0xe49156,.45),ivory=metal(0xffe4b9),charcoal=metal(0x191922)
 const glow=basic(0xffb36b)
 const soft=texture(128,128,c=>{let g=c.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'#1a0606db');g.addColorStop(.53,'#35120d99');g.addColorStop(1,'#481d1000');c.fillStyle=g;c.fillRect(0,0,128,128)})
 function shadow(x,y,z,w,h){const o=face(scene,basic(0xffffff,{map:soft,transparent:true,depthWrite:false}),x,y,z,w,h);o.rotation.x=-PI/2;return o}
 const screens=[]
 function curved(parent,w,h,z,m){
  const geo=new T.PlaneGeometry(w,h,44,1),a=geo.attributes.position
  for(let i=0;i<a.count;i++)a.setZ(i,Math.pow(a.getX(i)/w,2)*w*.35)
  geo.computeVertexNormals()
  return mesh(parent,geo,m,0,0,z)
 }
 for(let i=0;i<3;i++){
  const x=[-406,0,391][i],w=[306,407,290][i],h=[189,221,185][i]
  const rig=group(scene,x,-38,i===1?0:36)
  rig.rotation.y=[.51,0,-.53][i]
  box(rig,dark,0,-145,-14,27,118,23)
  box(rig,edge,0,-198,5,w*.44,9,93)
  box(rig,dark,0,-202,5,w*.46,6,94)
  shadow(x,-245,55,w*.78,245)
  const panel=group(rig)
  curved(panel,w+19,h+22,-4,edge)
  curved(panel,w+16,h+18,-2,charcoal)
  const screen=curved(panel,w,h,0,basic(0xffffff,{map:wallpaper(i)}))
  box(panel,glow,0,-h/2-4,1,12,1.6,2)
  screens.push({rig,panel,screen,key:['about','work','experience'][i]})
 }
 // Closed case, inset front grille, bearing hubs and independently rotating impellers.
 const pc=group(scene,635,-50,49);pc.rotation.y=-.085
 box(pc,dark,0,0,0,145,350,160)
 for(const y of [-174,174])box(pc,ivory,0,y,0,153,10,169)
 for(const x of [-72,72])box(pc,ivory,x,0,80,10,348,12)
 box(pc,edge,0,0,82,134,340,6)
 box(pc,charcoal,0,3,87,123,327,4)
 for(let i=0;i<8;i++)box(pc,copper,0,-151+i*5,91,106,1.6,3)
 for(const y of [120,92,64,-45,-72])box(pc,copper,-74,y,0,5,10,134)
 box(pc,ivory,-75,0,-68,5,340,11)
 for(const x of [-53,53])box(pc,dark,x,-187,3,24,20,108)
 shadow(645,-249,77,297,389)
 for(let n=0;n<14;n++)box(pc,edge,-73,-119+n*3.6,0,5,1.5,98)
 for(let y of [126,45,-44,-128])for(let z of [-52,54])mesh(pc,new T.SphereGeometry(3,8,6),copper,-76,y,z)
 for(let z of [-28,0,28])box(pc,copper,-74,14,z,5,111,6)
 box(pc,glow,-75,0,71,4,336,2)
 const fans=[]
 for(const y of [89,-49]){
  const axle=group(pc,0,y,95)
  ring(axle,copper,0,0,0,55,5);ring(axle,glow,0,0,3,50,1.7)
  const rotor=group(axle);fans.push(rotor)
  const blade=new T.Shape()
  blade.moveTo(0,7);blade.bezierCurveTo(1,23,-5,33,-20,43);blade.quadraticCurveTo(-10,50,4,48);blade.quadraticCurveTo(19,26,6,7)
  const bladeGeo=new T.ShapeGeometry(blade)
  for(let n=0;n<11;n++){
   const holder=group(rotor);holder.rotation.z=n*TAU/11
   const b=mesh(holder,bladeGeo,metal(n%3?0x754438:0xdf9660,.4));b.material.side=T.DoubleSide;b.rotation.y=.4
  }
  mesh(axle,new T.CircleGeometry(14,26),dark,0,0,8)
  ring(axle,copper,0,0,9,13,2)
  for(let r=19;r<50;r+=8)ring(axle,dark,0,0,10,r,.58)
 }
 // Keycaps share geometry and one draw call.
 const keyboard=group(scene,26,-234,336);keyboard.rotation.x=.092
 box(keyboard,dark,0,-3,0,318,15,114)
 box(keyboard,copper,0,3,0,316,4,112)
 shadow(26,-250,343,490,240)
 const caps=new T.InstancedMesh(new T.BoxGeometry(16.4,14,16),metal(0xffffff),80)
 keyboard.add(caps)
 const keys=[]
 for(let row=0;row<5;row++)for(let col=0;col<16;col++){
  if(row===4&&col>4&&col<11)continue
  const k=new T.Object3D(),space=row===4&&col===4
  k.position.set((col-7.5+(space?3:0))*19,12,(row-2)*20)
  if(space)k.scale.x=7.7
  caps.setColorAt(keys.length,new T.Color((row===0&&col===0||col===15&&row===3)?0xff5020:row===4||col===0||col===15?0x705659:0xffe1b0))
  keys.push(k)
 }
 caps.count=keys.length
 const legends=texture(1216,400,c=>{
  c.textAlign='center';c.textBaseline='middle';c.font='bold 39px monospace'
  const rows=['~1234567890-+=←×','⇥QWERTYUIOP[]\\↑↓','⇪ASDFGHJKL;↵↵↵↵↵','⇧ZXCVBNM,./⇧↑↵→↵','⌘⌥⌃⊞       ⌥←↓→ ']
  rows.forEach((row,i)=>[...row].forEach((a,j)=>{
   c.fillStyle=i===4||j===0||j===15?'#fff8dc':'#3d211d'
   c.fillText(a,j*76+38,i*80+40)
  }))
 })
 const letters=face(keyboard,basic(0xffffff,{map:legends,transparent:true}),0,19.2,0,304,100)
 letters.rotation.x=-PI/2
 const mouse=mesh(scene,new T.SphereGeometry(1,26,18),ivory,235,-231,344);mouse.scale.set(23,17,34)
 box(scene,dark,235,-215,336,4,3,13);shadow(235,-249,344,106,128)

 // Shallow relief meshes. The chair and paws stay anchored. Hair tips,
 // shoulders and ears have independent local motion.
 function relief(map,width,height,isCat){
  const geo=new T.PlaneGeometry(width,height,48,54),a=geo.attributes.position
  const rest=a.array.slice()
  const actor=mesh(scene,geo,basic(0xffffff,{map,transparent:true,alphaTest:.08,depthWrite:false}))
  actor.renderOrder=4
  function animate(t,breath){
   for(let i=0;i<a.count;i++){
    const x=rest[3*i],y=rest[3*i+1],u=x/width+.5,v=y/height+.5
    let dx=0,dy=0,dz=0
    if(isCat){
     const ear=Math.max(0,v-.8)*5
     dy=v*(2.6*Math.sin(t*2.66)+breath*10)
     dx=ear*(3*Math.sin(t*4)+breath*6)+v*breath*4
     dz=14*Math.sin(PI*v)
    }else{
     const hair=Math.max(0,(v-.81)/.19),cloth=Math.max(0,1-Math.abs(v-.45)*3.5)
     dx=hair*(6*Math.sin(t*2.3+u*11)+2*Math.sin(t*4+u*34))+cloth*3.5*Math.sin(31*u+t*1.9)
     dy=hair*2.6*Math.cos(24*u+t*3.3)+v*4*Math.sin(t*1.77)+cloth*2.1*Math.sin(t*1.77+u*4)
     dz=cloth*(13+5*Math.cos(u*32+t*1.5))+v*4
    }
    a.setXYZ(i,x+dx,y+dy,dz)
   }
   a.needsUpdate=true
  }
  return {actor,animate}
 }
 const man=relief(guy,284,332,false),cat=relief(kit,181,98,true)
 man.actor.position.set(-143,-211,591)
 cat.actor.position.set(381,-193,346)
 shadow(379,-246,350,269,157)
 const eyes=[]
 for(const [x,y] of [[-45,16],[-26,14]]){
  const lid=mesh(cat.actor,new T.CircleGeometry(1,22),basic(0xcd8545),x,y,18)
  lid.scale.set(5.1,4.5,1)
  const lash=mesh(lid,new T.TorusGeometry(.87,.13,5,16,PI),basic(0x3e1d18),0,.28,.1)
  lash.rotation.z=PI;lash.scale.y=.54
  eyes.push(lid)
 }
 const dust=new T.BufferGeometry(),points=[]
 for(let i=0;i<100;i++)points.push(Math.random()*1480-740,Math.random()*700-340,Math.random()*650)
 dust.setAttribute('position',new T.Float32BufferAttribute(points,3))
 const motes=add(scene,new T.Points(dust,new T.PointsMaterial({size:4,color:0xfff0a8,opacity:.65,transparent:true,depthWrite:false})))
 const sky=$('.sky'),title=$('.headline')
 let tall=false,h=900,dirty=true,elapsed=0,prev=performance.now(),pressed=0,throttle=0
 function resize(){
  const w=canvas.clientWidth,H=canvas.clientHeight
  tall=w/H<1.05
  h=tall?1780:Math.max(840,Math.min(1070,1600*H/w))
  const ratio=h*w/(1600*H)
  sky.src=tall?'art/vert.webp':'art/room.webp'
  cat.actor.scale.set(tall?1.28:1,ratio*(tall?1.28:1),1)
  cat.actor.position.y=-244+51*ratio*(tall?1.28:1)
  for(const m of screens)m.panel.scale.y=tall?.98:1
  renderer.setPixelRatio(Math.min(1.75,devicePixelRatio,2000/w))
  renderer.setSize(w,H,false)
  camera.aspect=1600/h;camera.fov=2*Math.atan(h/2800)*180/PI;camera.updateProjectionMatrix()
  man.actor.position.set(tall?-94:-143,tall?-189:-211,tall?990:591)
  man.actor.scale.set(1,tall?Math.min(.85,Math.max(.62,ratio)):Math.max(.95,ratio),1)
  dirty=true
 }
 resize();addEventListener('resize',resize)
 const origin=new V(),goal=new V()
 function frame(now){
  requestAnimationFrame(frame)
  const dt=Math.min((now-prev)/1000,.08);prev=now
  if(document.hidden)return
  if(s.paused&&!dirty&&now-throttle<130)return
  dirty=false;throttle=now
  if(!s.paused)elapsed+=dt
  const t=elapsed,z=s.zoom,k=screens.find(r=>r.key===s.key)||screens[1]
  const x=s.x*92,y=-s.y*54
  origin.set(x,y,1400)
  goal.set(k.rig.position.x+Math.sin(k.rig.rotation.y)*165,-38,170)
  camera.position.lerpVectors(origin,goal,z)
  camera.position.x+=Math.sin(z*PI)*(s.key==='about'?-100:135)
  camera.position.y+=Math.sin(z*PI)*55
  camera.lookAt(k.rig.position.x*z,-38*z,0)
  camera.rotateZ(Math.sin(z*PI)*(s.key==='about'?-.05:.055))
  sky.style.transform='translate(-50%,-50%) translate('+s.x*14+'px,'+s.y*9+'px)'
  title.style.marginLeft=s.x*6+'px'
  lamp.intensity=90000*s.light*(1+.023*Math.sin(t*6))
  sun.intensity=1.53+s.light*.72
  man.actor.material.opacity=Math.max(0,1-z*2.25)
  man.actor.visible=z<.45
  man.animate(t,0)
  const since=(now-s.purr)/1000,pet=s.purr&&since<1.8?Math.sin(PI*since/1.8):0
  cat.animate(t,s.paused?0:pet)
  for(const lid of eyes)lid.visible=!s.paused&&(pet>.68||t%5.5>5.34)
  cat.actor.rotation.z=s.paused?0:pet*.14
  for(const [i,fan] of fans.entries())if(!s.paused)fan.rotation.z-=dt*(s.boost?16:1.25)*(1+i*.2)
  glow.color.set(s.boost?0xff622a:0xffc870)
  motes.position.y=20*Math.sin(t*.53);motes.position.x=29*Math.sin(t*.34)
  for(const r of screens){
   const target=s.hover===r.key?1:0
   r.panel.position.z+=(target*16-r.panel.position.z)*Math.min(1,dt*10)
   r.screen.material.color.setScalar(.93+r.panel.position.z*.02)
  }
  const hit=s.tap&&now-s.tap<1100
  const key=Math.floor((hit?(now-s.tap)/83:t*2.9))%keys.length
  if(key!==pressed||!caps.instanceMatrix.version||hit){
   keys.forEach((obj,i)=>{
    obj.position.y=i===(key*13+19)%keys.length?7:12
    obj.updateMatrix();caps.setMatrixAt(i,obj.matrix)
   })
   caps.instanceMatrix.needsUpdate=true;pressed=key
  }
  renderer.render(scene,camera)
 }
 frame(performance.now())
 return {renderer}
}

