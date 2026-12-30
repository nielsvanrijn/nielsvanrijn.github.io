import{$ as ne,A as e,G,I,K as i,L as a,N as o,P as s,Q as c,R as l,S as u,T as d,W as f,X as p,b as m,c as h,i as g,k as _,l as v,m as y,o as b,s as w,tt as S,u as C,x,z}from"./index-ZbnSUCXA.js";import{t as E}from"./clip-DtnD5-7m.js";import{t as D}from"./shades-CbhwqUt_.js";var O={needs:[`webgl2`],without:`lighter`,slow:`lighter`},k=Math.PI*2,A=.62,j={pulse:1.25,lift:2.5,focus:2.1},M=1.7,N=(e,t)=>e+Math.random()*(t-e),P=e=>e<0?0:e>1?1:e,F=(e,t,n)=>{let r=P((n-e)/(t-e));return r*r*(3-2*r)},$=(e,t,n)=>({r:e.r+(t.r-e.r)*n,g:e.g+(t.g-e.g)*n,b:e.b+(t.b-e.b)*n}),L=(e,t)=>`rgba(${e.r|0},${e.g|0},${e.b|0},${P(t).toFixed(3)})`,R=(e,t=M)=>F(0,.5,e)*(1-F(0,.6,e-t)),T=e=>e>=.86?0:P(e/A)**2*(3-2*P(e/A)),B=new Float32Array(1024);for(let e=0;e<1024;e++){let t=Math.sin(e*91.7+4.1)*24634.6345;B[e]=t-Math.floor(t)}function V(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=i*i*i*(i*(i*6-15)+10),s=a*a*a*(a*(a*6-15)+10),c=B[n+r*73&1023],l=B[n+1+r*73&1023],u=B[n+(r+1)*73&1023],d=B[n+1+(r+1)*73&1023];return(c+(l-c)*o+(u-c)*s+(c-l-u+d)*o*s)*2-1}function H(e,t,n){let{w:r,h:i,r:a}=e,o=Math.PI/2*a,s=r-2*a,c=i-2*a,l=e.perimeter/2,u=(t%e.perimeter+e.perimeter)%e.perimeter,d=u>=l?-1:1,f,p,m,h;if(d<0&&(u-=l),u<=s)f=-s/2+u,p=-i/2,m=0,h=-1;else if(u>s+o&&u<=s+o+c)f=r/2,p=-c/2+u-s-o,m=1,h=0;else{let e=u<=s+o,t=(e?-Math.PI/2:0)+(a?(u-s-(e?0:o+c))/a:0);m=Math.cos(t),h=Math.sin(t),f=s/2+m*a,p=(e?-c/2:c/2)+h*a}n.x=f*d,n.y=p*d,n.nx=m*d,n.ny=h*d}function U(e,t){let n=document.createElement(`span`);if(n.style.color=t,!n.style.color)return;n.style.display=`none`,e.appendChild(n);let r=getComputedStyle(n).color;n.remove();let i=document.createElement(`canvas`).getContext(`2d`,{willReadFrequently:!0});if(!i||!r)return;i.fillStyle=r,i.fillRect(0,0,1,1);let[a,o,s,c]=i.getImageData(0,0,1,1).data;return c?{r:a,g:o,b:s}:void 0}function ee(e,t){let n=U(e,`var(--ui-bg)`),r=getComputedStyle(e).getPropertyValue(`--ui-bg`)&&n?.2126*n.r+.7152*n.g+.0722*n.b<128:matchMedia(`(prefers-color-scheme: dark)`).matches,i=U(e,t)??{r:139,g:92,b:246},a=(e,t,n=0)=>{let[r,a,o]=D([i.r,i.g,i.b],e,t,n);return{r,g:a,b:o}};return r?{css:t,dark:r,base:i,deep:a(e=>e*.72,e=>e,-18),warm:a(e=>e*1.12,e=>e,24),core:$(i,{r:255,g:255,b:255},.84)}:{css:t,dark:r,base:a(e=>e*.94,e=>e),deep:a(e=>e*.8,e=>e,-14),warm:a(e=>e,e=>e,26),core:a(e=>e*.66,e=>e,-4)}}var te=class{el;pose={x:0,y:0,turn:0,scale:1};v={x:0,y:0,turn:0,scale:0};anim;constructor(e){this.el=e}kick(e,t,n,r){this.v.x+=e,this.v.y+=t,this.v.turn+=n,this.v.scale+=r}step(e,t){let{pose:n,v:r}=this,i=Math.ceil(e/.008),a=e/i,o=0;for(let e of[`x`,`y`,`turn`,`scale`]){for(let o=0;o<i;o++)r[e]+=((t[e]-n[e])*190-r[e]*15)*a,n[e]+=r[e]*a;let s=e===`scale`?200:1;o=Math.max(o,Math.abs(n[e]-+(e===`scale`))*s,Math.abs(r[e])*s*.1)}if(o<.04)return this.release();let s=`translate(${n.x.toFixed(3)}px, ${n.y.toFixed(3)}px) rotate(${n.turn.toFixed(4)}deg) scale(${n.scale.toFixed(5)})`;this.anim?this.anim.effect.setKeyframes([{transform:s},{transform:s}]):(this.anim=this.el.animate([{transform:s},{transform:s}],{duration:1,fill:`both`,composite:`add`}),this.anim.pause())}get moving(){return!!this.anim}release(){this.anim?.cancel(),this.anim=void 0,Object.assign(this.pose,{x:0,y:0,turn:0,scale:1}),Object.assign(this.v,{x:0,y:0,turn:0,scale:0})}};function W(e,t,n,r){let i=p(!1),a=[],s=new Map,l=E(),u=0,d=0,f=0,m=1,_,S,x,z=!0,D=!1,N;function $(){a.some(e=>e.bursts.length)||(D=v(O)===`lighter`)}function B(e){e?N??=C():(N?.(),N=void 0)}function V(e,t,n){let r=w(e.el,m);if(!n.moving||!e.shape.w){let t=r.width,n=r.height;if(t!==e.shape.w||n!==e.shape.h||Math.abs(f-e.read)>.25){let r=Math.min(parseFloat(getComputedStyle(e.el).borderTopLeftRadius)||0,t/2,n/2);e.shape={w:t,h:n,r,perimeter:2*(t+n-4*r)+k*r},e.read=f}}e.x=r.left+r.width/2-t.left-e.pose.x,e.y=r.top+r.height/2-t.top-e.pose.y}function H(e,t,n){let r=s.get(t);r||s.set(t,r=new te(t));let i=a.find(e=>e.el===t&&e.css===n);return i||(i={el:t,css:n,ink:ee(e.parentElement??t,n),shape:{w:0,h:0,r:0,perimeter:0},read:0,x:0,y:0,pose:r.pose,bursts:[],aura:0,auraGoal:0,lift:0,calm:0,held:!1,reduced:!1},a.push(i)),i.reduced=matchMedia(`(prefers-reduced-motion: reduce)`).matches,m=h(e),V(i,w(e,m),r),i}function U(e,t,n){let r={x:0,y:0,turn:0,scale:1},i=Math.min(1,60/e.shape.h+.35);e.lift=0;for(let a of e.bursts){if(a.preset===`lift`){let t=R(a.age,a.land);e.lift=Math.max(e.lift,t),r.y-=t*(7.5+Math.sin(a.age*4.2)*1.6)*Math.min(1.3,a.power),r.turn+=t*Math.sin(a.age*3.1+a.seed)*.9*i,r.scale+=t*.012}else if(a.preset===`focus`&&a.age<.86){let e=T(a.age),t=F(A*.6,.86,a.age)*.7;r.x+=Math.sin(a.age*118)*t,r.y+=Math.sin(a.age*97+1)*t*.6,r.scale-=e*.022*i}let o=a.preset===`focus`?.86:0;if(a.preset!==`lift`&&a.age>=o&&a.age-n<o){let n=Math.hypot(a.x,a.y)||1,r=Math.min(1,n/24);t.kick(-a.x/n*62*r*a.power,-a.y/n*62*r*a.power,a.x*-a.y/(e.shape.w*e.shape.h)*60*i,(a.preset===`focus`?.62:.4)*a.power*i)}}t.step(n,r)}function W(e,t,n){let{ink:r,shape:i}=t;e.globalCompositeOperation=r.dark?`lighter`:`source-over`;let a=r.dark?[[22,.05,r.base],[14,.08,r.base],[7,.16,r.base],[3,.4,r.base],[1.2,.8,r.core]]:[[18,.05,r.base],[10,.08,r.base],[5,.14,r.base],[1.6,.85,r.base]];for(let[r,o,s]of a)e.beginPath(),e.roundRect(t.x-i.w/2,t.y-i.h/2,i.w,i.h,i.r),e.lineWidth=r,e.strokeStyle=L(s,o*n),e.stroke()}function Y(t){u=0;let n=e.value,i=n?.getContext(`2d`);if(!n||!i)return q();if(!z)return function(){B(!1);for(let e=a.length-1;e>=0;e--){let t=a[e];t.bursts=t.bursts.filter(e=>e.land===1/0),t.aura=t.auraGoal,t.calm=t.held?.6:0,t.bursts.length||t.aura||t.held||a.splice(e,1)}a.length||q()}();$();let o=a.some(e=>e.bursts.length||s.get(e.el)?.moving);if(B(o),t-d<(o?D?13:0:D?30:10)){u=requestAnimationFrame(Y);return}let c=Math.min(.04,Math.max(.001,(t-d)/1e3));d=t,f+=c,m=h(n);let p=w(n,m),_=g(m,D?1.5:2),v=Math.round(p.width*_),y=Math.round(p.height*_);(n.width!==v||n.height!==y)&&(n.width=v,n.height=y);let b=!1;for(let e=a.length-1;e>=0;e--){let t=a[e],n=s.get(t.el);for(let e=t.bursts.length-1;e>=0;e--){let n=t.bursts[e];n.age+=c,n.age>(n.preset===`lift`?n.land-M:0)+j[n.preset]&&t.bursts.splice(e,1)}let r=!t.bursts.length&&a.some(e=>e!==t&&e.el===t.el&&e.bursts.length);!t.reduced&&!r&&U(t,n,c),V(t,p,n);let i=t.held?.6:0;t.calm=Math.max(i,t.calm-c/.7),t.aura+=(t.auraGoal-t.aura)*(1-Math.exp(-c*4)),Math.abs(t.auraGoal-t.aura)<.004&&(t.aura=t.auraGoal),!(t.reduced&&t.calm===i&&t.aura===t.auraGoal)&&(t.bursts.length||n.moving||t.aura||t.auraGoal||t.calm)?b=!0:!t.aura&&!t.held&&a.splice(e,1)}i.setTransform(1,0,0,1,0,0),i.globalAlpha=1,i.globalCompositeOperation=`source-over`,i.clearRect(0,0,v,y),i.setTransform(_,0,0,_,0,0);for(let e of a)e.reduced&&W(i,e,Math.max(F(0,1,e.calm),e.aura*.75));let S=a.filter(e=>!e.reduced);r.draw({ctx:i,dt:c,time:f,w:p.width,h:p.height,dpr:_,crisp:g(m)/_,light:D},S)&&(b=!0),l.apply(i),b?u=requestAnimationFrame(Y):a.length?B(!1):q()}function K(){i.value=!0,_||(_=new MutationObserver(()=>{let t=e.value?.parentElement;if(t){for(let e of a)e.ink=ee(t,e.css);K()}}),_.observe(document.documentElement,{attributes:!0,attributeFilter:[`class`,`style`,`data-theme`]}),S=new ResizeObserver(()=>i.value&&K()),e.value&&(S.observe(e.value),x=y(e.value,e=>{z=e,e&&K()}))),u||=(d=performance.now(),requestAnimationFrame(Y))}function q(){u&&cancelAnimationFrame(u),u=0,B(!1),_?.disconnect(),S?.disconnect(),x?.(),_=S=x=void 0,z=!0;for(let e of s.values())e.release();s.clear(),a.length=0,r.clear(),l.reset(),i.value=!1,e.value&&(e.value.width=e.value.height=0)}return o(q),{trigger:function(i,a={}){let o=e.value,s=a.target??t();if(!o||!s||typeof window>`u`)return;let l=c(n),u=Math.max(0,Math.min(2,a.intensity??l.intensity??1));if(!u)return;let d=H(o,s,a.color??l.color??`#8b5cf6`),f=a.preset===`lift`&&!!a.hold;if(d.reduced)d.calm=1,d.held||=f;else{let e=w(o,m),t=i&&b(i,m),n={preset:a.preset??`pulse`,x:t?Math.max(-d.shape.w/2,Math.min(d.shape.w/2,t.x-e.left-d.x)):0,y:t?Math.max(-d.shape.h/2,Math.min(d.shape.h/2,t.y-e.top-d.y)):0,power:.5+u/2,age:0,land:f?1/0:M,seed:Math.random()*100,mark:0};$(),n.preset!==`pulse`&&(d.bursts=d.bursts.filter(e=>e.preset!==n.preset)),d.bursts.length>=4&&d.bursts.splice(d.bursts.findIndex(e=>e.land!==1/0),1),d.bursts.push(n),r.begin?.(d,n)}K()},release:function(){let e=!1;for(let t of a){for(let n of t.bursts)n.land===1/0&&(n.land=n.age,e=!0);e||=t.held,t.held=!1}e&&K()},setAura:function(r,i={}){let o=e.value,s=i.target??t();if(typeof window<`u`){for(let e of a)e.auraGoal=0;o&&s&&r>0&&(H(o,s,i.color??c(n).color??`#8b5cf6`).auraGoal=P(r)),a.length&&K()}},stop:q,active:i}}var Y=112,K=[4,8,16,4],q=K.map(e=>e/1.5),t=`#version 300 es
precision highp float;
precision highp int;
#define REACH 76.
float ease(float a, float b, float x) { return smoothstep(a, b, x); }`,re=`${t}
layout(location = 0) in vec4 home;
layout(location = 1) in vec3 fixed_;
layout(location = 2) in vec4 body;
layout(location = 3) in vec4 rush;
uniform highp sampler2D dice;
uniform vec2 size;
uniform float dt, time, aura, lift, slack, flat_, fresh;
uniform vec4 press;
uniform vec3 blast;
uniform vec4 front[4];
uniform float force[4];
uniform int fronts;
out vec4 body_;
out vec4 rush_;
const float PI = 3.14159265;
float noise(vec2 p) {
  vec2 i = floor(p), f = p - i;
  vec2 u = f * f * f * (f * (f * 6. - 15.) + 10.);
  vec4 h = texelFetch(dice, ivec2((int(i.x) + int(i.y) * 73) & 1023, 0), 0);
  return (h.x + (h.y - h.x) * u.x + (h.z - h.x) * u.y + (h.x - h.y - h.z + h.w) * u.x * u.y) * 2. - 1.;
}
void main() {
  vec2 h = home.xy, n = home.zw;
  float off = fixed_.x, turn = fixed_.y, luck = fixed_.z;
  vec3 at = fresh > .5 ? vec3(h, 0.) : body.xyz;
  vec3 v = fresh > .5 ? vec3(0.) : rush.xyz;
  float heat = body.w;
  if (blast.z > 0.) {
    float w = turn + (luck - .5) * .16;
    float speed = (170. + 560. * off / REACH + 90. * luck) * blast.z;
    at.xy = blast.xy + (at.xy - blast.xy) * .6;
    v = vec3(cos(w) * speed * pow(size.x / size.y, .3), sin(w) * speed, (luck - .45) * speed * .7);
    heat = .27 + .6 * luck * luck * luck;
  }

  float light = 0.;
  vec3 to = vec3(h, 0.);
  if (aura > 0. && off > 0.) {
    float patch_ = noise(vec2(h.x * .014 + 7., h.y * .014 + time * .42)) * .5 + .5;
    float drift = noise(vec2(h.x * .011, h.y * .011 - time * .2)) * 3.4;
    float wave = off * .26 - time * 3.1 + drift;
    float top = clamp(.5 - h.y / (size.y + 60.), 0., 1.);
    float push = cos(wave) * 4.6 * pow(aura, .6) + patch_ * patch_ * (5. + 24. * top) * aura * (.4 + off / REACH) - off * (.6 - .26 * aura) * ease(0., .2, aura);
    to.x += n.x * push - n.y * noise(vec2(h.x * .02, time * .5 + off * .1)) * 5. * aura;
    to.y += n.y * push - patch_ * top * 7. * aura;
    float wide = off / (40. + 40. * aura);
    float crest = max(0., sin(wave));
    light = ease(0., .15, aura) * (.45 + .6 * aura) * exp(-wide * wide) * (.26 + .7 * crest * crest + .75 * pow(patch_, 2.4)) * (.35 + .95 * luck * luck);
  }

  if (lift > 0. && off > 0.) {
    float spin = time * 1.5;
    float lean = .3 + sin(time * .9) * .05, roll = -.16 + sin(time * .7) * .05;
    float w = turn + spin * (1.5 - off / REACH * .8) + lift * .8;
    float r = size.x / 2. + 7. + off * .86;
    vec2 p = vec2(cos(w), sin(w)) * r;
    float thin = (luck - .5) * 5. + sin(w * 3. - time * 4.) * 2.2;
    float ey = thin * cos(lean) + p.y * sin(lean);
    float l = ease(0., 1., lift);
    to.xy += (vec2(p.x * cos(roll) - ey * sin(roll), p.x * sin(roll) + ey * cos(roll)) - to.xy) * l;
    to.z = (p.y * cos(lean) - thin * sin(lean)) * l;
    float band = .5 + .5 * cos(off * .42 + 1.);
    float stream = .5 + .5 * cos(w * 2. + off * .08 - spin * .6);
    light = max(light * (1. - l), l * (.12 + .5 * band + .55 * stream * stream * stream) * (.4 + .9 * luck * luck) * (1. - .45 * off / REACH));
  }

  float stiff = 95., drag = 10.5;
  if (press.z > 0.) {
    float age = press.w;
    vec2 d = h - press.xy;
    float dist = length(d);
    float c = ease(0., 1., clamp(age / GATHER * 1.55 - dist / 260. - luck * .12, 0., 1.));
    float pack = (2. + 14. * sqrt(luck)) * (1. - .5 * ease(GATHER, RELEASE, age));
    float r = dist * pow(1. - c, 1.5) + pack * c;
    float w = atan(d.y, d.x) + c * c * 3.4 + ease(.4, 1., c) * age * (5. + 6. * (1. - luck));
    float lat = (fract(float(gl_VertexID) * .618) - .5) * PI * c;
    to = vec3(press.xy + vec2(cos(w) * cos(lat), sin(w) * (1. - .25 * c)) * r, sin(lat) * r);
    stiff = 95. + 420. * c;
    drag = 10.5 + 22. * c;
    light = max(light * (1. - c), ease(0., .1, age) * (.42 + .2 * sin(PI * min(1., c * 1.1))) * (.35 + .95 * luck));
  }
  else if (slack > 0.) {
    stiff *= 1. - .93 * slack;
    drag *= 1. - .62 * slack;
  }

  for (int i = 0; i < fronts; i++) {
    vec2 d = at.xy - front[i].xy;
    float far = length(d * vec2(flat_, 1.));
    if (far < front[i].z || far >= front[i].w) continue;
    float beat = .86 + .2 * cos(turn * 14. + off * .12);
    float kick = 235. * force[i] * beat * (.8 + luck * .4);
    v += vec3(d / max(length(d), .0001), (luck - .4) * .8) * kick;
    heat = max(heat, force[i] * beat * (.4 + .62 * luck * luck));
  }

  float parts = dt > .02 ? 2. : 1.;
  float s = dt / parts;
  for (float i = 0.; i < parts; i++) {
    v += ((to - at) * stiff - v * drag) * s;
    at += v * s;
  }
  body_ = vec4(at, heat * exp(-dt * 1.9));
  rush_ = vec4(v, light);
}`,ie=`${t}
layout(location = 0) in vec4 body;
layout(location = 1) in vec4 rush;
uniform vec2 size, centre;
uniform vec4 area;
uniform float radius, density, plump;
uniform vec4 tone[10];
uniform ivec2 tiers;
out vec2 along;
flat out vec2 grain;
flat out vec4 ink;
const float PI = 3.14159265;
void main() {
  gl_Position = vec4(2., 2., 2., 1.);
  float near = 420. / (420. - clamp(body.z, -300., 260.));
  vec2 p = body.xy * near;
  bool inside = abs(p.x) < size.x / 2. && abs(p.y) < size.y / 2.;
  if (inside && body.z < -2.) return;
  bool level = body.z == 0.;
  float b = (rush.w + body.w) * (.5 + .5 * clamp(.62 + body.z / 240., 0., 1.) + (level ? .19 : 0.));
  if (inside && level) b *= .6;
  vec2 q = abs(p) - size / 2. + radius;
  b *= 1. - ease(REACH - 20., REACH + 4., length(max(q, 0.)) + min(max(q.x, q.y), 0.) - radius);
  int tier = int(floor(pow(clamp(b, 0., 1.), .85) * 9. + .5));
  if (tier < tiers.x || tier > tiers.y) return;
  ink = tone[tier];

  vec2 back = -rush.xy * near * .017;
  back *= min(1., 8. / max(length(back), .0001));
  back.y -= .01;
  float len = length(back);
  vec2 dir = back / len;
  len *= density;
  float r = (.6 + .95 * float(tier) / 9.) * density / 2. * plump;
  // Light of a round dot spread over whole pixels, so that small ones don't come out too bright
  float a = max(0., .5 - r), c = .5 + r;
  float cap = r < .5 ? 2. * PI * (r * a * a + c * c * c / 6. - c * a * a / 2. + a * a * a / 3.) : PI * (r * r + 1. / 12.);
  grain = vec2(len, r);
  ink *= (2. * r * len + PI * r * r) / (2. * r * len + cap);
  vec2 corner = vec2(gl_VertexID & 1, gl_VertexID >> 1);
  along = mix(vec2(-r - 1.), vec2(len + r + 1., r + 1.), corner);
  vec2 px = (centre + p) * density + dir * along.x + vec2(-dir.y, dir.x) * along.y;
  px = (px - area.xy) / area.zw;
  gl_Position = vec4(px.x * 2. - 1., 1. - px.y * 2., 0., 1.);
}`,ae=`#version 300 es
precision highp float;
in vec2 along;
flat in vec2 grain;
flat in vec4 ink;
out vec4 color;
void main() {
  float d = length(vec2(along.x - clamp(along.x, 0., grain.x), along.y));
  color = ink * clamp(min(d + .5, grain.y) - max(d - .5, -grain.y), 0., 1.);
}`,oe=`#version 300 es
precision mediump float;
void main() {}`,J=`#version 300 es
void main() { gl_Position = vec4(vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4. - 1., 0., 1.); }`,n=`
uniform vec3 at;
uniform vec2 left;
uniform float high;
vec2 place() { return vec2(gl_FragCoord.x + left.x, high - gl_FragCoord.y + left.y) / at.z - at.xy; }`,se=`#version 300 es
precision highp float;
uniform vec2 size, turn;
uniform float radius, scale;
uniform float wide[3];
uniform vec4 tone[3];
uniform bool add;
out vec4 color;
${n}
void main() {
  vec2 p = place();
  p = vec2(p.x * turn.x + p.y * turn.y, p.y * turn.x - p.x * turn.y) / scale;
  vec2 q = abs(p) - size / 2. + radius;
  float d = radius > .5 ? length(max(q, 0.)) + min(max(q.x, q.y), 0.) - radius : max(q.x, q.y) - radius;
  float px = scale * at.z;
  color = vec4(0.);
  for (int i = 0; i < 3; i++) {
    float r = wide[i] * px / 2.;
    vec4 c = tone[i] * clamp(min(d * px + .5, r) - max(d * px - .5, -r), 0., 1.);
    color = c + color * (add ? 1. : 1. - c.a);
  }
}`,ce=`#version 300 es
precision highp float;
uniform float reach, power;
uniform vec3 core, warm, base;
out vec4 color;
${n}
void main() {
  float x = length(place()) / reach;
  vec4 c = x < .14 ? mix(vec4(core, .95), vec4(warm, .5), x / .14)
    : x < .42 ? mix(vec4(warm, .5), vec4(base, .18), (x - .14) / .28)
    : vec4(base, .18 * max(0., (1. - x) / .58));
  c.a *= power;
  color = vec4(c.rgb * c.a, c.a);
}`,le=`#version 300 es
precision highp float;
uniform sampler2D from;
uniform float times;
uniform bool first;
out vec4 color;
void main() {
  vec2 px = 1. / vec2(textureSize(from, 0));
  vec2 at = gl_FragCoord.xy * times;
  if (!first) { color = texture(from, at * px); return; }
  vec2 o = vec2(times / 4., -times / 4.);
  color = (texture(from, (at + o.xx) * px) + texture(from, (at + o.xy) * px) + texture(from, (at + o.yx) * px) + texture(from, (at + o.yy) * px)) / 4.;
}`,ue=`#version 300 es
precision highp float;
uniform sampler2D near, far;
uniform bool add;
out vec4 color;
vec4 weigh(float x) {
  vec4 d = vec4(1. + x, x, 1. - x, 2. - x);
  return vec4(
    dot(vec4(-7. / 18., 2., -10. / 3., 16. / 9.), vec4(d.x * d.x * d.x, d.x * d.x, d.x, 1.)),
    dot(vec4(7. / 6., -2., 0., 8. / 9.), vec4(d.y * d.y * d.y, d.y * d.y, d.y, 1.)),
    dot(vec4(7. / 6., -2., 0., 8. / 9.), vec4(d.z * d.z * d.z, d.z * d.z, d.z, 1.)),
    dot(vec4(-7. / 18., 2., -10. / 3., 16. / 9.), vec4(d.w * d.w * d.w, d.w * d.w, d.w, 1.)));
}
vec4 even(sampler2D from, vec2 at) {
  at -= .5;
  vec2 i = floor(at);
  vec4 wx = weigh(at.x - i.x), wy = weigh(at.y - i.y), sum = vec4(0.);
  ivec2 top = textureSize(from, 0) - 1;
  for (int y = 0; y < 4; y++) for (int x = 0; x < 4; x++) sum += wx[x] * wy[y] * texelFetch(from, clamp(ivec2(i) + ivec2(x - 1, y - 1), ivec2(0), top), 0);
  return clamp(sum, 0., 1.);
}
void main() {
  vec4 a = even(near, gl_FragCoord.xy / 2.), b = even(far, gl_FragCoord.xy / 4.);
  color = add ? a * .9 + b * .8 : a * .5 + b * .5 * (1. - a.a * .5);
}`,de=`#version 300 es
precision highp float;
uniform sampler2D scene, haze;
uniform bool add;
uniform float gain;
out vec4 color;
void main() {
  color = texelFetch(scene, ivec2(gl_FragCoord.xy), 0);
  color += texture(haze, gl_FragCoord.xy / vec2(textureSize(scene, 0))) * gain * (add ? 1. : 1. - color.a);
}`,et=class{cv=document.createElement(`canvas`);ok=!1;users=0;gl;move;show;rest;dice=null;constructor(e,t){let n=this.gl=this.cv.getContext(`webgl2`,{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1});if(!n||(this.move=this.build(re.replaceAll(`GATHER`,e.toFixed(3)).replaceAll(`RELEASE`,t.toFixed(3)),oe,[`body_`,`rush_`]),this.show=this.build(ie,ae),this.rest={hem:this.build(J,se),glare:this.build(J,ce),less:this.build(J,le),haze:this.build(J,ue),done:this.build(J,de)},!this.move||!this.show||!Object.values(this.rest).every(Boolean)))return;let r=new Float32Array(4096);for(let e=0;e<1024;e++)r.set([0,1,73,74].map(t=>B[e+t&1023]),e*4);this.dice=n.createTexture(),n.bindTexture(n.TEXTURE_2D,this.dice),n.texImage2D(n.TEXTURE_2D,0,n.RGBA32F,1024,1,0,n.RGBA,n.FLOAT,r),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST),this.ok=!0}get lost(){return!!this.gl?.isContextLost()}build(e,t,n){let r=this.gl,i=r.createProgram();for(let[n,a]of[[r.VERTEX_SHADER,e],[r.FRAGMENT_SHADER,t]]){let e=r.createShader(n);r.shaderSource(e,a),r.compileShader(e),r.attachShader(i,e)}if(n&&r.transformFeedbackVaryings(i,n,r.INTERLEAVED_ATTRIBS),r.linkProgram(i),!r.getProgramParameter(i,r.LINK_STATUS))return;let a={},o=r.getProgramParameter(i,r.ACTIVE_UNIFORMS);for(let e=0;e<o;e++){let{name:t}=r.getActiveUniform(i,e);a[t.replace(`[0]`,``)]=r.getUniformLocation(i,t)}return{id:i,at:a}}cloud(e,t){let n=this.gl,r=e.length/7,i=n.createBuffer();n.bindBuffer(n.ARRAY_BUFFER,i),n.bufferData(n.ARRAY_BUFFER,e,n.STATIC_DRAW);let a=[0,1].map(()=>{let e=n.createBuffer();return n.bindBuffer(n.ARRAY_BUFFER,e),n.bufferData(n.ARRAY_BUFFER,r*32,n.DYNAMIC_COPY),e}),o=(e,t,r,i)=>{n.bindBuffer(n.ARRAY_BUFFER,e);let a=0;for(let[e,o]of t)n.enableVertexAttribArray(e),n.vertexAttribPointer(e,o,n.FLOAT,!1,r,a),n.vertexAttribDivisor(e,i),a+=o*4},s=a.map((e,t)=>{let r=n.createVertexArray();n.bindVertexArray(r),o(i,[[0,4],[1,3]],28,0),o(e,[[2,4],[3,4]],32,0);let s=n.createVertexArray();n.bindVertexArray(s),o(e,[[0,4],[1,4]],32,1),n.bindVertexArray(null);let c=n.createTransformFeedback();return n.bindTransformFeedback(n.TRANSFORM_FEEDBACK,c),n.bindBufferBase(n.TRANSFORM_FEEDBACK_BUFFER,0,a[1-t]),n.bindTransformFeedback(n.TRANSFORM_FEEDBACK,null),{buffer:e,step:r,show:s,feed:c}});return n.bindBuffer(n.ARRAY_BUFFER,null),t&&(n.bindBuffer(n.COPY_READ_BUFFER,t.turns[t.now].buffer),n.bindBuffer(n.COPY_WRITE_BUFFER,a[0]),n.copyBufferSubData(n.COPY_READ_BUFFER,n.COPY_WRITE_BUFFER,0,0,Math.min(t.n,r)*32),n.bindBuffer(n.COPY_READ_BUFFER,null),n.bindBuffer(n.COPY_WRITE_BUFFER,null),this.free(t)),{n:r,home:i,turns:s,now:0,fresh:!0,plates:[]}}free(e){let t=this.gl;t.deleteBuffer(e.home);for(let n of e.turns)t.deleteBuffer(n.buffer),t.deleteVertexArray(n.step),t.deleteVertexArray(n.show),t.deleteTransformFeedback(n.feed);this.scrap(e)}scrap(e){for(let t of e.plates)this.gl.deleteTexture(t.texture),this.gl.deleteFramebuffer(t.into);e.plates=[]}platesOf(e,t,n,r){if(e.plates[0]?.w===t&&e.plates[0].h===n&&e.plates[1].w===Math.round(t/r[0]))return e.plates;let i=this.gl;return this.scrap(e),e.plates=[1,...r].map(e=>{let r={w:Math.round(t/e),h:Math.round(n/e),texture:i.createTexture(),into:i.createFramebuffer()};return i.bindTexture(i.TEXTURE_2D,r.texture),i.texStorage2D(i.TEXTURE_2D,1,i.RGBA8,r.w,r.h),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),i.bindFramebuffer(i.FRAMEBUFFER,r.into),i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,r.texture,0),r}),e.plates}step(e,t,n){let r=this.gl,{id:i,at:a}=this.move,o=e.turns[e.now];r.useProgram(i),r.bindTexture(r.TEXTURE_2D,this.dice),r.uniform2f(a.size,t.w,t.h);for(let e of[`dt`,`time`,`aura`,`lift`,`slack`])r.uniform1f(a[e],n[e]);r.uniform1f(a.flat_,n.flat),r.uniform1f(a.fresh,+!!e.fresh),r.uniform4f(a.press,n.fx,n.fy,n.gather,n.age),r.uniform3f(a.blast,n.blast?.x??0,n.blast?.y??0,n.blast?.power??0),r.uniform1i(a.fronts,n.fronts.length),n.fronts.length&&(r.uniform4fv(a.front,n.fronts.flatMap(e=>e.slice(0,4))),r.uniform1fv(a.force,n.fronts.map(e=>e[4]))),r.bindVertexArray(o.step),r.enable(r.RASTERIZER_DISCARD),r.bindTransformFeedback(r.TRANSFORM_FEEDBACK,o.feed),r.beginTransformFeedback(r.POINTS),r.drawArrays(r.POINTS,0,e.n),r.endTransformFeedback(),r.bindTransformFeedback(r.TRANSFORM_FEEDBACK,null),r.disable(r.RASTERIZER_DISCARD),r.bindVertexArray(null),e.now=1-e.now,e.fresh=!1}paint(e,t,{shape:n,pose:r,ink:i,...a},o,s){let c=this.gl,{width:l,height:u}=e.canvas,d=a.x+r.x,f=a.y+r.y,p=s.fine?32:16,m=(e,t,n)=>{let r=Math.max(0,Math.floor((e-t/2-Y)*o/p));return[r*p,Math.min(Math.ceil((t+224)*o/p)+1,Math.ceil(n/p)-r)*p]},[h,g]=m(d,n.w,l),[_,v]=m(f,n.h,u);if(g<1||v<1)return;this.cv.width<g&&(this.cv.width=g),this.cv.height<v&&(this.cv.height=v);let[y,b,w,S,C]=this.platesOf(t,g,v,s.fine?q:K),{hem:x,glare:z,less:E,haze:D,done:O}=this.rest,k=({id:e,at:t},n)=>(c.useProgram(e),c.bindFramebuffer(c.FRAMEBUFFER,n?.into??null),c.viewport(0,0,n?.w??g,n?.h??v),c.uniform1i(t.add??null,+!!s.dark),c.uniform2f(t.left??null,h,_),c.uniform1f(t.high??null,v),t),A=(e,t)=>c.uniform3f(e??null,t.r/255,t.g/255,t.b/255),j=()=>c.drawArrays(c.TRIANGLES,0,3),M=k(this.show,y);if(c.clearColor(0,0,0,0),c.clear(c.COLOR_BUFFER_BIT),c.enable(c.BLEND),c.blendFunc(c.ONE,s.dark?c.ONE:c.ONE_MINUS_SRC_ALPHA),s.hem){let e=k(x,y),t=r.turn*Math.PI/180;c.uniform3f(e.at,d,f,o),c.uniform2f(e.size,n.w,n.h),c.uniform2f(e.turn,Math.cos(t),Math.sin(t)),c.uniform1f(e.radius,n.r),c.uniform1f(e.scale,r.scale),c.uniform1fv(e.wide,s.hem.wide),c.uniform4fv(e.tone,s.hem.tones),j(),c.useProgram(this.show.id)}c.uniform2f(M.size,n.w,n.h),c.uniform2f(M.centre,d,f),c.uniform4f(M.area,h,_,g,v),c.uniform1f(M.radius,n.r),c.uniform1f(M.density,o),c.uniform1f(M.plump,s.plump),c.uniform4fv(M.tone,s.tones),c.bindVertexArray(t.turns[t.now].show);let N=s.dark?9:3;for(let e=1;e<=9;e+=N)c.uniform2i(M.tiers,e,e+N-1),c.drawArraysInstanced(c.TRIANGLE_STRIP,0,4,t.n);if(c.bindVertexArray(null),s.glare){let e=k(z,y);c.uniform3f(e.at,d+s.glare.x,f+s.glare.y,o),c.uniform1f(e.reach,s.glare.r),c.uniform1f(e.power,s.glare.power),A(e.core,i.core),A(e.warm,i.warm),A(e.base,i.base),j()}c.disable(c.BLEND);let P=[[y,b],[b,w],[w,S]];for(let[e,t]of s.light?P.slice(0,2):P){let n=k(E,t);c.uniform1f(n.times,e.w/t.w),c.uniform1i(n.first,+(e===y)),c.bindTexture(c.TEXTURE_2D,e.texture),j()}let F=(e,t)=>{c.bindTexture(c.TEXTURE_2D,e.texture),c.activeTexture(c.TEXTURE1),c.bindTexture(c.TEXTURE_2D,t.texture),j(),c.bindTexture(c.TEXTURE_2D,null),c.activeTexture(c.TEXTURE0)};s.light||(c.uniform1i(k(D,C).far,1),F(w,S));let $=k(O,null);c.uniform1i($.haze,1),c.uniform1f($.gain,s.light?s.dark?1.7:.9:1),F(y,s.light?w:C),e.save(),e.setTransform(1,0,0,1,0,0),e.drawImage(this.cv,0,this.cv.height-v,g,v,h,_,g,v),e.restore()}leave(){this.users--,this.users||(this.cv.width=this.cv.height=1)}},tt=Math.SQRT2,X,nt=(e,t)=>`${e.w.toFixed(1)}|${e.h.toFixed(1)}|${e.r}|${t}`,rt=`
attribute vec2 at;
void main() { gl_Position = vec4(at, 0., 1.); }`,it=`
precision highp float;
uniform vec2 uSize;
uniform float uDpr, uTime, uDark, uRadius, uAura, uLift;
uniform vec2 uCentre, uHalf, uFloat;
uniform vec2 uTurn;
uniform vec4 uWave[4];
uniform vec4 uWaveMore[4];
uniform vec4 uFocus;
uniform vec4 uBlast;
uniform vec3 uDeep, uBase, uWarm, uCore;

float hash(vec3 p) {
  p = fract(p * vec3(.1031, .1030, .0973));
  p += dot(p, p.yxz + 33.33);
  return fract((p.x + p.y) * p.z);
}
float noise(vec3 p) {
  vec3 i = floor(p), f = fract(p);
  f = f * f * f * (f * (f * 6. - 15.) + 10.);
  return mix(
    mix(mix(hash(i), hash(i + vec3(1, 0, 0)), f.x), mix(hash(i + vec3(0, 1, 0)), hash(i + vec3(1, 1, 0)), f.x), f.y),
    mix(mix(hash(i + vec3(0, 0, 1)), hash(i + vec3(1, 0, 1)), f.x), mix(hash(i + vec3(0, 1, 1)), hash(i + vec3(1, 1, 1)), f.x), f.y),
    f.z) * 2. - 1.;
}
float fbm(vec3 p) {
  return noise(p) * .55 + noise(p * 2.03 + 7.1) * .28 + noise(p * 4.1 + 3.7) * .14;
}
float box(vec2 p) {
  vec2 q = abs(p) - uHalf + uRadius;
  return length(max(q, 0.)) + min(max(q.x, q.y), 0.) - uRadius;
}
float line(float d, float w) { return w * w / (d * d + w * w) * exp(-abs(d) / 16.); }

// Height of the pressure wave, x in wave widths from the front
float crest(float x) {
  return exp(-x * x * .5) + .42 * exp(-(x + 3.4) * (x + 3.4) * .42) + .2 * exp(-(x + 6.6) * (x + 6.6) * .36);
}
// Light piles up where a lens folds it: brightness is the inverse of how far the rays spread
float caustic(float x, float k) {
  float e = .06;
  float bend = (crest(x + e) - 2. * crest(x) + crest(x - e)) / (e * e);
  return min(1. / (abs(1. + k * bend) + .11) - .9, 7.);
}

void main() {
  vec2 px = vec2(gl_FragCoord.x, gl_FragCoord.y) / uDpr;
  px.y = uSize.y - px.y;
  vec2 world = px - uCentre;
  vec2 p = world - uFloat;
  p = vec2(p.x * uTurn.x + p.y * uTurn.y, p.y * uTurn.x - p.x * uTurn.y);
  float solid = box(p);
  vec4 light = vec4(0.);
  vec2 bent = p;
  float stir = 0.;

  // A focus is a point mass: everything behind it is drawn round it
  float hold = uFocus.z;
  vec2 fp = p - uFocus.xy;
  float fr = length(fp) + .001;
  if (hold > 0.) {
    float ein = 20. * hold * uFocus.w;
    bent -= fp * min(ein * ein / (fr * fr + 30.), 3.) * smoothstep(120., 20., fr);
  }

  for (int i = 0; i < 4; i++) {
    vec4 w = uWave[i];
    if (w.w <= 0.) continue;
    vec4 m = uWaveMore[i];
    vec2 o = p - w.xy;
    // An oval front reaches every side of a wide element at about the same time
    float reach = length(o * vec2(m.w, 1.)) + .001;
    vec2 dir = o / (length(o) + .001);
    // The front runs ahead in places, so the ring breathes instead of being compass drawn
    float uneven = noise(vec3(dir * 1.7, m.z + w.z * .9));
    float x = (reach * (1. + uneven * .022) - m.x) / m.y;
    float h = crest(x) * w.w;
    bent -= dir * h * 9.;
    stir += h;
    float k = (.62 + .38 * uneven) * (.55 + .75 * w.w);
    float rim = smoothstep(-13., -1., x) * w.w * mix(1.9, 1.15, uDark);
    float inside = mix(.36, 1., smoothstep(-2., 2., solid));
    light.x += max(0., caustic(x + .34, k * .92)) * rim * .17 * inside;
    light.y += max(0., caustic(x, k)) * rim * .2 * inside;
    light.z += max(0., caustic(x - .34, k * 1.08)) * rim * .17 * inside;
    light.w += pow(max(0., caustic(x, k)) * .22, 2.4) * rim * .8 * inside;
    // The thin air the wave leaves behind still glows
    light.y += exp(-abs(x + 3.) * .42) * w.w * .1 * inside;

    // Afterimages of the element, shed one by one and dragged along by the wave
    float t = w.z;
    for (int j = 0; j < 3; j++) {
      float n = float(j);
      float born = .05 + n * .08;
      float life = clamp((t - born) / .75, 0., 1.);
      float show = smoothstep(0., .12, life) * (1. - life) * (1. - life) * w.w * (1. - n * .2);
      float grow = (1. - (1. - life) * (1. - life)) * (13. + n * 13.);
      vec2 q = p + dir * h * -7.;
      float d = box(q) - grow;
      light.x += line(d + 1.4, 1.3) * show * .42;
      light.y += line(d, 1.1) * show * .5;
      light.z += line(d - 1.4, 1.3) * show * .42;
    }
  }

  float d = box(bent);
  float power = max(uAura, uLift * .85);
  // Beyond this distance nothing of the aura is left
  if (power > .002 && abs(d) < 80.) {
    vec2 up = vec2(0., uTime * 26.);
    vec3 q = vec3((bent + up) * .017, uTime * .16);
    vec2 warp = vec2(fbm(q), fbm(q + 19.7));
    float body = fbm(vec3((bent + up * 1.25) * vec2(.024, .015) + warp * 1.25, uTime * .2));
    float ridge = 1. - abs(fbm(vec3((bent + up * 1.7) * vec2(.036, .014) + warp * 1.9 + 5., uTime * .24)) * 1.9);
    float top = clamp(.5 - bent.y / (uHalf.y * 2. + 30.), 0., 1.);
    float tall = mix(5., 21., power) * (.72 + top * .75) * (1. + warp.x * .8);
    float air = smoothstep(-1.5, 1.5, d) * exp(-max(d, 0.) / tall) * smoothstep(mix(40., 70., top), 14., d);
    float veil = smoothstep(-.35, .7, body + .12);
    float wisp = pow(clamp(ridge, 0., 1.), mix(6., 2.6, smoothstep(0., 34., d))) * smoothstep(-.55, .35, body);
    float close = exp(-max(d, 0.) / 5.);
    float fire = air * (.35 + .65 * power);
    light.x += fire * veil * .8;
    light.y += fire * (veil * .42 + wisp * .75);
    light.z += fire * wisp * (.5 + warp.y) * .75;
    light.w += fire * wisp * wisp * (.24 + close * .5) * (.4 + .6 * power);
    // Light clings to the outline and seeps a little way in
    float seep = line(d, 1.1) * (.55 + .45 * body) + exp(-abs(d) / 5.) * .22;
    light.y += seep * (.3 + .7 * power);
    light.w += line(d, .8) * power * (.18 + .4 * wisp);
  }
  else light.y += line(d, 1.1) * min(1., stir + hold) * .7;
  light.w += line(d, 1.) * min(1., stir * stir) * .35;

  // Floating: rings of pressed space under the element hold it up
  if (uLift > 0.) {
    vec2 g = vec2(world.x / (uHalf.x * .82 + 10.), (world.y - uHalf.y - 15.) / 13.);
    float r = length(g);
    float under = smoothstep(-2., 5., solid) * uLift;
    float press = pow(.5 + .5 * sin(r * 8. + uTime * 6.), 2.) * exp(-r * r * 2.6);
    light.y += (press * .3 + exp(-r * r * 2.) * .42) * under;
    light.z += press * under * .12 + exp(-r * r * 9.) * under * .22;
  }

  if (hold > 0.) {
    float g = hold;
    // Angle as a direction keeps the streaks seamless; the twist tightens towards the middle
    float lr = log(fr + 3.);
    float a = atan(fp.y, fp.x) + lr * 1.5 - uTime * 3.;
    float flow = uTime * 3.4;
    float s1 = noise(vec3(cos(a) * 3.1, sin(a) * 3.1, lr * 1.6 + flow));
    float s2 = noise(vec3(cos(a) * 7.3, sin(a) * 7.3, lr * 1.2 + flow * 1.3 + 9.));
    float streak = pow(clamp(1. - abs(s1 * .75 + s2 * .5) * 2.1, 0., 1.), 3.);
    float wide = mix(74., 13., g * g);
    float cloud = exp(-pow(fr / wide, 2.)) * smoothstep(92., 48., fr) * smoothstep(0., .25, g);
    light.x += cloud * (.3 + .5 * streak) * .8;
    light.y += cloud * streak * .95;
    light.z += cloud * streak * smoothstep(0., 40., fr) * .6;
    light.w += cloud * pow(streak, 2.5) * g * .7;
    float ein = 20. * g * uFocus.w;
    light.y += line(fr - ein, 2.4) * g * .75;
    light.w += line(fr - ein, .8) * g * g * (.65 + .35 * sin(atan(fp.y, fp.x) * 2. + uTime * 9.));
    light.w += g * g * 7. / (fr * fr + 5.);
    light.z += g * g * 24. / (fr * fr + 34.);
  }

  // The release throws the gathered light out in rays
  if (uBlast.w > 0.) {
    vec2 b = p - uBlast.xy;
    float r = length(b) + .001;
    vec2 u = b / r;
    float rays = noise(vec3(u * 9., uBlast.w * .7 + 3.)) * .5 + noise(vec3(u * 21., 5.)) * .55;
    rays = pow(clamp(.56 + rays * .7, 0., 1.), 2.6);
    float head = uBlast.z * (.7 + rays * .5);
    float body = smoothstep(head, head * .35, r) * smoothstep(head * .02 - 20., head * .55, r);
    float fade = uBlast.w * uBlast.w;
    light.y += rays * body * fade * .95;
    light.z += rays * rays * body * fade * .6;
    light.w += rays * rays * body * fade * .75 + pow(uBlast.w, 6.) * exp(-r / 15.) * mix(.5, 3.2, uDark);
    light.x += exp(-r / 26.) * fade * mix(.3, .7, uDark);
    light.y += exp(-r * r / 900.) * fade * uBlast.w * mix(.3, .8, uDark);
  }

  // Nothing may reach the border of the canvas
  vec2 rim = min(px, uSize - px);
  light *= smoothstep(0., 22., min(rim.x, rim.y));

  float grain = (hash(vec3(gl_FragCoord.xy, 3.)) - .5) / 255.;
  if (uDark > .5) {
    vec3 c = uDeep * light.x + uBase * light.y + uWarm * light.z + uCore * light.w;
    c = 1. - exp(-c * 1.35);
    c = max(c + grain * step(.004, c), 0.);
    gl_FragColor = vec4(c, max(c.r, max(c.g, c.b)));
  }
  else {
    float sum = dot(light, vec4(1.)) + .0001;
    vec3 c = (uDeep * light.x + uBase * light.y + uWarm * light.z + uCore * light.w * 1.6) / (sum + light.w * .6);
    float a = 1. - exp(-(light.x * .75 + light.y + light.z * .9 + light.w * 1.5) * 1.05);
    a = clamp(a + grain * step(.004, a), 0., .96);
    gl_FragColor = vec4(c * a, a);
  }
}`,at=[`uSize`,`uDpr`,`uTime`,`uDark`,`uRadius`,`uAura`,`uLift`,`uCentre`,`uHalf`,`uFloat`,`uTurn`,`uWave`,`uWaveMore`,`uFocus`,`uBlast`,`uDeep`,`uBase`,`uWarm`,`uCore`],ot=class{cv=document.createElement(`canvas`);gl;at={};users=0;constructor(){this.gl=this.cv.getContext(`webgl`,{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1}),this.gl&&!this.build(this.gl)&&!this.lost&&(this.gl=null)}get lost(){return!!this.gl?.isContextLost()}build(e){let t=e.createProgram();if(!t)return!1;for(let[n,r]of[[e.VERTEX_SHADER,rt],[e.FRAGMENT_SHADER,it]]){let i=e.createShader(n);if(!i)return!1;e.shaderSource(i,r),e.compileShader(i),e.attachShader(t,i)}if(e.linkProgram(t),!e.getProgramParameter(t,e.LINK_STATUS))return!1;e.useProgram(t),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);let n=e.getAttribLocation(t,`at`);e.enableVertexAttribArray(n),e.vertexAttribPointer(n,2,e.FLOAT,!1,0,0);for(let n of at)this.at[n]=e.getUniformLocation(t,n);return!0}fit(e,t){this.cv.width<e&&(this.cv.width=e),this.cv.height<t&&(this.cv.height=t)}leave(){this.users--,this.users||(this.cv.width=this.cv.height=1)}},Z,st=[`data-engine`],ct={lens:function(e,t,n={}){return W(e,t,n,function(){let e=new Float32Array(16),t=new Float32Array(16),n=new Float32Array(4),r=new Float32Array(4),i,a=[];function o(i){e.fill(0),t.fill(0),n.fill(0),r.fill(0);let{shape:a}=i,o=0;for(let s of i.bursts){let i=s.preset===`focus`?s.age-.86:s.preset===`pulse`?s.age:-1;if(s.preset===`focus`){let e=T(s.age);e>0&&n.set([s.x,s.y,e,(.8+s.power*.2)*(1-.38*F(A,.86,s.age)+.05*Math.sin(s.age*60))])}if(i<0||o>3)continue;let c=s.preset===`focus`?1.2:1,l=P(i/(j.pulse-.1)),u=((a.h/2+74)/(a.w/2+74))**.85,d=a.h/2+74,f=(1-l)**2.3;if(e.set([s.x*f,s.y*f,i,Math.min(1.35,s.power*c)*F(0,.05,l)*(1-l)**1.05],o*4),t.set([d*(1-(1-l)**2.3),4.6+l*6.5,s.seed,u],o*4),o++,s.preset===`focus`){let e=P(1-i/.62);r.set([s.x,s.y,d*1.05*(1-(1-P(i/.5))**2.6),e])}}}function s(i,a,o,s){let{at:c}=o,{ink:l,shape:u,pose:d}=a,f=Math.min(i.dpr,i.light?1.25:2,Math.sqrt(11e5/(i.w*i.h))),p=Math.ceil(i.w*f),m=Math.ceil(i.h*f);o.fit(p,m),s.viewport(0,0,p,m);let h=d.turn*Math.PI/180;s.uniform2f(c.uSize,i.w,i.h),s.uniform1f(c.uDpr,f),s.uniform1f(c.uTime,i.time%600),s.uniform1f(c.uDark,+!!l.dark),s.uniform1f(c.uRadius,u.r),s.uniform1f(c.uAura,a.aura),s.uniform1f(c.uLift,a.lift),s.uniform2f(c.uCentre,a.x,a.y),s.uniform2f(c.uHalf,u.w/2*d.scale,u.h/2*d.scale),s.uniform2f(c.uFloat,d.x,d.y),s.uniform2f(c.uTurn,Math.cos(h),Math.sin(h)),s.uniform4fv(c.uWave,e),s.uniform4fv(c.uWaveMore,t),s.uniform4fv(c.uFocus,n),s.uniform4fv(c.uBlast,r);let g=(e,t)=>s.uniform3f(e,t.r/255,t.g/255,t.b/255);g(c.uDeep,l.deep),g(c.uBase,l.base),g(c.uWarm,l.warm),g(c.uCore,l.core),s.drawArrays(s.TRIANGLES,0,3),i.ctx.globalCompositeOperation=l.dark?`lighter`:`source-over`,i.ctx.drawImage(o.cv,0,o.cv.height-m,p,m,0,0,p/f,m/f)}function c(e,t){let{ctx:n}=e,{ink:r,shape:i,lift:o}=t;a.length||(a=Array.from({length:16},(e,t)=>({tilt:N(-.16,.16),wide:N(14,40),tall:N(.16,.5),speed:N(1.7,3)*(1-t%3*.12),phase:N(0,k),size:N(.7,1.5)}))),n.save(),n.translate(t.x+t.pose.x,t.y+t.pose.y*.6),n.lineCap=`round`,n.globalCompositeOperation=r.dark?`lighter`:`source-over`;for(let t of a){let a=i.w/2+t.wide*(1.5-.5*o),s=(i.h/2+t.wide*.7)*t.tall,c=0,l=0;for(let u=7;u>=0;u--){let d=t.phase+(e.time-u*.022)*t.speed,f=Math.cos(d)*a,p=Math.sin(d)*s,m=f*Math.cos(t.tilt)-p*Math.sin(t.tilt),h=f*Math.sin(t.tilt)+p*Math.cos(t.tilt),g=Math.sin(d),_=g<0&&Math.abs(m)<i.w/2+1&&Math.abs(h)<i.h/2+1,v=.62+.38*g;if(u<7&&!_&&(n.beginPath(),n.moveTo(c,l),n.lineTo(m,h),n.lineWidth=t.size*v*(1-u/9)*1.5,n.strokeStyle=L(u?r.base:r.core,o*v*(1-u/7.5)*(u?.6:1)),n.stroke(),!u)){let e=t.size*v*5,i=n.createRadialGradient(m,h,0,m,h,e);i.addColorStop(0,L(r.core,o*v*(r.dark?1:.5))),i.addColorStop(.22,L(r.warm,o*v*(r.dark?.6:.2))),i.addColorStop(1,L(r.base,0)),n.fillStyle=i,n.beginPath(),n.arc(m,h,e,0,k),n.fill()}c=m,l=h}}n.restore()}function l(e,t){let{shape:n,ink:r}=t,i=t.aura*.8;for(let e of t.bursts)i=Math.max(i,e.preset===`lift`?t.lift:Math.sin(P(e.age/j[e.preset])*Math.PI));for(let[a,o]of[[14,.12],[6,.25],[1.5,.9]])e.ctx.beginPath(),e.ctx.roundRect(t.x+t.pose.x-n.w/2,t.y+t.pose.y-n.h/2,n.w,n.h,n.r),e.ctx.lineWidth=a,e.ctx.strokeStyle=L(r.base,o*i),e.ctx.stroke()}return{draw(e,t){if(!t.length)return!1;(!i||i.lost)&&(i?.leave(),i=((!Z||Z.lost)&&(Z=new ot),Z),i.users++);for(let n of t){let t=i.gl;t&&!i.lost?(o(n),s(e,n,i,t)):l(e,n),n.lift>0&&c(e,n)}return!1},clear(){i?.leave(),i=void 0,a=[]}}}())},dust:function(e,t,n={}){return W(e,t,n,function(){let e=new Map,t=new Float32Array(40),n,r=[],i=!0,a=1;function o(e,t,n){let{shape:r,aura:i,lift:a}=e,o=((r.h/2+76)/(r.w/2+76))**.85,s={dt:t,time:n,aura:i,lift:a,gather:0,fx:0,fy:0,age:0,slack:0,fronts:[],flat:o};for(let n of e.bursts){n.preset===`focus`&&n.age<.86&&Object.assign(s,{gather:T(n.age),fx:n.x,fy:n.y,age:n.age});let e=n.preset===`pulse`?n.age:n.preset===`focus`?n.age-.86:-1;if(!(e<0)){if(n.preset===`focus`)n.mark||(s.blast={x:n.x,y:n.y,power:n.power}),n.mark=1,s.slack=Math.max(s.slack,1-F(.05,.5,e));else{let i=r.h/2+76+Math.hypot(n.x*o,n.y)+10,a=e=>i*(1-(1-P(e/.72))**1.9);s.fronts.push([n.x,n.y,a(e-t),a(e),n.power*(1-.5*P(e/.72))])}}}return s}function s(e,t,{dt:n,time:r,aura:i,lift:a,gather:o,fx:s,fy:l,age:u,slack:d,blast:f,fronts:p,flat:m}){let{shape:h}=e;f&&function(e,t,n,r,i){for(let a=0;a<t.n;a++){let o=t.turn[a]+(t.luck[a]-.5)*.16,s=(170+560*(t.off[a]/76)+90*t.luck[a])*i,c=(e.shape.w/e.shape.h)**.3;t.x[a]=n+(t.x[a]-n)*.6,t.y[a]=r+(t.y[a]-r)*.6,t.vx[a]=Math.cos(o)*s*c,t.vy[a]=Math.sin(o)*s,t.vz[a]=(t.luck[a]-.45)*s*.7,t.heat[a]=.27+.6*t.luck[a]**3}}(e,t,f.x,f.y,f.power);let g=r*1.5,_=40+40*i,v=.4+.26*i,y=F(0,.2,i),b=F(0,.15,i)*(.45+.6*i),w=Math.exp(-n*1.9),S=.3+Math.sin(r*.9)*.05,C=Math.cos(S),x=Math.sin(S),z=-.16+Math.sin(r*.7)*.05,E=Math.cos(z),D=Math.sin(z);for(let f=0;f<t.n;f++){let S=t.hx[f],z=t.hy[f],O=t.off[f],k=t.luck[f],j=0,M=S,N=z,$=0;if(i>0&&O>0){let e=V(S*.014+7,z*.014+r*.42)*.5+.5,n=V(S*.011,z*.011-r*.2)*3.4,a=Math.sin(O*.26-r*3.1+n),o=P(.5-z/(h.h+60)),s=Math.cos(O*.26-r*3.1+n)*4.6*i**.6+e*e*(5+24*o)*i*(.4+O/76)-O*(1-v)*y;M+=t.nx[f]*s-t.ny[f]*V(S*.02,r*.5+O*.1)*5*i,N+=t.ny[f]*s-e*o*7*i,j=b*Math.exp(-((O/_)**2))*(.26+.7*Math.max(0,a)**2+.75*e**2.4)*(.35+.95*k*k)}if(a>0&&O>0){let e=t.turn[f]+g*(1.5-O/76*.8)+a*.8,n=h.w/2+7+O*.86,i=Math.cos(e)*n,o=Math.sin(e)*n,s=(k-.5)*5+Math.sin(e*3-r*4)*2.2,c=s*C+o*x,l=i*E-c*D,u=F(0,1,a);M+=(l-M)*u,N+=(i*D+c*E-N)*u,$=(o*C-s*x)*u;let d=.5+.5*Math.cos(O*.42+1),p=.5+.5*Math.cos(e*2+O*.08-g*.6);j=Math.max(j*(1-u),u*(.12+.5*d+.55*p**3)*(.4+.9*k*k)*(1-.45*O/76))}let L=95,R=10.5;if(o>0){let e=S-s,t=z-l,n=Math.hypot(e,t),r=F(0,1,P(u/A*1.55-n/260-k*.12)),i=(2+14*Math.sqrt(k))*(1-.5*F(A,.86,u)),a=n*(1-r)**1.5+i*r,o=Math.atan2(t,e)+r*r*3.4+F(.4,1,r)*u*(5+6*(1-k)),c=(f*.618%1-.5)*Math.PI*r;M=s+Math.cos(o)*a*Math.cos(c),N=l+Math.sin(o)*a*(1-.25*r),$=Math.sin(c)*a,L=95+420*r,R=10.5+22*r,j=Math.max(j*(1-r),F(0,.1,u)*(.42+.2*Math.sin(Math.PI*Math.min(1,r*1.1)))*(.35+.95*k))}else d>0&&(L*=1-.93*d,R*=1-.62*d);for(let[e,n,r,i,a]of p){let o=t.x[f]-e,s=t.y[f]-n,c=Math.hypot(o*m,s);if(c<r||c>=i)continue;let l=Math.hypot(o,s)||1,u=.86+.2*Math.cos(t.turn[f]*14+O*.12),d=235*a*u*(.8+k*.4);t.vx[f]=t.vx[f]+o/l*d,t.vy[f]=t.vy[f]+s/l*d,t.vz[f]=t.vz[f]+(k-.4)*d*.8,t.heat[f]=Math.max(t.heat[f],a*u*(.4+.62*k*k))}let T=n>.02?n/2:n;for(let e=n;e>1e-4;e-=T)t.vx[f]=t.vx[f]+((M-t.x[f])*L-t.vx[f]*R)*T,t.vy[f]=t.vy[f]+((N-t.y[f])*L-t.vy[f]*R)*T,t.vz[f]=t.vz[f]+(($-t.z[f])*L-t.vz[f]*R)*T,t.x[f]=t.x[f]+t.vx[f]*T,t.y[f]=t.y[f]+t.vy[f]*T,t.z[f]=t.z[f]+t.vz[f]*T;t.heat[f]=t.heat[f]*w,c(e,t,f,j)}}function c(e,t,n,r){let{shape:i,pose:a}=e,o=t.z[n],s=420/(420-Math.max(-300,Math.min(260,o))),c=t.x[n]*s,l=t.y[n]*s,u=Math.abs(c)<i.w/2&&Math.abs(l)<i.h/2;t.hidden[n]=u&&o<-2?1:0;let d=r+t.heat[n];d*=.5+.5*P(.62+o/240)+(o?0:.19),u&&!o&&(d*=.6),d*=1-F(56,80,function(e,t,n){let r=Math.abs(t)-e.w/2+e.r,i=Math.abs(n)-e.h/2+e.r;return Math.hypot(Math.max(r,0),Math.max(i,0))+Math.min(Math.max(r,i),0)-e.r}(i,c,l)),t.tier[n]=Math.min(9,Math.round(P(d)**.85*9));let f=s*.017;t.sx[n]=e.x+a.x+c,t.sy[n]=e.y+a.y+l;let p=t.vx[n]*f,m=t.vy[n]*f,h=Math.hypot(p,m),g=h>8?8/h:1;t.tx[n]=t.sx[n]-p*g,t.ty[n]=t.sy[n]-m*g-.01}let l=(e,t)=>{let{deep:n,base:r,warm:a,core:o}=e.ink;return i?t<.4?$(n,r,t/.4):t<.75?$(r,a,(t-.4)/.35):$(a,o,(t-.75)/.25):t<.5?$(a,r,t*2):$(r,o,t*2-1)};function u(e,t,n){e.lineCap=`round`;for(let r=1;r<=9;r++){let i=r/9,o=!1;e.beginPath();for(let t=0;t<n.n;t++)n.tier[t]!==r||n.hidden[t]||(e.moveTo(n.tx[t],n.ty[t]),e.lineTo(n.sx[t],n.sy[t]),o=!0);o&&(e.lineWidth=(.6+.95*i)*a,e.strokeStyle=L(l(t,i),.12+.88*i),e.stroke())}}function d(e){let{ink:t}=e,n=Math.max(e.aura*.75,e.lift*.8);for(let t of e.bursts){let e=t.preset===`pulse`?t.age:t.preset===`focus`?t.age-.86:-1;e>0&&(n=Math.max(n,F(0,.12,e)*(1-P(e/j.pulse))**2*t.power))}return n<.02?[]:i?[[14,.05*n,t.base],[6,.1*n,t.base],[1.1,.62*n,t.warm]]:[[10,.05*n,t.base],[1.1,.6*n,t.base]]}function f(e,t){let{shape:n,pose:r}=t;e.save(),e.translate(t.x+r.x,t.y+r.y),e.rotate(r.turn*Math.PI/180),e.scale(r.scale,r.scale);for(let[r,i,a]of d(t))e.lineWidth=r,e.strokeStyle=L(a,i),e.beginPath(),e.roundRect(-n.w/2,-n.h/2,n.w,n.h,n.r),e.stroke();e.restore()}function p(e){let t=e.bursts.find(e=>e.preset===`focus`);if(!t)return;let n=t.age-.86,r=n<0?T(t.age)**3:(1-P(n/.26))**2;if(!(r<.01))return{x:t.x,y:t.y,r:n<0?34-12*F(A,.86,t.age):40+160*n,power:r*(i?1:.42)}}function m(e,t){let n=p(t);if(!n)return;let{r,power:i}=n,a=t.x+t.pose.x+n.x,o=t.y+t.pose.y+n.y,s=e.createRadialGradient(a,o,0,a,o,r);s.addColorStop(0,L(t.ink.core,i*.95)),s.addColorStop(.14,L(t.ink.warm,i*.5)),s.addColorStop(.42,L(t.ink.base,i*.18)),s.addColorStop(1,L(t.ink.base,0)),e.fillStyle=s,e.beginPath(),e.arc(a,o,r,0,k),e.fill()}function h(t,r){let i=nt(t.shape,r),a=e.get(t),o=n?.lost?g():n??g(),s=a?.grains===(o.ok?o:void 0)?a:void 0;if(s?.key===i)return s;let c=function(e,t){let n={x:0,y:0,nx:0,ny:0},r=[],i=0,a=Math.min(8,Math.floor(Math.min(e.w,e.h)/2/9));for(let t=-a;t<18;t++){let n=t<0?t*9+3:4+72*(t/17)**1.12,a=e.w+n*2,o=e.h+n*2,s=Math.max(0,Math.min(o/2,a/2,e.r+n*1.5)),c=2*(a+o-4*s)+k*s;r.push({off:n,w:a,h:o,r:s,perimeter:c}),i+=c}let o=Math.max(3.3,i/5200)*(t?2:1),s=r.map(e=>Math.round(e.perimeter/(o*(e.off<0?2.1:.8+e.off/76*.45)))),c=s.reduce((e,t)=>e+t,0),l=()=>new Float32Array(c),u={n:c,hx:l(),hy:l(),nx:l(),ny:l(),off:l(),turn:l(),luck:l()},d=0;return r.forEach((e,t)=>{for(let r=0;r<s[t];r++,d++){H(e,(r+t%2/2)/s[t]*e.perimeter,n);let i=Math.random()-.5,a=Math.random()-.5;u.hx[d]=n.x+i*3.4,u.hy[d]=n.y+a*3.4,u.nx[d]=n.nx,u.ny[d]=n.ny,u.off[d]=e.off,u.turn[d]=Math.atan2(n.y/e.h,n.x/e.w),u.luck[d]=Math.random()}}),u}(t.shape,r),l=o.ok?{key:i,grains:o,cloud:o.cloud(function(e){let t=[e.hx,e.hy,e.nx,e.ny,e.off,e.turn,e.luck],n=new Float32Array(e.n*7);for(let e=0;e<n.length;e++)n[e]=t[e%7][Math.floor(e/7)];return n}(c),s?.cloud)}:{key:i,dust:function(e,t){let{n}=e,r=()=>new Float32Array(n),i={...e,x:e.hx.slice(),y:e.hy.slice(),z:r(),vx:r(),vy:r(),vz:r(),heat:r(),tier:new Uint8Array(n),sx:r(),sy:r(),tx:r(),ty:r(),hidden:new Uint8Array(n)};return t&&i.heat.set(t.heat.subarray(0,n)),i}(c,s?.dust)};return e.set(t,l),l}function g(){return n?.leave(),n=((!X||X.lost)&&(X=new et(A,.86)),X),n.users++,n}function _(t){let{grains:n,cloud:r}=e.get(t)??{};n&&r&&!n.lost&&n.free(r),e.delete(t)}let v=(e,t)=>[e.r/255*t,e.g/255*t,e.b/255*t,t];function y(e,n,r,o){for(let e=1;e<=9;e++)t.set(v(l(n,e/9),.12+.88*e/9),e*4);let s=d(n),c=Array.from({length:3-s.length},()=>0);r.paint(e.ctx,o,n,e.dpr,{dark:i,plump:a,light:e.light,tones:t,fine:e.crisp>1.2,hem:s.length?{wide:[...s.map(e=>e[0]),...c],tones:[...s.flatMap(([,e,t])=>v(t,e)),...c.flatMap(()=>[0,0,0,0])]}:void 0,glare:p(n)})}return{draw(t,n){for(let t of e.keys())n.includes(t)||_(t);if(!n.length)return!1;i=n[0].ink.dark,a=t.light?tt:1,t.ctx.globalCompositeOperation=i?`lighter`:`source-over`;let c=!1;for(let e of n){let{grains:n,cloud:r,dust:i}=h(e,t.light),a=o(e,t.dt,t.time);n&&r?(n.step(r,e.shape,a),y(t,e,n,r)):i&&(c=!0,s(e,i,a),f(t.ctx,e),u(t.ctx,e,i),m(t.ctx,e))}return c&&function(e){let{ctx:t}=e,n=t.canvas;for(let e=0;e<4;e++){let t=r[e]??=document.createElement(`canvas`),i=Math.max(1,n.width>>1),a=Math.max(1,n.height>>1);(t.width!==i||t.height!==a)&&(t.width=i,t.height=a);let o=t.getContext(`2d`);if(!o)return;o.globalCompositeOperation=`copy`,o.drawImage(n,0,0,i,a),n=t}t.globalCompositeOperation=i?`lighter`:`destination-over`,t.imageSmoothingQuality=`high`,t.globalAlpha=i?.9:.5,t.drawImage(r[2],0,0,e.w,e.h),t.globalAlpha=i?.8:.5,t.drawImage(r[3],0,0,e.w,e.h),t.globalAlpha=1}(t),!1},clear(){for(let t of[...e.keys()])_(t);n?.leave(),n=void 0,r.length=0}}}())}},Q=Object.keys(ct),lt={focus:`lens`,lift:`dust`,pulse:`dust`},ut=e({__name:`PsychicForce`,props:{triggerOn:{default:void 0},preset:{default:`pulse`},color:{default:`#8b5cf6`},intensity:{default:1},spread:{default:84},aura:{default:0},engine:{default:`auto`},target:{default:void 0},disabled:{type:Boolean,default:!1}},emits:[`start`,`end`],setup(e,{expose:t,emit:n}){let r=e,i=n,c=f(`root`);function u(){let e=c.value;return e?(r.target?e.querySelector(r.target):null)??(e.firstElementChild instanceof HTMLElement?e.firstElementChild:e):null}let h=x(()=>({color:r.color,intensity:r.intensity})),g=Object.fromEntries(Q.map(e=>[e,p(null)])),_=Object.fromEntries(Q.map(e=>[e,ct[e](g[e],u,h)])),v=x(()=>Q.some(e=>_[e].active.value)),y;function b(e){y={x:e.clientX,y:e.clientY,at:performance.now()}}function w(e,t){if(r.disabled)return;let n=y&&performance.now()-y.at<800?y:void 0,i=t?.preset??r.preset;_[(e=>r.engine===`auto`?lt[e]:r.engine)(i)].trigger(e??n,{...t,preset:i})}function C(){for(let e of Q)_[e].release()}let z=p(!1),E;return s(()=>{E=new IntersectionObserver(([e])=>{z.value=!!e?.isIntersecting}),c.value&&E.observe(c.value)}),o(()=>E?.disconnect()),G(()=>[r.aura,r.disabled,z.value,r.color,r.engine],([e,t,n,,r])=>{let i=r===`auto`?`dust`:r;for(let r of Q)_[r].setAura(r===i&&!t&&n?e:0)}),G(()=>r.triggerOn,()=>w()),G(()=>r.disabled,e=>e&&C()),G(v,e=>{i(e?`start`:`end`)}),t({trigger:w,release:C}),(t,n)=>(I(),d(`span`,{ref_key:`root`,ref:c,class:`relative inline-flex`,onPointerdownCapture:b},[l(t.$slots,`default`),(I(!0),d(m,null,a(ne(Q),t=>(I(),d(`canvas`,{key:t,ref_for:!0,ref:(e=>t=>{g[e].value=t instanceof HTMLCanvasElement?t:null})(t),"data-engine":t,width:`0`,height:`0`,"aria-hidden":`true`,class:`pointer-events-none absolute z-10`,style:S({inset:`-${e.spread}px`,width:`calc(100% + ${e.spread*2}px)`,height:`calc(100% + ${e.spread*2}px)`})},null,12,st))),128))],544))}}),dt={class:`grid h-full place-items-center`},en={class:`grid size-28 place-items-center rounded-3xl bg-linear-160 from-[#a58bff] to-[#5b34d6] text-white`},r=e({__name:`Force`,setup(e,{expose:t}){let n=p(!1),r=f(`fx`);return t({play:function(){n.value=!n.value,r.value?.trigger(void 0,{preset:n.value?`lift`:`pulse`})}}),(e,t)=>{let n=z(`UIcon`);return I(),d(`div`,dt,[_(ut,{ref_key:`fx`,ref:r,aura:.55,intensity:1.2},{default:i(()=>[u(`div`,en,[_(n,{name:`i-lucide-brain`,class:`size-11 [--icon-stroke:1.5]`})])]),_:1},512)])}}});export{r as default};