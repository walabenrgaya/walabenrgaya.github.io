import{d as e,f as t,l as n,m,n as l,o,r,t as s,u}from"./react-three-fiber.esm-C0FfwxEH.js";import{c,i,n as d,r as f,t as p}from"./index-CXwI0Wsi.js";var a=c(i(),1),h={full:{w:1320,h:1100,image:640,title:72,text:34,line:48,mono:27},light:{w:960,h:1180,image:610,title:88,text:44,line:60,mono:28}},g=e=>{let{w:t,h:n}=h[e?`light`:`full`];return t/n};async function _(e,t,m,l,r){let{w:s,h:u,...c}=h[r?`light`:`full`],i=e=>getComputedStyle(document.documentElement).getPropertyValue(e).trim(),d=e.gallery[0],f=new Image;f.src=p(d.name,1440,`webp`),await Promise.all([f.decode(),document.fonts.load(`800 70px Poppins`),document.fonts.load(`500 30px "Manrope Variable"`),document.fonts.load(`500 26px "IBM Plex Mono"`)]);let a=document.createElement(`canvas`);a.width=s,a.height=u;let g=a.getContext(`2d`);if(!g)throw Error(`Canvas 2D indisponible`);g.beginPath(),g.roundRect(3,3,s-6,u-6,44),g.fillStyle=i(`--surface`),g.fill(),g.strokeStyle=`rgba(255,255,255,.3)`,g.lineWidth=3,g.stroke(),g.fillStyle=i(`--accent`),g.font=`500 ${c.mono}px "IBM Plex Mono"`,g.letterSpacing=`2.7px`,g.fillText(`${l?`${m.featured} · `:``}${e.category[t]} · ${e.year}`.toUpperCase(),62,98),g.letterSpacing=`0px`;let _=s-62-38;g.beginPath(),g.arc(_,88,44,0,7),g.fill(),g.strokeStyle=i(`--accent-ink`),g.lineWidth=6,g.lineCap=`round`,g.lineJoin=`round`,g.beginPath(),g.moveTo(_-14,102),g.lineTo(_+14,74),g.moveTo(_-10,74),g.lineTo(_+14,74),g.lineTo(_+14,98),g.stroke();let v=s-124,y=c.image,b=Math.max(v/f.naturalWidth,y/f.naturalHeight);g.save(),g.beginPath(),g.roundRect(62,160,v,y,20),g.clip(),g.drawImage(f,62,160,f.naturalWidth*b,f.naturalHeight*b),g.restore(),g.fillStyle=i(`--text`),g.font=`800 ${c.title}px Poppins`,g.letterSpacing=`-2px`,g.fillText(e.title,59,160+y+c.title*1.38),g.letterSpacing=`0px`,g.fillStyle=`#d2d2d2`,g.font=`500 ${c.text}px "Manrope Variable"`,function(e,t,n){let m=[],l=``;for(let o of t.split(` `)){let t=l?`${l} ${o}`:o;e.measureText(t).width>n&&l?(m.push(l),l=o):l=t}return[...m,l]}(g,e.benefit[t],v).slice(0,r?4:2).forEach((e,t)=>g.fillText(e,62,160+y+c.title*1.38+c.line*(t+1.25)));let x=new o(a);return x.minFilter=n,x.anisotropy=8,x}var v=`
uniform float uOffset;
uniform float uWidth;
varying vec2 vUv;
varying float vSide;
void main() {
  vUv = uv;
  float a = clamp(uOffset, -1.4, 1.4);
  float side = smoothstep(0., 1., abs(a));
  float bend = 1.75 * side + .0001;
  float theta = position.x / uWidth * bend;
  float radius = uWidth / bend;
  vec3 p = vec3(sin(theta) * radius, position.y, (1. - cos(theta)) * radius);
  float turn = -a * .42;
  p.xz = vec2(p.x * cos(turn) + p.z * sin(turn), -p.x * sin(turn) + p.z * cos(turn));
  p.z -= side * uWidth * .12;
  vSide = side;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.);
}`,y=`
uniform sampler2D uMap;
uniform float uOpacity;
varying vec2 vUv;
varying float vSide;
void main() {
  vec4 c = texture2D(uMap, vUv);
  float shade = mix(1., .3 + .25 * abs(vUv.x - .5) * 2., vSide);
  gl_FragColor = vec4(c.rgb * shade, c.a * uOpacity);
}`,b=d(),x=[-2,-1,0,1,2],S=f.length,C=e=>(e%S+S)%S,w=(e,t,n)=>Math.min(e*(n?.78:.46),(t-30)*g(n));function T({motion:n,textures:o,light:s}){let c=a.useRef([]),{size:i,camera:d}=r(),f=w(i.width,i.height,s),p=a.useMemo(()=>new t(f,f/g(s),40,1),[f,s]),h=a.useMemo(()=>x.map(()=>new m({transparent:!0,depthWrite:!1,vertexShader:v,fragmentShader:y,uniforms:{uMap:{value:null},uOffset:{value:0},uWidth:{value:1},uOpacity:{value:1}}})),[]);return a.useEffect(()=>()=>p.dispose(),[p]),a.useEffect(()=>()=>{for(let e of h)e.dispose()},[h]),a.useEffect(()=>{d instanceof e&&(d.position.z=i.width*1.15,d.fov=u.radToDeg(2*Math.atan(i.height/2/d.position.z)),d.near=10,d.far=6e3,d.updateProjectionMatrix())},[d,i]),l((e,t)=>{let m=n.current;m.value=u.damp(m.value,m.target,7,Math.min(t,.05));let l=Math.round(m.value);x.forEach((e,t)=>{let n=c.current[t],r=h[t]?.uniforms;if(!n||!r?.uMap||!r.uOffset||!r.uWidth||!r.uOpacity)return;let s=l+e-m.value,i=Math.abs(s);n.position.x=Math.sign(s)*(Math.min(i,1)*f*1.03+Math.max(0,i-1)*f*.8),n.renderOrder=10-i,n.visible=i<1.9,r.uMap.value=o[C(l+e)],r.uOffset.value=s,r.uWidth.value=f,r.uOpacity.value=1-u.smoothstep(i,1.2,1.8)})}),b.jsx(b.Fragment,{children:x.map((e,t)=>b.jsx(`mesh`,{ref:e=>{c.current[t]=e},geometry:p,material:h[t],frustumCulled:!1},e))})}function E({active:e,motion:t,light:n,lang:m,t:l,onReady:o}){let[r,u]=a.useState([]);return a.useEffect(()=>{let e=[],t=!0;return Promise.all(f.map((e,t)=>_(e,m,l,t===0,n))).then(n=>{if(e=n,!t)return n.forEach(e=>e.dispose());u(n),o()}),()=>{t=!1,e.forEach(e=>e.dispose())}},[m,l,n,o]),b.jsx(s,{frameloop:e?`always`:`never`,dpr:[1,n?1.25:1.75],flat:!0,gl:{alpha:!0,antialias:!0},children:r.length>0&&b.jsx(T,{motion:t,textures:r,light:n})})}export{E as default};