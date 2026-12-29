import * as T from './lib/three.module.min.js'
const $=q=>document.querySelector(q),clamp=(v)=>Math.max(0,Math.min(1,v))
const gold='#ffba75',cream='#fff5df',sage='#84d6bd',muted='#b4c4c4'
const mix=(a,b,t)=>a+(b-a)*t,pi=Math.PI
const sizes={
 wide:{w:1200,h:675,src:'film',screens:[
 [410,232,560,221,559,359,409,353],
 [569,209,849,185,845,375,568,360],
 [859,206,1087,179,1084,393,858,374]],
 head:[211,200,145,126],hood:[236,460,235,148],cat:[1089,511,114,61],
 lamp:[414,128,59,65],fan:[1154,232,37,65,75,3],keys:[531,454,169,49],cup:[890,438]},
 tall:{w:507,h:900,src:'pocket',screens:[
 [56,341,169,339,169,454,55,450],
 [176,336,358,325,357,468,176,455],
 [368,331,495,320,495,491,368,472]],
 head:[53,439,84,77],hood:[87,605,93,89],cat:[443,701,78,52],
 lamp:[153,289,53,54],fan:[493,487,32,65,71,2],keys:[229,543,125,43],cup:[373,528]}
}
function desktop(index){
 const canvas=document.createElement('canvas')
 const W=canvas.width=960,H=canvas.height=620,c=canvas.getContext('2d')
 const texture=new T.CanvasTexture(canvas);texture.colorSpace=T.SRGBColorSpace;texture.anisotropy=4
 const rect=(x,y,w,h,color,r=0)=>{c.fillStyle=color;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
 const text=(v,x,y,size,color=cream,font='700 '+size+'px Main',max=W-90)=>{
  c.fillStyle=color;c.font=font;c.fillText(v,x,y,max)
 }
 const line=(x,y,X,Y,color,width=3)=>{c.strokeStyle=color;c.lineWidth=width;c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke()}
 function paint(p,idx,n,hover,t,cover){
  const g=c.createLinearGradient(0,0,900,600)
  g.addColorStop(0,hover?'#2a4549':'#182c30');g.addColorStop(1,'#0c131b');rect(0,0,W,H,g)
  const accent=index===1?gold:sage
  rect(0,0,W,76,'#090e13aa')
  for(let i=0;i<3;i++)rect(38+i*32,30,16,16,[gold,'#b99a73','#718b86'][i],9)
  text(['PROFILE','WORKSPACE','TIMELINE'][index],168,50,29,muted,'29px Type')
  text('0'+(index+1),853,51,30,accent,'30px Type')
  text(['About me','Projects','Experience'][index],48,193,88)
  const a=hover?12:0
  line(840+a,178-a,892+a,126-a,accent,10);line(842+a,126-a,892+a,126-a,accent,10);line(892+a,121-a,892+a,177-a,accent,10)
  line(48,234,912,234,'#64777a',2)
  if(index===0){
   // A spinning record and a miniature spectrum analyser.
   const x=229,y=423
   for(let r=149;r>38;r-=6){
    c.beginPath();c.arc(x,y,r,0,pi*2);c.fillStyle=r%4===1?'#10151a':'#35474a';c.fill()
   }
   c.beginPath();c.arc(x,y,61,0,pi*2);c.fillStyle=gold;c.fill()
   c.beginPath();c.arc(x,y,9,0,pi*2);c.fillStyle='#151519';c.fill()
   c.beginPath();c.arc(x,y,113,t,t+1);c.strokeStyle='#ffffff40';c.lineWidth=16;c.stroke()
   text('Suriya CK',433,363,63);text('Power BI  /  SQL',434,423,39,sage,'39px Type')
   for(let j=0;j<28;j++){let v=12+62*Math.pow(Math.cos(j*.45+t*2),2)*(.6+.4*Math.sin(j+t));rect(435+j*16,530-v,9,v,sage)}
  }else if(index===1){
   text(p?.title||'Selected work',49,313,52,cream,undefined,810)
   if(!idx&&p?.slug==='manufacturing'){
    for(let i=0;i<3;i++)line(50,370+i*72,910,370+i*72,'#39505a',2)
    let prev=454
    for(let j=0;j<24;j++){
     const height=(37+((j*73)%97)+j*2)*(.96+.04*Math.cos(t*1.7+j))
     const x=53+36*j,y=463-j*3-29*Math.sin(j*.66+t*.5)
     rect(x,532-height,25,height,j%5===4?'#65ad9d':'#416f71',3)
     if(j)line(x-24,prev,x+12,y,gold,7)
     prev=y
    }
   }else if(cover?.naturalWidth){
    c.drawImage(cover,0,cover.naturalHeight*.24,cover.naturalWidth,cover.naturalHeight*.5,48,346,864,192)
   }
   text('0'+(idx+1)+'  /  0'+n,50,592,28,gold,'28px Type')
   text(p?.status||'',548,592,28,muted,'28px Type',350)
  }else{
   line(69,303,69,530,'#52726f',5)
   ;['POPE Acoustics','Capgemini','POPE Acoustics'].forEach((name,j)=>{
    const y=317+j*106
    rect(53,y-27,32,32,j?muted:gold,18)
    text(name,119,y,49,j?cream:gold)
    text(['2025–26','2022–25','2019–21'][j],706,y,33,muted,'33px Type')
   })
  }
  for(let y=1;y<H;y+=6)rect(0,y,W,1,'#02071424')
  if(hover){c.strokeStyle=accent;c.lineWidth=6;c.strokeRect(0,0,W,H)}
  texture.needsUpdate=true
 }
 return {paint,texture}
}
export async function createDesk(state){
 const canvas=$('#stage'),scene=new T.Scene(),cam=new T.PerspectiveCamera(40,1,1,5000)
 const renderer=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'})
 const loader=new T.TextureLoader(),catalog=JSON.parse($('#data').textContent)
 const covers=catalog.map(p=>{const im=new Image();im.src='art/'+p.art+'.webp';return im})
 const panels=['about','work','experience'].map((key,i)=>({...desktop(i),key}))
 const mat=map=>{
  const focus={value:0}
  const material=new T.MeshBasicMaterial({map,side:T.DoubleSide})
  material.userData.focus=focus
  material.onBeforeCompile=shader=>{
   shader.uniforms.outOfFocus=focus
   shader.fragmentShader='uniform float outOfFocus;\n'+shader.fragmentShader.replace('#include <map_fragment>', `
    vec4 sampleDiffuseColor=texture2D(map,vMapUv);
    if(outOfFocus>.01){
     vec2 radius=vec2(.006,.009)*outOfFocus;
     vec4 soft=vec4(0.);
     for(int n=0;n<12;n++){
      float f=float(n);
      vec2 dir=vec2(cos(f*2.4),sin(f*2.4));
      soft+=texture2D(map,vMapUv+dir*radius*sqrt(f+1.)*.28,2.);
     }
     sampleDiffuseColor=mix(sampleDiffuseColor,soft/12.,outOfFocus);
     sampleDiffuseColor.rgb*=1.-.68*outOfFocus;
    }
    diffuseColor*=sampleDiffuseColor;
   `)
  }
  return material
 }
 const add=(geo,m)=>{const o=new T.Mesh(geo,m);scene.add(o);return o}
 const V=T.Vector3,D=1100
 let cfg,photo,room,rest,coords,scale=1,scaleY=1,targets=[],sparks,active=0,W,H
 const point=(x,y,z=0)=>new V((x-cfg.w/2)*(D-z)/D,(cfg.h/2-y)*(D-z)/D,z)
 function quad(q,z0,z1,material,curve=0){
  const geo=new T.PlaneGeometry(1,1,32,6),v=geo.attributes.position,uv=geo.attributes.uv
  for(let i=0;i<v.count;i++){
   const u=uv.getX(i),f=1-uv.getY(i)
   const z=mix(z0,z1,u)+curve*(u-.5)**2
   const a=point(mix(mix(q[0],q[2],u),mix(q[6],q[4],u),f),mix(mix(q[1],q[3],u),mix(q[7],q[5],u),f),z)
   v.setXYZ(i,a.x,a.y,a.z)
  }
  return add(geo,material)
 }
 const hill=(x,y,[cx,cy,rx,ry])=>clamp(1-((x-cx)/rx)**2-((y-cy)/ry)**2)
 function build(){
  scene.traverse(o=>{o.geometry?.dispose();o.material?.dispose()});scene.clear()
  const {w,h,head,hood,cat,screens}=cfg
  const geo=new T.PlaneGeometry(w,h,216,144),v=geo.attributes.position,uv=geo.attributes.uv
  coords=[]
  // Project the painted keyframe onto a continuous depth surface. The window,
  // walls, desktop, chair and foreground each have their own depth range.
  for(let i=0;i<v.count;i++){
   const x=uv.getX(i)*w,y=(1-uv.getY(i))*h
   const windowDepth=clamp((h*.41-y)/80)*clamp((x-w*.34)/120)*520
   const deskDepth=clamp((y/h-.61)*3.15)*325
   const skull=hill(x,y,head),jacket=hill(x,y,hood),fur=hill(x,y,cat)
   let z=-12+(x/w)*17+deskDepth*.28+118*skull+94*jacket+45*fur
   for(const q of screens){
    const distance=Math.max(0,q[0]-x,x-q[2],q[3]-y,y-q[5])
    const planeZ=mix(16,cfg===sizes.tall?23:31,clamp((x-q[0])/(q[2]-q[0])))
    z=mix(z,planeZ-8,clamp(1-distance/105)*clamp(1-skull*2)*clamp(y/(h*.48)))
   }
   const p=point(x,y,z);v.setXYZ(i,p.x,p.y,z)
   if(skull+jacket+fur>0)coords.push({i,x,y,skull,jacket,fur})
  }
  rest=v.array.slice()
  room=add(geo,mat(photo))
  targets=screens.map((q,i)=>{
   const z0=19,z1=cfg===sizes.tall?26:36
   const rim=cfg===sizes.tall?3:5
   const bezel=q.map((v,j)=>v+rim*[-1,-1,1,-1,1,1,-1,1][j])
   const body=quad(bezel,z0-2,z1-2,new T.MeshBasicMaterial({color:0x111418,side:T.DoubleSide}),18)
   const back=quad(bezel,z0-11,z1-11,new T.MeshBasicMaterial({color:0x252124,side:T.DoubleSide}),18)
   // Bridge the front rim to its back panel so edge-on pans reveal the casing.
   const front=body.geometry.attributes.position,rear=back.geometry.attributes.position
   const edges=[]
   function bridge(a,b){
    for(const [buf,i] of [[front,a],[rear,a],[rear,b],[front,a],[rear,b],[front,b]])edges.push(buf.getX(i),buf.getY(i),buf.getZ(i))
   }
   for(let row=0;row<6;row++)for(const side of [0,32])bridge(row*33+side,(row+1)*33+side)
   for(let col=0;col<32;col++)for(const edge of [0,198])bridge(col+edge,col+edge+1)
   add(new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(edges,3)),new T.MeshBasicMaterial({color:0x302a27,side:T.DoubleSide}))
   const display=quad(q,z0,z1,mat(panels[i].texture),18)
   const center=point((q[0]+q[2]+q[4]+q[6])/4,(q[1]+q[3]+q[5]+q[7])/4,(z0+z1)/2)
   const normal=new V(-(z1-z0)/(q[2]-q[0]),.025,1).normalize()
   return {display,center,normal,q}
  })
  const dots=[]
  for(let i=0;i<56;i++)dots.push((Math.random()-.5)*w,(Math.random()-.5)*h,Math.random()*450)
  const dust=new T.BufferGeometry();dust.setAttribute('position',new T.Float32BufferAttribute(dots,3))
  sparks=new T.Points(dust,new T.PointsMaterial({color:0xffdeac,size:2.6,transparent:true,opacity:.38,depthWrite:false}));scene.add(sparks)
 }

 const fx=document.createElement('canvas')
 fx.id='effects';canvas.after(fx)
 const pen=fx.getContext('2d')
 function place(selector,x,y,w,h){
  Object.assign($(selector).style,{left:(W/2+(x-cfg.w/2)*scale)+'px',top:(H/2+(y-cfg.h/2)*scaleY)+'px',width:w*scale+'px',height:h*scaleY+'px'})
 }
 let version=0
 async function layout(){
  const ticket=++version
  const w=canvas.clientWidth,h=canvas.clientHeight
  const mode=w/h<1.04?sizes.tall:sizes.wide
  if(mode!==cfg){
   const map=await loader.loadAsync('art/'+mode.src+'.webp')
   if(ticket!==version){map.dispose();return}
   photo?.dispose();photo=map;photo.colorSpace=T.SRGBColorSpace;photo.anisotropy=4
   cfg=mode;build()
  }
  W=w;H=h
  scale=W/cfg.w*1.022
  scaleY=Math.max(H/cfg.h*1.026,Math.min(scale,H/cfg.h*1.19))
  renderer.setPixelRatio(Math.min(2,devicePixelRatio,2250/W))
  renderer.setSize(W,H,false)
  fx.width=cfg.w;fx.height=cfg.h;fx.style.width=cfg.w*scale+'px';fx.style.height=cfg.h*scaleY+'px'
  cam.aspect=W/H*scaleY/scale;cam.fov=2*Math.atan(H/(2*scaleY*D))*180/pi;cam.updateProjectionMatrix()
  targets.forEach(({q},i)=>place('.monitor.'+panels[i].key,(q[0]+q[2])/2,(q[3]+q[5])/2,(q[2]-q[0])*.98,(q[5]-q[3])*.88))
  const {cat,lamp,fan,keys}=cfg
  place('#lamp',...lamp);place('#type',...keys)
  place('#pet',cat[0],cat[1],cat[2]*1.8,cat[3]*1.7);place('#heart',cat[0]-.5*cat[2],cat[1]-cat[3],30,30)
  place('#turbo',fan[0],fan[1]+fan[4]*(fan[5]-1)/2,fan[2]*1.4,fan[4]*fan[5])
 }
 await Promise.all([document.fonts.load('700 36px Main'),document.fonts.load('28px Type'),layout()])
 addEventListener('resize',layout)
 function practical(t,pet){
  const c=pen,{w,h,lamp,fan,keys,cat,cup}=cfg
  c.clearRect(0,0,w,h)
  const halo=(x,y,r,col)=>{
   const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,'transparent')
   c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)
  }
  c.save();c.translate(state.x*4,state.y*3)
  c.globalAlpha=.86+.07*Math.cos(t*4)
  halo(lamp[0],lamp[1],cfg===sizes.tall?65:118,state.light>.5?'#ffa34991':'#060d14ed')
  const [x,y,b,d,gap,count]=fan
  for(let i=0;i<count;i++){
   c.save();c.translate(x,y+i*gap);c.scale(b/d,1)
   if(state.boost)halo(0,0,d*.8,'#ff8a2866')
   c.rotate(active*(1+i*.06))
   for(let a=0;a<10;a++){
    c.rotate(pi/5);c.beginPath();c.moveTo(0,8);c.quadraticCurveTo(-6,21,-19,d*.35);c.lineTo(-6,d*.49);c.quadraticCurveTo(9,19,3,8);c.fillStyle='#130e0b59';c.fill()
   }
   c.restore()
  }
  for(let i=0;i<3;i++){
   c.beginPath()
   for(let j=0;j<52;j++){
    const px=cup[0]+(i-1)*5+Math.sin(j*.13+t*1.55+i)*j*.16+j*.17
    c.lineTo(px,cup[1]-j)
   }
   c.lineWidth=2;c.strokeStyle='rgba(251,234,208,'+(.075+.045*Math.sin(t+i))+')';c.stroke()
  }
  if(state.tap&&performance.now()-state.tap<1250){
   const id=Math.floor((performance.now()-state.tap)/95)
   halo(keys[0]+Math.sin(id*5)*keys[2]*.3,keys[1]+Math.sin(id*3)*keys[3]*.28,19,'#ffce7ccc')
  }
  if(pet)halo(cat[0],cat[1],cat[2], 'rgba(255,157,82,'+pet*.19+')')
  c.restore()
 }
 let time=0,previous=0,lastDraw=-500,lastUI=-500,lastMode='',lastLight=1
 const gaze=new V(),eye=new V(),end=new V()
 function frame(now){
  requestAnimationFrame(frame)
  if(document.hidden)return
  const dt=Math.min(.08,(now-previous)/1000);previous=now
  const t=state.paused?time:(time+=dt),z=state.zoom
  const mode=[state.hover,state.index,state.light,state.boost,cfg.src,state.paused].join('/')
  if(state.paused&&mode===lastMode&&now-lastDraw<160)return
  lastDraw=now
  active+=state.paused?0:dt*(state.boost?7:1.55)
  if(mode!==lastMode||now-lastUI>(z>.85?90:155)){
   panels.forEach((p,i)=>{
    if(i===2&&lastMode===mode)return
    p.paint(catalog[state.index],state.index,catalog.length,state.hover===p.key||z>.95&&i===1,t,covers[state.index])
   })
   lastUI=now;lastMode=mode
  }
  const {head,cat}=cfg
  const u=(now-state.purr)/2200,pet=!state.paused&&state.purr&&u<1?Math.sin(pi*u):0
  const a=room.geometry.attributes.position
  for(const {i,x,y,skull,jacket,fur} of coords){
   const hair=skull*clamp((head[1]-y+26)/68),ear=fur*clamp((cat[1]-y)*.03)
   const sway=hair*(2.7*Math.sin(t*2.1+x*.075)+1.65*Math.sin(t*3.5+y*.15))
   const breath=jacket*Math.sin(t*1.9+x*.009)
   a.setXYZ(i,rest[i*3]+sway+breath+ear*pet*5,rest[i*3+1]+breath*2.25+hair*Math.cos(t*3+x*.12)*2.4+fur*(1.8*Math.sin(t*2.4)+pet*6)+ear*pet*6*Math.sin(t*10),rest[i*3+2]+breath*3)
  }
  a.needsUpdate=true
  const target=targets[panels.findIndex(p=>p.key===state.key)]
  const arc=Math.sin(pi*z)
  eye.set(state.x*23,state.y*-16,D)
  end.copy(target.center).addScaledVector(target.normal,830)
  cam.position.lerpVectors(eye,end,z)
  cam.position.x+=arc*(state.key==='about'?-38:48);cam.position.y+=arc*27
  gaze.set(0,0,0).lerp(target.center,z);cam.lookAt(gaze)
  cam.rotateZ(arc*(state.key==='about'?-.036:.039))
  const desired=Math.min(W*.80/((target.q[2]-target.q[0])*scale),H*.62/((target.q[5]-target.q[3])*scaleY))
  cam.zoom=mix(1,desired*830/D,z);cam.updateProjectionMatrix()
  sparks.position.y=11*Math.sin(t*.55);sparks.position.x=Math.sin(t*.29)*16
  sparks.material.opacity=(1-z)*.46
  if(lastLight!==state.light){room.material.color.setScalar(.42+.58*state.light);lastLight=state.light}
  fx.style.opacity=clamp(1-z*6)
  if(z<.17)practical(t,pet)
  room.material.userData.focus.value=z
  for(const {display} of targets)display.material.userData.focus.value=target.display===display?0:z
  renderer.render(scene,cam)
 }
 frame(performance.now())
 return {renderer}
}

