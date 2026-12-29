import * as T from './lib/three.module.min.js'

// Sweep a rounded aluminium section around a nonplanar closed path.
// Each section rotates through 1.5 turns, joining the opposite face at the seam.
function band(U,V){
 const vertices=[],uv=[],indices=[],tau=Math.PI*2
 const path=a=>{
  const r=1.29+.11*Math.cos(3*a+.3)
  return new T.Vector3(r*Math.cos(a)*1.16,r*Math.sin(a)*.94,.49*Math.sin(2*a+.48))
 }
 for(let i=0;i<=U;i++){
  const a=tau*i/U,c=path(a)
  const t=path(a+.0001).sub(path(a-.0001)).normalize()
  const side=new T.Vector3(t.y,-t.x,0).normalize().applyAxisAngle(t,1.5*a+.45*Math.sin(3*a)+.28)
  const up=side.clone().cross(t).normalize()
  const bend=1+.12*Math.sin(3*a-.8)
  for(let j=0;j<=V;j++){
   const b=tau*j/V
   const round=q=>Math.sign(q)*Math.pow(Math.abs(q),.68)
   const p=c.clone().addScaledVector(side,.60*bend*round(Math.cos(b))).addScaledVector(up,.28*bend*round(Math.sin(b)))
   vertices.push(...p.toArray());uv.push(i/U,j/V)
   if(i<U&&j<V){
    const l=i*(V+1)+j,r=l+V+1
    indices.push(l,r,l+1,r,r+1,l+1)
   }
  }
 }
 const g=new T.BufferGeometry()
 g.setIndex(indices)
 g.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 g.computeVertexNormals()
 const normal=g.attributes.normal
 function weld(i,j){
  const n=new T.Vector3().fromBufferAttribute(normal,i).add(new T.Vector3().fromBufferAttribute(normal,j)).normalize()
  for(const k of [i,j])normal.setXYZ(k,n.x,n.y,n.z)
 }
 for(let i=0;i<=U;i++)weld(i*(V+1),i*(V+1)+V)
 for(let j=0;j<=V;j++)weld(j,U*(V+1)+(j+V/2)%V)
 return g
}

const vertexShader=`
varying vec3 vN,vP;
varying vec2 vUv;
void main(){
 vec4 pos=modelViewMatrix*vec4(position,1.);
 vP=pos.xyz;vN=normalMatrix*normal;vUv=uv;
 gl_Position=projectionMatrix*pos;
}`

const fragmentShader=`
varying vec3 vN,vP;
varying vec2 vUv;
uniform float phase;
uniform float shift;
float soft(float x,float at,float w,float blur){
 return 1.-smoothstep(w,w+blur,abs(x-at));
}
void main(){
 vec3 n=normalize(vN), eye=normalize(-vP);
 if(dot(n,eye)<0.) n=-n;
 vec3 dp=normalize(dFdx(vP)*dFdy(vUv.y)-dFdy(vP)*dFdx(vUv.y)+vec3(1e-12));
 float groove=vUv.x*176.;
 float aa=1.-smoothstep(.18,.58,fwidth(groove));
 float line=sin(groove*6.283185);
 float density=smoothstep(-.8,.25,sin(vUv.x*18.849+1.8));
 float brush=aa*(.18+.82*density);
 n=normalize(n+dp*(line*.066*brush));
 vec3 r=reflect(-eye,n);
 float y=.8*r.y+.42*r.x+.14*sin(5.*r.z+phase);
 float rim=pow(1.-clamp(dot(eye,n),0.,1.),3.);
 vec3 ice=mix(vec3(.28,.34,1.),vec3(.75,.27,.08),shift);
 vec3 metal=vec3(.021,.022,.033);
 metal+=vec3(.17,.18,.21)*smoothstep(-.1,.75,y);
 metal+=vec3(.59,.6,.62)*soft(y,.61,.025,.31);
 metal+=vec3(.62,.69,.76)*soft(y,.75,.035,.035);
 metal+=vec3(.34,.35,.42)*soft(y,-.47,.017,.09);
 metal+=vec3(.82,.85,.95)*soft(r.x-.23*r.y,-.57,.08,.075)*smoothstep(-.75,.15,r.z);
 metal+=vec3(.42,.45,.49)*soft(r.x+.19*r.z,.67,.015,.12);
 metal+=ice*(.36*soft(y,-.23,.06,.24)+.84*soft(r.x-.2*r.y,.94,.07,.10));
 metal+=ice*rim*.62 + vec3(.51,.54,.62)*pow(rim,6.);
 metal*=1.-brush*.68*(1.-smoothstep(-1.,-.28,line));
 metal+=vec3(.12)*brush*pow(max(0.,line),5.);
 metal*=.70+.30*smoothstep(-1.4,.5,vP.y);
 gl_FragColor=vec4(metal,1.);
}`

export function mount(canvas){
 const container=canvas.parentElement
 const weak=innerWidth<740 || (navigator.hardwareConcurrency||8)<5
 const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'high-performance'})
 const gl=renderer.getContext()
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(34,1,.1,80)
 const uniforms={phase:{value:0},shift:{value:0}}
 const material=new T.ShaderMaterial({vertexShader,fragmentShader,uniforms,side:T.DoubleSide})
 const mesh=new T.Mesh(band(weak?152:260,weak?36:64),material)
 scene.add(mesh)
 const state={x:0,y:0,drag:0,zoom:0,turn:0,shift:0,speed:1}
 let quality=weak?1.35:1.5,w=0,h=0
 const size=()=>{
  const W=container.clientWidth,H=container.clientHeight
  if(!W||!H)return
  w=W;h=H
  const scale=Math.min(devicePixelRatio||1,quality,Math.sqrt(1150000/(W*H)))
  renderer.setSize(Math.round(W*scale),Math.round(H*scale),false)
  camera.aspect=W/H
  camera.updateProjectionMatrix()
 }
 size()
 const ro=new ResizeObserver(size);ro.observe(container)
 function draw(t){
  camera.position.z=(6.75+Math.max(0,1.23-camera.aspect)*3.8)-state.zoom*4.86
  mesh.rotation.set(-.47+Math.sin(t*.54)*.16+state.y*.27+state.turn*.53,.11+Math.cos(t*.42)*.22+state.x*.44+state.drag+state.turn*1.3,-.30+.13*Math.sin(t*.46)+state.turn*.94,'YXZ')
  uniforms.phase.value=t*.57+state.x*.48
  uniforms.shift.value=state.shift
  renderer.render(scene,camera)
 }
 draw(0)
 if(gl.getError()!==gl.NO_ERROR)throw Error('WebGL unavailable')
 return {draw,state,size,lower(){if(quality>.78){quality*=.78;size()}},dispose(){ro.disconnect();mesh.geometry.dispose();material.dispose();renderer.dispose()}}
}
