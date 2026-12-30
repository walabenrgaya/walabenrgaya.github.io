import{n,t,u}from"./react-three-fiber.esm-C0FfwxEH.js";import{c,i,n as a}from"./index-CXwI0Wsi.js";import{n as o}from"./accent-Ch3kw2Of.js";var s=c(i(),1),r=`
uniform float uTime;
varying vec3 vNormal;
varying vec3 vView;

float wave(vec3 p) {
  return sin(p.x * 2.1 + uTime * .7) * cos(p.y * 1.7 - uTime * .5) + sin(p.z * 2.6 + p.x * 1.3 + uTime * .6) * .6
    + sin(p.y * 3.1 + uTime * .4) * .35;
}
vec3 shape(vec2 a) {
  vec3 axis = vec3(cos(a.x), sin(a.x), 0.);
  vec3 dir = axis * cos(a.y) + vec3(0., 0., sin(a.y));
  vec3 p = axis + dir * .42;
  return axis * (1. + .07 * sin(a.x * 3. + uTime * .5)) + dir * (.4 + .115 * wave(p * 1.15));
}
void main() {
  vec2 a = uv * 6.2831853;
  vec3 p = shape(a);
  vec3 n = normalize(cross(shape(a + vec2(.02, 0.)) - p, shape(a + vec2(0., .02)) - p));
  vec4 mv = modelViewMatrix * vec4(p, 1.);
  vNormal = normalMatrix * n;
  vView = -mv.xyz;
  gl_Position = projectionMatrix * mv;
}`,l=`
uniform vec3 uAccent;
varying vec3 vNormal;
varying vec3 vView;

/* Studio photo imaginaire : boîtes à lumière blanches, fond noir, un projecteur couleur accent. */
vec3 studio(vec3 r) {
  float bend = r.y + .22 * sin(r.x * 3.2) + .12 * sin(r.z * 5.);
  float light = .06 + .3 * smoothstep(-.9, .9, bend);
  light += .85 * smoothstep(.26, .5, bend) * (1. - smoothstep(.74, .8, bend));
  light += .55 * smoothstep(-.18, -.1, bend) * (1. - smoothstep(.02, .06, bend));
  light += 1.1 * smoothstep(.72, .8, r.x - r.y * .3);
  float tint = smoothstep(.22, .75, -r.y * .8 - r.x * .45 + .12 * sin(r.x * 6.));
  return vec3(light) + uAccent * tint * 1.15;
}
void main() {
  vec3 v = normalize(vView);
  vec3 n = normalize(vNormal);
  if (dot(n, v) < 0.) n = -n;
  float edge = pow(1. - max(dot(n, v), 0.), 3.);
  vec3 c = studio(reflect(-v, n));
  c = mix(c, vec3(.9), edge * .35);
  gl_FragColor = vec4(pow(min(c, 1.2), vec3(.9)), 1.);
}`,e=a();function d({light:t}){let c=s.useRef(null),i=s.useRef(null),a=s.useMemo(()=>({uTime:{value:2},uAccent:{value:o(`--accent`)}}),[]),d=s.useRef({x:0,y:0});return s.useEffect(()=>{let n=n=>{d.current={x:n.clientX/innerWidth-.5,y:n.clientY/innerHeight-.5}};return addEventListener(`pointermove`,n,{passive:!0}),()=>removeEventListener(`pointermove`,n)},[]),n((n,t)=>{let a=Math.min(t,.05);if(!c.current||!i.current?.uniforms.uTime)return;i.current.uniforms.uTime.value+=a;let o=i.current.uniforms.uTime.value;c.current.rotation.z=o*.16,c.current.rotation.x=u.damp(c.current.rotation.x,-.25+d.current.y*1.1,4,a),c.current.rotation.y=u.damp(c.current.rotation.y,.3+Math.sin(o*.4)*.18+d.current.x*1.3,4,a)}),e.jsxs(`mesh`,{ref:c,rotation:[-.25,.3,.2],children:[e.jsx(`torusGeometry`,{args:[1,.42,t?40:72,t?90:160]}),e.jsx(`shaderMaterial`,{ref:i,uniforms:a,vertexShader:r,fragmentShader:l})]})}function f({active:n,light:u,still:c}){return e.jsx(t,{frameloop:n&&!c?`always`:`demand`,dpr:[1,u?1.25:1.75],camera:{position:[0,0,7.1],fov:30},flat:!0,gl:{antialias:!0,alpha:!0},children:e.jsx(d,{light:u})})}export{f as default};