import{a as e,c as t,h,i,m,n,r,t as s,u}from"./react-three-fiber.esm-C0FfwxEH.js";import{c,i as l,n as d}from"./index-CXwI0Wsi.js";import{n as f}from"./accent-Ch3kw2Of.js";var p=c(l(),1),o=d(),a=`
uniform vec2 uSize;
uniform vec2 uMouse;
uniform float uGather;
uniform float uDpr;
attribute vec3 aFrom;
attribute vec2 aKind;
varying float vAccent;
void main() {
  float g = smoothstep(aFrom.z * .5, .5 + aFrom.z * .5, uGather);
  vec2 p = mix(aFrom.xy, position.xy, g * (2. - g));
  vec2 d = p - uMouse;
  float push = exp(-dot(d, d) / 5200.);
  p += normalize(d + .001) * push * (46. + 40. * aFrom.z);
  vAccent = aKind.y;
  gl_PointSize = aKind.x * uDpr;
  gl_Position = vec4(p.x / uSize.x * 2. - 1., 1. - p.y / uSize.y * 2., 0., 1.);
}`,g=`
uniform vec3 uAccent;
varying float vAccent;
void main() { gl_FragColor = vec4(mix(vec3(.93), uAccent, vAccent), 1.); }`;function _({source:s,light:c,onReady:l,active:d}){let{size:_,gl:v}=r(),[y,b]=p.useState(null),x=p.useMemo(()=>new m({vertexShader:a,fragmentShader:g,depthTest:!1,uniforms:{uSize:{value:new h(1,1)},uMouse:{value:new h(-999,-999)},uGather:{value:0},uDpr:{value:1},uAccent:{value:new t().copy(f(`--accent`))}}}),[]),S=p.useRef(new h(-999,-999));return p.useEffect(()=>()=>x.dispose(),[x]),p.useEffect(()=>{let t=null,h=!0;return document.fonts.ready.then(()=>{h&&s.current&&(t=function(t,h){let m=t.getBoundingClientRect(),n=document.createElement(`canvas`);n.width=Math.ceil(m.width),n.height=Math.ceil(m.height);let r=n.getContext(`2d`,{willReadFrequently:!0}),s=new e;if(!r)return s;let u=[],c=[],l=[];for(let e of t.querySelectorAll(`[data-particles]`)){let t=getComputedStyle(e),i=e.getBoundingClientRect(),s=parseFloat(t.fontSize);if(s<40){delete e.dataset.drawn;continue}e.dataset.drawn=``;let d=Math.min(devicePixelRatio,h?1.25:1.75),f=Math.max(2,Math.round(s/(h?24:34)*d))/d;r.clearRect(0,0,n.width,n.height),r.font=`${t.fontWeight} ${t.fontSize} ${t.fontFamily}`,r.letterSpacing=t.letterSpacing,r.textBaseline=`alphabetic`;let p=t.textTransform===`uppercase`?(e.textContent??``).toUpperCase():e.textContent??``,o=r.measureText(p),a=i.y-m.y+i.height/2+(o.fontBoundingBoxAscent-o.fontBoundingBoxDescent)/2,g=i.x-m.x;r.fillText(p,g,a);let{data:_,width:v,height:y}=r.getImageData(0,0,n.width,n.height),b=(e,t,h)=>{u.push(e,t,0),c.push(Math.random()*m.width,Math.random()*m.height,Math.random()),l.push(f*.74,h)},x=Math.max(0,i.y-m.y-s*.2),S=Math.min(y,i.bottom-m.y+s*.2);for(let e=x;e<S;e+=f)for(let t=g;t<Math.min(v,g+o.width+4);t+=f)(_[(Math.floor(e)*v+Math.floor(t))*4+3]??0)>130&&b(t,e,0);if(e.dataset.particles===`title`){let e=s*.17;for(let t=0;t<e;t+=f)for(let h=0;h<e;h+=f)b(g+o.width+s*.05+h,a-e+t,1)}}return s.setAttribute(`position`,new i(new Float32Array(u),3)),s.setAttribute(`aFrom`,new i(new Float32Array(c),3)),s.setAttribute(`aKind`,new i(new Float32Array(l),2)),s}(s.current,c),b(t),l())}),()=>{h=!1,t?.dispose()}},[s,c,_.width,_.height,l]),p.useEffect(()=>{let e=e=>{let t=v.domElement.getBoundingClientRect();S.current.set(e.clientX-t.x,e.clientY-t.y)},t=()=>S.current.set(-999,-999);return addEventListener(`pointermove`,e,{passive:!0}),addEventListener(`pointerup`,t),document.documentElement.addEventListener(`pointerleave`,t),()=>{removeEventListener(`pointermove`,e),removeEventListener(`pointerup`,t),document.documentElement.removeEventListener(`pointerleave`,t)}},[v]),n((e,t)=>{let h=Math.min(t,.05),{uSize:i,uMouse:m,uGather:n,uDpr:r}=x.uniforms;i&&m&&n&&r&&(i.value.set(_.width,_.height),m.value.lerp(S.current,1-Math.exp(-9*h)),r.value=v.getPixelRatio(),n.value=u.damp(n.value,+!!d,1.9,h))}),y&&o.jsx(`points`,{geometry:y,material:x,frustumCulled:!1})}function v(e){return o.jsx(s,{frameloop:e.active?`always`:`never`,dpr:[1,e.light?1.25:1.75],flat:!0,gl:{alpha:!0,antialias:!1},children:o.jsx(_,{...e})})}export{v as default};