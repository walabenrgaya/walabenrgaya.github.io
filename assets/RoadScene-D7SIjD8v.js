import{a as e,c as t,d as n,g as r,h as i,i as a,m as o,n as f,o as c,r as l,s,t as d,u}from"./react-three-fiber.esm-C0FfwxEH.js";import{c as p,i as m,n as h}from"./index-CXwI0Wsi.js";import{n as g,t as _}from"./accent-Ch3kw2Of.js";var v=p(m(),1),y=`
varying float vDist;
float haze() { return smoothstep(46., 10., vDist) * smoothstep(.4, 2.2, vDist); }`,b=`
varying float vDist;
uniform float uSize;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.);
  vDist = -mv.z;
  gl_PointSize = clamp(uSize / vDist, 1.2, 5.);
  gl_Position = projectionMatrix * mv;
}`,x=`
uniform vec3 uColor;
uniform float uAlpha;
${y}
void main() { gl_FragColor = vec4(uColor, uAlpha * haze()); }`,S=`
varying vec2 vUv;
varying float vDist;
void main() {
  vUv = uv;
  vec4 mv = modelViewMatrix * vec4(position, 1.);
  vDist = -mv.z;
  gl_Position = projectionMatrix * mv;
}`,C=`
uniform vec3 uAccent;
uniform float uTime;
varying vec2 vUv;
${y}
void main() {
  float x = abs(vUv.x * 2. - 1.);
  float w = .014 + .0017 * vDist;
  float core = 1. - smoothstep(w, w * 2.2, x);
  float pulse = pow(.5 + .5 * sin(vUv.y * 2.4 - uTime * 2.2), 18.);
  float glow = exp(-x * 7.) * (.42 + .3 * pulse) * (1. - x);
  vec3 c = mix(uAccent, vec3(1.), core * .45);
  gl_FragColor = vec4(c, (core + glow) * haze());
}`,w=`
uniform float uGather;
uniform float uTime;
uniform float uSize;
attribute vec3 aFrom;
attribute float aSeed;
attribute float aTone;
attribute float aSoft;
uniform vec2 uMouse;
uniform float uBlur;
uniform float uAspect;
varying float vSeed;
varying float vBlur;
void main() {
  float g = smoothstep(aSeed * .45, .55 + aSeed * .45, uGather);
  vec3 p = mix(aFrom, position, g);
  p += mix(.05, .006, g) * vec3(sin(uTime + aSeed * 40.), cos(uTime * .8 + aSeed * 30.), sin(uTime * .6 + aSeed * 20.));
  vec4 mv = modelViewMatrix * vec4(p, 1.);
  vSeed = mix(.3, .05 + 1.05 * pow(aTone, 1.25), g);
  gl_PointSize = max(1., uSize / -mv.z * mix(.5, .66 + .32 * aTone, g));
  gl_Position = projectionMatrix * mv;
  /* Sous la souris, chaque point s'élargit, s'adoucit et prend la teinte de la photo floutée. */
  vec2 d = (gl_Position.xy / gl_Position.w - uMouse) * vec2(uAspect, 1.);
  vBlur = (1. - smoothstep(.1, .3, length(d))) * uBlur * g;
  gl_PointSize = mix(gl_PointSize, uSize / -mv.z * 5.5, vBlur);
  /* Plus un point est large, plus il est transparent : l'éclat reste constant. */
  float wide = gl_PointSize * -mv.z / uSize;
  vSeed = mix(vSeed, min(1., 3.3 * aSoft / (wide * wide)), smoothstep(0., .18, vBlur));
}`,T=`
uniform vec3 uColor;
uniform float uFade;
varying float vSeed;
varying float vBlur;
void main() {
  float r = length(gl_PointCoord - .5) * 2.;
  if (r > 1.) discard;
  float edge = 1. - r * r;
  gl_FragColor = vec4(uColor, vSeed * uFade * mix(1., edge * edge, smoothstep(0., .18, vBlur)));
}`,E=h(),D=26,O=e=>Math.sin(e*.115)*4.6+Math.sin(e*.047+1)*3,k=e=>Math.sin(e*.06)*.9,A=(e,t)=>{let n=Math.abs(e-O(t)),r=u.smoothstep(n,1.6,15);return k(t)+r*(1.7+Math.sin(e*.31+t*.17)*1.5+Math.sin(e*.13-t*.23)*1.7)-.05},j=(t,n)=>{let r=new e;r.setAttribute(`position`,new a(new Float32Array(t),3));for(let[e,[t,i]]of Object.entries(n??{}))r.setAttribute(e,new a(new Float32Array(t),i));return r},M=5.9;async function N(e){let t=new Image;t.src=`/img/portrait.webp`,await t.decode();let n=e?125:215,r=document.createElement(`canvas`);r.width=r.height=n;let i=r.getContext(`2d`,{willReadFrequently:!0}),a=[],o=[],f=[],l=[],s=[];if(i){i.imageSmoothingQuality=`high`,i.drawImage(t,0,0,n,n);let{data:e}=i.getImageData(0,0,n,n),c=document.createElement(`canvas`);c.width=c.height=Math.round(n/9),c.getContext(`2d`)?.drawImage(r,0,0,c.width,c.height);let d=document.createElement(`canvas`);d.width=d.height=n;let u=d.getContext(`2d`,{willReadFrequently:!0});u?.drawImage(c,0,0,n,n);let p=u?.getImageData(0,0,n,n).data??e;for(let t=0;t<n;t++)for(let r=0;r<n;r++){let i=(t*n+r)*4,c=(e[i+3]??0)/255;if(c<.08||Math.random()>c*c*1.25)continue;a.push((r/n-.5)*M,(.5-t/n)*M,0);let d=Math.random()*6.283,u=2+Math.random()*7;o.push(Math.cos(d)*u,Math.sin(d)*u*.6,(Math.random()-.5)*6),f.push(Math.random()),l.push((e[i]??0)/255),s.push((p[i]??0)/255)}}return{geometry:j(a,{aFrom:[o,3],aSeed:[f,1],aTone:[l,1],aSoft:[s,1]}),spacing:M/n,shade:new c(r)}}function P(e){let t=document.createElement(`canvas`);t.width=512,t.height=64;let n=t.getContext(`2d`);return n&&(n.font=`500 34px "IBM Plex Mono", monospace`,n.letterSpacing=`4px`,n.textAlign=`center`,n.fillStyle=`#fff`,n.fillText(e.toUpperCase(),256,44)),new c(t)}function F({progress:e,labels:a,light:c}){let{size:d,gl:p}=l(),[m,h]=v.useState(null),y=v.useRef(null),F=v.useRef({p:e.current,side:1,gather:0}),I=a.length,L=I*D,R=v.useMemo(()=>new s(Array.from({length:Math.ceil((L+46)/3)},(e,t)=>new r(O(4-t*3),k(4-t*3),4-t*3))),[L]),z=v.useMemo(()=>({...function(e,t){let n=[],r=[],i=t?1.7:1.05,a=t?1.5:1;for(let t=6;t>-e-44;t-=a){let e=Math.round(O(t)/i)*i;for(let o=e-34;o<e+34;o+=i){let e=A(o,t);n.push(o,e,t,o+i,A(o+i,t),t),(Math.round(o/i)+Math.round(t/a))%3==0&&r.push(o,e+.02,t)}}return{lines:j(n),dots:j(r)}}(L,c),...function(e){let t=e.getSpacedPoints(900),n=[],r=[],i=[],a=[];t.forEach((e,o)=>{let f=t[Math.min(o+1,900)]??e,c=t[Math.max(o-1,0)]??e,l=-(f.z-c.z),s=f.x-c.x,d=Math.hypot(l,s)||1,u=l/d*2.1,p=s/d*2.1;if(n.push(e.x-u,e.y+.06,e.z-p,e.x+u,e.y+.06,e.z+p),r.push(0,o/9,1,o/9),o%2==0)for(let t of[-1.15,1.15])a.push(e.x+u*t,e.y+.08,e.z+p*t);o<900&&i.push(o*2,o*2+1,o*2+2,o*2+1,o*2+3,o*2+2)});let o=j(n,{uv:[r,2]});return o.setIndex(i),{road:o,sides:j(a)}}(R),labels:a.map(P)}),[R,L,c,a]),B=v.useMemo(()=>_(`--accent`),[]),V=v.useRef({x:9,y:9,on:!1});v.useEffect(()=>{let e=e=>{let t=p.domElement.getBoundingClientRect();V.current={x:(e.clientX-t.x)/t.width*2-1,y:1-(e.clientY-t.y)/t.height*2,on:!0}},t=()=>{V.current.on=!1},n=e=>{e.pointerType!==`mouse`&&t()};return addEventListener(`pointermove`,e,{passive:!0}),addEventListener(`pointerdown`,e,{passive:!0}),addEventListener(`pointerup`,n),addEventListener(`pointercancel`,t),document.documentElement.addEventListener(`pointerleave`,t),()=>{removeEventListener(`pointermove`,e),removeEventListener(`pointerdown`,e),removeEventListener(`pointerup`,n),removeEventListener(`pointercancel`,t),document.documentElement.removeEventListener(`pointerleave`,t)}},[p]);let H=v.useRef(null),U=v.useMemo(()=>{let e=g(`--accent`),n=(e,t,n=1)=>new o({transparent:!0,depthWrite:!1,vertexShader:b,fragmentShader:x,uniforms:{uColor:{value:e},uAlpha:{value:t},uSize:{value:n}}}),r=new t(1,1,1);return{lines:n(r,.17),dots:n(r,.5,26),sides:n(e,.6,24),road:new o({transparent:!0,depthWrite:!1,side:2,blending:2,vertexShader:S,fragmentShader:C,uniforms:{uAccent:{value:e},uTime:{value:0}}}),portrait:new o({transparent:!0,depthWrite:!1,depthTest:!1,vertexShader:w,fragmentShader:T,uniforms:{uGather:{value:0},uTime:{value:0},uSize:{value:1},uMouse:{value:new i(9,9)},uBlur:{value:0},uAspect:{value:1},uFade:{value:1},uColor:{value:new t(.94,.96,.92)}}})}},[]);return v.useEffect(()=>()=>{for(let e of[z.lines,z.dots,z.road,z.sides])e.dispose();for(let e of z.labels)e.dispose()},[z]),v.useEffect(()=>{let e=!0,t;return N(c).then(n=>{t=n.geometry,e?h(n):(t.dispose(),n.shade.dispose())}).catch(()=>void 0),()=>{e=!1,t?.dispose()}},[c]),v.useEffect(()=>()=>{for(let e of Object.values(U))e.dispose()},[U]),f(({camera:t},r)=>{let i=Math.min(r,.05),a=F.current;a.p=u.damp(a.p,e.current,6,i);let o=Math.min(I-1,Math.floor(a.p*I));a.side=u.damp(a.side,o%2?-1:1,2.6,i),a.gather=u.damp(a.gather,m&&a.p*I<.62?1:0,2.2,i);let f=-a.p*(L-D*.35);if(t.position.set(O(f)*.85,k(f)+2.5,f+3),t.lookAt(O(f-11)*.9,k(f-11)+1.1,f-11),t instanceof n){let[e,n]=[d.width,d.height];t.setViewOffset(e,n,c?0:-a.side*e*.2,c?-n*.16:0,e,n)}y.current&&(y.current.position.copy(t.position),y.current.quaternion.copy(t.quaternion));let{portrait:l,road:s}=U;if(l.uniforms.uTime&&l.uniforms.uGather&&l.uniforms.uFade&&l.uniforms.uSize&&s.uniforms.uTime){l.uniforms.uTime.value+=i,s.uniforms.uTime.value+=i,l.uniforms.uGather.value=a.gather,m&&t instanceof n&&(l.uniforms.uSize.value=m.spacing*d.height*p.getPixelRatio()/(2*Math.tan(u.degToRad(t.fov/2))));let{uMouse:e,uBlur:r,uAspect:o}=l.uniforms;if(e&&r&&o){let t=e.value,{x:n,y:a,on:f}=V.current;r.value<.02?t.set(n,a):t.set(u.damp(t.x,n,11,i),u.damp(t.y,a,11,i)),r.value=u.damp(r.value,+!!f,6,i),o.value=d.width/d.height}H.current&&(H.current.opacity=u.smoothstep(a.gather,.45,.95)*.93),l.uniforms.uFade.value=1-u.smoothstep(a.p*I,.7,1.15)}}),E.jsxs(E.Fragment,{children:[E.jsx(`lineSegments`,{geometry:z.lines,material:U.lines}),E.jsx(`points`,{geometry:z.dots,material:U.dots}),E.jsx(`points`,{geometry:z.sides,material:U.sides}),E.jsx(`mesh`,{geometry:z.road,material:U.road,frustumCulled:!1}),E.jsx(`group`,{ref:y,children:m&&E.jsxs(`group`,{position:[0,c?-.95:.2,c?-13.6:-8.4],children:[E.jsxs(`mesh`,{renderOrder:4,children:[E.jsx(`planeGeometry`,{args:[M,M]}),E.jsx(`meshBasicMaterial`,{ref:H,color:`#070807`,map:m.shade,transparent:!0,opacity:0,depthTest:!1,depthWrite:!1})]}),E.jsx(`points`,{geometry:m.geometry,material:U.portrait,renderOrder:5,frustumCulled:!1})]})}),a.slice(1).map((e,t)=>{let n=-((t+1)/I*(L-D*.35))-1;return E.jsxs(`group`,{position:[O(n),k(n)+2.3,n],children:[E.jsxs(`mesh`,{children:[E.jsx(`torusGeometry`,{args:[2.7,.022,6,90]}),E.jsx(`meshBasicMaterial`,{color:B,transparent:!0,opacity:.95,fog:!1})]}),E.jsxs(`mesh`,{rotation:[0,0,.4],children:[E.jsx(`torusGeometry`,{args:[3.25,.008,4,90]}),E.jsx(`meshBasicMaterial`,{color:`#fff`,transparent:!0,opacity:.35})]}),E.jsx(`sprite`,{position:[0,3.75,0],scale:[4.8,.6,1],children:E.jsx(`spriteMaterial`,{map:z.labels[t+1],color:B,transparent:!0,depthWrite:!1})})]},e)})]})}function I({active:e,...t}){return E.jsx(d,{frameloop:e?`always`:`never`,dpr:[1,t.light?1.25:1.5],camera:{fov:t.light?62:50,near:.3,far:80},flat:!0,gl:{alpha:!0,antialias:!t.light},children:E.jsx(F,{...t})})}export{I as default};