import{$,A as e,G,I,K as i,L as a,N as o,O as s,P as c,Q as l,R as u,S as d,T as f,W as p,X as m,a as h,b as g,c as _,i as v,k as y,l as b,o as x,r as S,s as C,tt as w,u as T,x as E}from"./index-ZbnSUCXA.js";import{t as D}from"./shades-CbhwqUt_.js";import{a as t,c as k,i as A,l as j,n,o as N,s as ee,t as te}from"./lens-DeuPqj3x.js";var ne={needs:[`webgl2`],without:`lighter`,slow:`lighter`},P=Math.PI*2,F=(e,t)=>e+Math.random()*(t-e),X=(e,t=0,n=1)=>e<t?t:e>n?n:e,L=(e,t,n)=>e+(t-e)*n,R=(e,t,n)=>{let r=X((n-e)/(t-e));return r*r*(3-2*r)};function z(e,t,n){let r=Math.abs(t-e.x)-e.w/2+e.r,i=Math.abs(n-e.y)-e.h/2+e.r;return Math.hypot(Math.max(r,0),Math.max(i,0))+Math.min(Math.max(r,i),0)-e.r}function B(e,t){let{w:n,h:r,r:i}=e,a=Math.PI/2*i,o=n-2*i,s=r-2*i,c=e.round/2;t=(t%e.round+e.round)%e.round;let l=t>=c?-1:1;l<0&&(t-=c);let u=n/2,d=-r/2,f=0,p=-1;if(t<=o)u=t-o/2;else if(t>o+a&&t<=o+a+s)d=t-o-a-s/2,f=1,p=0;else{let e=t<=o+a,n=(e?-Math.PI/2:0)+(i?(t-o-(e?0:a+s))/i:0);f=Math.cos(n),p=Math.sin(n),u=o/2+f*i,d=(e?-s/2:s/2)+p*i}return{x:u*l,y:d*l,nx:f*l,ny:p*l}}function V(e,t){let n=0,r=1/0;for(let i=0;i<160;i++){let a=i/160*e.round,o=B(e,a),s=(o.x-t.x)**2+(o.y-t.y)**2;s<r&&(r=s,n=a)}return n}function H(e,t){let n=document.createElement(`span`);if(n.style.color=t,!n.style.color)return;n.style.display=`none`,e.appendChild(n);let r=getComputedStyle(n).color;n.remove();let i=document.createElement(`canvas`).getContext(`2d`,{willReadFrequently:!0});if(!i||!r)return;i.fillStyle=r,i.fillRect(0,0,1,1);let[a,o,s,c]=i.getImageData(0,0,1,1).data;return c?{r:a,g:o,b:s}:void 0}function re(e,t,n){let r=getComputedStyle(e).getPropertyValue(`--ui-bg`).trim()?H(e,`var(--ui-bg)`):void 0,i=r?.2126*r.r+.7152*r.g+.0722*r.b<128:matchMedia(`(prefers-color-scheme: dark)`).matches,a=H(e,t)??H(e,n)??{r:244,g:166,b:192},o=(e,t,n=0)=>{let[r,i,o]=D([a.r,a.g,a.b],e,t,n);return{r,g:i,b:o}};return{css:t,dark:i,base:a,pale:i?o(e=>e+(1-e)*.72,e=>e*.34):o(e=>e+(1-e)*.5,e=>e*.62),deep:o(e=>e*.72,e=>e*1.35,4)}}function ie(e,t,n,r){let i=m(!1),a=[],s=!1,c=0,u,d=0,f=0,p=!1,g=0,y,w=Math.random()*100,E=!0,D=S(),$=1,k,A,j,G,N;function ee(e,t){let n=C(e.el,$);return e.x=n.left+n.width/2-t.left,e.y=n.top+n.height/2-t.top,Math.abs(n.width-e.w)<.6&&Math.abs(n.height-e.h)<.6?!1:(e.w=n.width,e.h=n.height,e.r=Math.min(parseFloat(getComputedStyle(e.el).borderTopLeftRadius)||0,e.w/2,e.h/2),e.round=2*(e.w+e.h-4*e.r)+P*e.r,e.k=X(Math.sqrt(Math.min(e.w,e.h)/90),.5,1),!0)}function te(e,t,n){let i=a.find(e=>e.el===t),o=e.parentElement??t;if(r.empty(!0)){p=b(ne)!==`full`;for(let e of a)e.lite=p}return i?i.ink.css!==n&&(i.ink=re(o,n,r.color)):(i={el:t,ink:re(o,n,r.color),x:0,y:0,w:0,h:0,r:0,round:0,k:1,from:{x:0,y:0},power:1,held:!1,reduced:!1,lite:p,still:0,alpha:1,left:0},a.push(i),A?.observe(t)),i.reduced=matchMedia(`(prefers-reduced-motion: reduce)`).matches,$=_(e),ee(i,C(e,$)),i}function R(e,t){if(!e.reduced)return e.alpha=1,!1;e.still&&!e.held&&(e.left-=t)<=0&&(e.still=0);let n=e.alpha;return e.alpha+=X(e.still-e.alpha,-t/.6,t/.6),!e.alpha&&!e.still&&r.wipe(e),e.alpha!==n||e.still>0&&!e.held}function z(t){c=0;let n=e.value,o=n?.getContext(`2d`);if(!n||!o)return U();if(p){if(t<g-4){c=requestAnimationFrame(z);return}g=Math.max(g+1e3/60,t)}let s=X((t-f)/1e3,.001,.045);f=t,w+=s,$=_(n);let l=C(n,$),m=v($,p?1.5:2),y=Math.round(l.width*m),b=Math.round(l.height*m);(n.width!==y||n.height!==b)&&(n.width=y,n.height=b);let x=!1;for(let e of a)ee(e,l)&&r.fit(e),R(e,s)&&(x=!0);o.setTransform(1,0,0,1,0,0),o.clearRect(0,0,y,b),o.setTransform(m,0,0,m,0,0);let S=r.draw({ctx:o,dt:s,time:w,w:l.width,h:l.height,dpr:m,lite:p,view:h(l,D.of(n),$)},a);if(r.empty(!0)&&(i.value=!1),r.empty())return U();x||S<=0?c=requestAnimationFrame(z):(B(),S<1/0&&(d=performance.now(),u=setTimeout(H,S*1e3)))}function B(){y?.(),y=void 0}function V(){document.hidden||H()}function H(){if(!s){s=!0,document.addEventListener(`visibilitychange`,V),D.reset(),k=new MutationObserver(()=>{let t=e.value?.parentElement;if(t){for(let e of a)e.ink=re(t,e.ink.css,r.color);H()}}),k.observe(document.documentElement,{attributes:!0,attributeFilter:[`class`,`style`,`data-theme`]}),A=new ResizeObserver(()=>{D.reset(),H()});for(let e of a)A.observe(e.el);j=new IntersectionObserver(e=>{(E=!!e.at(-1)?.isIntersecting)?H():ie()}),e.value&&(A.observe(e.value),j.observe(e.value))}u&&(clearTimeout(u),u=void 0,w+=(performance.now()-d)/1e3),!c&&E&&(f=performance.now(),g=0,y??=T(),c=requestAnimationFrame(z))}function ie(){c&&cancelAnimationFrame(c),c=0,clearTimeout(u),u=void 0,B()}function U(){ie(),document.removeEventListener(`visibilitychange`,V),k?.disconnect(),A?.disconnect(),j?.disconnect(),k=A=j=void 0,s=!1,E=!0,a.length=0,r.clear(),i.value=!1,e.value&&(e.value.width=e.value.height=0)}function W(t=!1){if(clearTimeout(N),!G?.level)return;let n=L(6.5,.9,Math.sqrt(G.level))*F(.6,1.4);N=setTimeout(()=>{let t=e.value;t&&G&&(!document.hidden&&!matchMedia(`(prefers-reduced-motion: reduce)`).matches&&(r.drift(te(t,G.el,G.css)),H()),W())},(t?Math.min(n,.5):n)*1e3)}return o(()=>{clearTimeout(N),G=void 0,U()}),{trigger:function(a,o={}){let s=e.value,c=o.target??t();if(!s||!c||typeof window>`u`)return;let u=l(n),d=X(o.intensity??u.intensity??1,0,2);if(!d)return;let f=o.preset??`bloom`,p=te(s,c,o.color??u.color??r.color),m=C(s,$),h=a&&x(a,$);if(p.power=d,p.from=h?{x:h.x-m.left-p.x,y:h.y-m.top-p.y}:{x:-p.w*.4,y:p.h},f!==`settle`&&(p.held=f===`bloom`&&!!(o.hold??u.hold)),p.reduced){let e=p.still>0;e||(r.wipe(p),r.pose(p,f),p.alpha=0),p.still=1,p.left=f===`scatter`?+!e:3.2}else r[f](p);i.value=!0,H()},release:function(e){for(let t of a)!t.held||e&&t.el!==e||(t.held=!1,t.left=0,t.reduced||r.retreat(t));a.length&&H()},setBreeze:function(e,i={}){if(typeof window>`u`)return;let a=i.target??t(),o=G?.level??0;G=a?{el:a,css:i.color??l(n).color??r.color,level:X(e)}:void 0,W(!o)},stop:U,active:i}}function U(e,t,n){let[r,i,a,o]=t,[s,c,l,u]=n;return e[0]=o*s+r*u+i*l-a*c,e[1]=o*c-r*l+i*u+a*s,e[2]=o*l+r*c-i*s+a*u,e[3]=o*u-r*s-i*c-a*l,e}function W(e,t,n,r,i){let a=Math.sin(i/2);return e[0]=t*a,e[1]=n*a,e[2]=r*a,e[3]=Math.cos(i/2),e}function M(e,t,n,r,i){let[a,o,s,c]=t,l=2*(o*i-s*r),u=2*(s*n-a*i),d=2*(a*r-o*n);return e[0]=n+c*l+o*d-s*u,e[1]=r+c*u+s*l-a*d,e[2]=i+c*d+a*u-o*l,e}function K(e,t,n,r){let i=Math.hypot(t,n,r),a=1+r/i;return e[0]=-n/i,e[1]=t/i,e[2]=0,e[3]=a,ae(e)}function ae(e){let t=Math.hypot(e[0],e[1],e[2],e[3])||1;return e[0]/=t,e[1]/=t,e[2]/=t,e[3]/=t,e}var oe=class{speed=0;goal=0;left=0;x=0;y=0;z=0;beds=[];time=0;gust(e,t){this.goal=Math.max(this.goal,e),this.left=Math.max(this.left,t)}step(e,t,n){this.beds=n,this.time=t,this.left-=e,this.left<=0&&(this.goal=0),this.speed+=(this.goal-this.speed)*(1-Math.exp(-e*(this.goal>this.speed?3.2:.9))),!this.goal&&this.speed<1.5&&(this.speed=0)}potential(e,t,n){let{speed:r,time:i}=this,a=i*.9,o=Math.sin(e*.021-a*1.6+1.9*Math.sin(t*.017+a*.7))*Math.cos(t*.024+a*.5+Math.sin(e*.013-a))+.45*Math.sin(e*.051-a*3.1+1.3*Math.sin(t*.043-a))*Math.sin(t*.047+a*1.4),s=r*(t+.34*e)+o*r*17;for(let i of this.beds){let a=Math.min(i.h,i.w)*.5+24,o=z(i,e,t);if(o>=a)continue;let c=1-n*(1-R(-a*.5,a,o)),l=r*(i.y+.34*i.x);s=l+(s-l)*c}return s}sample(e,t,n){if(!this.speed){this.x=this.y=this.z=0;return}let r=Math.exp(-((n/46)**2)),i=this.potential(e,t,r);this.x=(this.potential(e,t+2,r)-i)/2,this.y=-(this.potential(e+2,t,r)-i)/2,this.z=this.speed*.42*Math.sin(e*.019+this.time*1.7+t*.011)*Math.cos(t*.027-this.time*.8)}},se=[0,0,0],ce=[0,0,0],le=[0,0,0,1];function ue(e,t,n){let r=Math.ceil(n/.009),i=n/r;t.sample(e.pos[0],e.pos[1],e.pos[2]);let{x:a,y:o,z:s}=t,c=430/(e.slow*e.slow);for(let t=0;t<r;t++){let t=M(se,e.turn,0,0,1),n=a-e.vel[0],r=o-e.vel[1],l=s-e.vel[2],u=Math.hypot(n,r,l),d=n*t[0]+r*t[1]+l*t[2],f=Math.min(c*u*i,.7),p=f*.16;e.vel[0]+=p*(n-d*t[0])+f*d*t[0],e.vel[1]+=p*(r-d*t[1])+f*d*t[1]+430*i,e.vel[2]+=p*(l-d*t[2])+f*d*t[2];let m=e.nimble*d*i,h=M(ce,e.turn,0,1,0),g=e.screw*d*u*.0012*i;e.spin[0]+=m*(t[1]*l-t[2]*r)+g*(t[0]*.8+h[0]*.5),e.spin[1]+=m*(t[2]*n-t[0]*l)+g*(t[1]*.8+h[1]*.5),e.spin[2]+=m*(t[0]*r-t[1]*n)+g*(t[2]*.8+h[2]*.5);let _=Math.exp(-i*(.9+u*.011));e.spin[0]*=_,e.spin[1]*=_,e.spin[2]*=_;let v=Math.hypot(e.spin[0],e.spin[1],e.spin[2]);v>1e-4&&ae(U(e.turn,W(le,e.spin[0]/v,e.spin[1]/v,e.spin[2]/v,Math.min(v,13)*i),e.turn)),e.pos[0]+=e.vel[0]*i,e.pos[1]+=e.vel[1]*i,e.pos[2]+=e.vel[2]*i}}function de(e){let{bed:t,pos:n}=e;if(!e.lands||e.vel[1]<0)return!1;let r=t.y-t.h/2,i=t.w/2-Math.max(t.r*.7,e.size*.35),a=n[0]-t.x;return Math.abs(a)>i||Math.abs(n[2])>26?!1:n[1]>r-e.size*.22&&n[1]<r+e.size*.6}var et=[0,0,0,1],tt=[0,0,0,1];function q(e){let t=[0,0,0,1],n=F(-.5,.5)+(Math.random()<.5?Math.PI/2:-Math.PI/2);if(W(et,1,0,0,Math.PI/2-F(.62,1.02)),W(tt,0,0,1,n),U(t,et,tt),U(t,W(tt,0,0,1,F(-.16,.16)),t),t[0]*e.turn[0]+t[1]*e.turn[1]+t[2]*e.turn[2]+t[3]*e.turn[3]<0)for(let e=0;e<4;e++)t[e]*=-1;return t}function J(e,t,n,r,i={}){return{bed:e,pos:t,turn:n,size:r,vel:[0,0,0],spin:[F(-2,2),F(-2,2),F(-1,1)],slow:F(38,54),nimble:F(.004,.012),screw:F(-1,1),kind:0,curl:F(.35,.7),cup:F(.25,.5),wide:.52,seed:F(0,P),age:0,life:F(5,8),lands:!1,aim:void 0,rest:void 0,stray:!1,...i}}var nt=e=>1-(1-X(e))**3,rt=.75,Y=[-34,-58,3.2],it=[46,78,5],at=3,r=`#version 300 es
precision highp float;
uniform vec2 uSize;
uniform float uDark;
uniform vec4 uView, uFade;
uniform vec4 uBox[4];
uniform float uRound[4];
uniform int uBoxes;
`,ot=`${t}
vec2 seen(vec3 p) { return uSize * .5 + (p.xy - uSize * .5) / (1. - clamp(p.z / 620., -1., .6)); }
float depth(float z) { return clamp(-z / 400., -.99, .99); }
vec4 place(vec3 p) { return vec4(onPane(seen(p)), depth(p.z), 1.); }
vec3 turn(vec4 q, vec3 v) { return v + 2. * cross(q.xyz, cross(q.xyz, v) + q.w * v); }`,st=`${n}
out vec4 color;
/** Fades out where the canvas ends or a clipping parent would cut it off */
float border(vec2 p) {
  vec4 m = smoothstep(vec4(0.), uFade, vec4(p - uView.xy, uView.zw - p));
  return m.x * m.y * m.z * m.w;
}
/** 1 on an element, 0 beside it */
float inside(vec2 p) {
  float on = 0.;
  for (int i = 0; i < uBoxes; i++) {
    vec2 q = abs(p - uBox[i].xy) - uBox[i].zw + uRound[i];
    on = max(on, smoothstep(.6, -.6, length(max(q, 0.)) + min(max(q.x, q.y), 0.) - uRound[i]));
  }
  return on;
}
/** The element's own shade on what grows right behind its edge */
float tucked(vec2 p, float z) {
  if (z >= 0.) return 1.;
  float d = 1e3;
  for (int i = 0; i < uBoxes; i++) {
    vec2 q = abs(p - uBox[i].xy - vec2(1., 2.)) - uBox[i].zw + uRound[i];
    d = min(d, length(max(q, 0.)) + min(max(q.x, q.y), 0.) - uRound[i]);
  }
  return mix(mix(.8, .6, uDark), 1., smoothstep(-2., 7., d));
}
/** What is behind the element is hidden by it */
float shown(vec2 p, float z) { return border(p) * (z < 0. ? 1. - inside(p) : 1.); }
const vec3 KEY = vec3(-.44, -.62, .65);
const vec3 SUN = vec3(-.36, -.62, -.70);`,ct=`${r}
layout(location=0) in vec2 at;
layout(location=1) in vec4 iA;
layout(location=2) in vec4 iB;
layout(location=3) in vec4 iTint;
flat out vec4 vEnds;
flat out vec3 vRadii;
flat out vec4 vTint;
out float vZ;
out vec2 vP;
${ot}
vec2 upward(vec2 p) { return vec2(p.x, uSize.y - p.y); }
void main() {
  vec2 pa = upward(seen(iA.xyz)), pb = upward(seen(iB.xyz));
  vec2 along = pb - pa;
  float len = length(along);
  along = len > 1e-4 ? along / len : vec2(1., 0.);
  float r = max(iA.w, iB.w) + 1.;
  vec2 p = mix(pa - along * r, pb + along * r, at.y) + vec2(-along.y, along.x) * at.x * r;
  vEnds = vec4(pa, pb);
  vRadii = vec3(iA.w, iB.w, 1.);
  vTint = iTint;
  vZ = mix(iA.z, iB.z, at.y);
  vP = p;
  gl_Position = vec4(onPane(upward(p)), mix(depth(iA.z), depth(iB.z), at.y), 1.);
}`,lt=`${r}${st}
flat in vec4 vEnds;
flat in vec3 vRadii;
flat in vec4 vTint;
in float vZ;
in vec2 vP;
void main() {
  vec2 ab = vEnds.zw - vEnds.xy, ap = vP - vEnds.xy;
  float t = clamp(dot(ap, ab) / max(dot(ab, ab), 1e-4), 0., 1.);
  float r = mix(vRadii.x, vRadii.y, t);
  float wide = max(r, .5 / uDpr);
  vec2 off = ap - ab * t;
  float d = length(off);
  float alpha = clamp(.5 - (d - wide) * uDpr, 0., 1.) * min(1., r / wide) * vTint.a * shown(here(), vZ);
  if (alpha < .004) discard;
  // Longer pieces are shaded as a tube, so the joints of a stem don't show
  float len = length(ab);
  if (len > r) off = vec2(-ab.y, ab.x) / len * dot(ap, vec2(-ab.y, ab.x) / len);
  vec2 s = off / wide * min(1., .96 * wide / max(length(off), 1e-4));
  vec3 n = normalize(vec3(s.x, -s.y, sqrt(max(1. - dot(s, s), .02))));
  float key = max((dot(n, KEY) + .35) / 1.35, 0.);
  float gloss = pow(max(dot(n, normalize(KEY + vec3(0., 0., 1.))), 0.), 22.);
  vec3 lit = vTint.rgb * (.42 + .16 * (-n.y) + .72 * key) + gloss * .28;
  color = vec4(min(lit, 1.) * alpha, alpha);
}`,ut=`${r}${t}
layout(location=0) in vec2 at;
layout(location=1) in vec4 iSpot;
layout(location=2) in vec4 iForm;
layout(location=3) in vec4 iTint;
out vec2 vAt;
flat out vec4 vForm;
flat out vec4 vTint;
void main() {
  // iSpot: x, y and the long half axis; iForm: short half axis, softness, kind (shadow, glow)
  vec2 along = iSpot.zw, across = normalize(vec2(-along.y, along.x) + 1e-5) * iForm.x;
  vec2 q = vec2(at.x, at.y * 2. - 1.);
  vec2 p = iSpot.xy + (along * q.x + across * q.y) * 1.9;
  vAt = q * 1.9;
  vForm = iForm;
  vTint = iTint;
  gl_Position = vec4(onPane(p), 0., 1.);
}`,dt=`${r}${st}
in vec2 vAt;
flat in vec4 vForm;
flat in vec4 vTint;
void main() {
  vec2 p = here();
  float d = length(vAt);
  float soft = vForm.y;
  float body = smoothstep(1. + soft * .8, 1. - soft, d);
  float a = body * vTint.a * border(p);
  // Shadows fall on the element; the page lies further back and hardly catches them
  if (vForm.z < .5) color = vec4(vTint.rgb, 1.) * a * mix(.3, 1., inside(p));
  else color = vec4(vTint.rgb * body * body * vTint.a * border(p), 0.);
}`,en=class{stride;data;count=0;constructor(e,t=64){this.stride=e,this.data=new Float32Array(t*e)}next(){if((this.count+1)*this.stride>this.data.length){let e=new Float32Array(this.data.length*2);e.set(this.data),this.data=e}return this.count++*this.stride}},tn=class{petals=new en(16,256);strands=new en(12,256);shades=new en(12,128);reset(){this.petals.count=this.strands.count=this.shades.count=0}shade(e,t,n,r,i,a,o,s,c){let l=this.shades.next(),u=this.shades.data;u[l]=e,u[l+1]=t,u[l+2]=n,u[l+3]=r,u[l+4]=i,u[l+5]=a,u[l+6]=+!!o,u[l+7]=0,u[l+8]=s.r/255,u[l+9]=s.g/255,u[l+10]=s.b/255,u[l+11]=c}strand(e,t,n,r,i,a,o,s,c,l,u,d){let f=this.strands.next(),p=this.strands.data;p[f]=e,p[f+1]=t,p[f+2]=n,p[f+3]=r,p[f+4]=i,p[f+5]=a,p[f+6]=o,p[f+7]=s,p[f+8]=c,p[f+9]=l,p[f+10]=u,p[f+11]=d}},Z=(e,t)=>({side:e,cells:t,soft:new N,petals:new en(16)}),nn=30,rn=13,an=class{cv=document.createElement(`canvas`);gl;users=0;programs=new Map;meshes=new Map;lens;layers=[Z(-1,8),Z(1,8),Z(0,10),Z(0,6),Z(0,4)];area=new te;boxes=new Float32Array(16);rounds=new Float32Array(4);inks=[new Float32Array(12),new Float32Array(12),new Float32Array(12)];constructor(){this.gl=this.cv.getContext(`webgl2`,{alpha:!0,premultipliedAlpha:!0,antialias:!0,depth:!0,stencil:!1})}get lost(){return!!this.gl?.isContextLost()}get ok(){return!!this.gl&&!this.lost}program(e,t,n){if(this.programs.has(e))return this.programs.get(e);let r=this.gl,i=r.createProgram(),a;for(let[e,a]of[[r.VERTEX_SHADER,t],[r.FRAGMENT_SHADER,n]]){let t=r.createShader(e);r.shaderSource(t,a),r.compileShader(t),r.attachShader(i,t)}if(r.linkProgram(i),r.getProgramParameter(i,r.LINK_STATUS)){a={id:i,at:{}};let e=r.getProgramParameter(i,r.ACTIVE_UNIFORMS);for(let t=0;t<e;t++){let e=r.getActiveUniform(i,t).name.replace(`[0]`,``);a.at[e]=r.getUniformLocation(i,e)}}return this.programs.set(e,a),a}mesh(e,t,n,r){let i=this.meshes.get(e);if(i)return i;let a=this.gl,o=[],s=[];for(let e=0;e<=n;e++)for(let r=0;r<=t;r++)o.push(r/t*2-1,e/n);for(let e=0;e<n;e++)for(let n=0;n<t;n++){let r=e*(t+1)+n;s.push(r,r+1,r+t+1,r+1,r+t+2,r+t+1)}let c=a.createVertexArray();a.bindVertexArray(c),a.bindBuffer(a.ARRAY_BUFFER,a.createBuffer()),a.bufferData(a.ARRAY_BUFFER,new Float32Array(o),a.STATIC_DRAW),a.enableVertexAttribArray(0),a.vertexAttribPointer(0,2,a.FLOAT,!1,0,0),a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,a.createBuffer()),a.bufferData(a.ELEMENT_ARRAY_BUFFER,new Uint16Array(s),a.STATIC_DRAW);let l=a.createBuffer();a.bindBuffer(a.ARRAY_BUFFER,l);for(let e=0;e<r;e++)a.enableVertexAttribArray(e+1),a.vertexAttribPointer(e+1,4,a.FLOAT,!1,r*16,e*16),a.vertexAttribDivisor(e+1,1);a.bindVertexArray(null);let u={vao:c,buffer:l,indices:s.length,room:0};return this.meshes.set(e,u),u}fill(e,t){let n=this.gl;n.bindBuffer(n.ARRAY_BUFFER,e.buffer),e.room<t.data.length&&(e.room=t.data.length,n.bufferData(n.ARRAY_BUFFER,e.room*4,n.DYNAMIC_DRAW)),n.bufferSubData(n.ARRAY_BUFFER,0,t.data,0,t.count*t.stride)}instances(e,t){let n=this.gl;n.bindVertexArray(e.vao),n.drawElementsInstanced(n.TRIANGLES,e.indices,n.UNSIGNED_SHORT,0,t)}sort(e,t,n){let{layers:r,area:i}=this,{data:a,count:o,stride:s}=t.petals,[c,l,u,d,f]=r;for(let t of r)t.petals.count=0,t.side&&t.soft.reset(e.w,e.h);i.reset();let p=(e,t)=>{let n=e.petals.next();for(let r=0;r<s;r++)e.petals.data[n+r]=a[t+r]},m=e=>1/(1-X(e/620,-1,.6)),[h,g]=[e.w/2,e.h/2];for(let t=0;t<o;t++){let r=t*s,o=a[r]-h,_=a[r+1]-g,v=a[r+2],y=a[r+3],b=a[r+4],x=a[r+5],S=a[r+6],C=a[r+7],w=Math.min(Math.abs(a[r+8]),2),T=a[r+9],E=a[r+10],D=w*.4+T*E*E+.1,$=y*(.65*Math.abs(2*(x*S+b*C))+E*Math.abs(2*(b*S-x*C))+D*Math.abs(1-2*(b*b+x*x))),k=m(v),A=m(v+$),j=y*Math.hypot(.65,E,D)*A+Math.max(Math.abs(o),Math.abs(_))*(A-k),G=h+o*k,N=g+_*k;if(!e.lite&&v-$<Y[0]&&(c.soft.mark(G,N,j+Y[2]+at),p(c,r)),!e.lite&&v+$>it[0]&&(l.soft.mark(G,N,j+it[2]+at),p(l,r)),e.lite||v+$>Y[1]&&v-$<it[1]){i.add(G,N,j+at);let t=y*A*n*(a[r+13]===1?3:1);p(t>nn&&!e.lite?u:t>rn?d:f,r)}}let{strands:_,shades:v}=t,y=_.data;for(let e=0;e<_.count*_.stride;e+=_.stride)for(let t=e;t<e+8;t+=4){let e=m(y[t+2]);i.add(h+(y[t]-h)*e,g+(y[t+1]-g)*e,y[t+3]*1.5+at)}let b=v.data;for(let e=0;e<v.count*v.stride;e+=v.stride)i.add(b[e],b[e+1],(Math.hypot(b[e+2],b[e+3])+b[e+4])*1.9)}draw(e,t,n,r){let i=this.gl,a=Math.min(e.dpr,2,Math.sqrt((e.lite?9e5:16e5)/(e.w*e.h))),o=Math.ceil(e.w*a),s=Math.ceil(e.h*a),[c,l,u,d]=e.view,f=[c,l,u,d].map((e,n)=>{let r=t.map(t=>n===0?t.x-t.w/2-e:n===1?t.y-t.h/2-e:n===2?e-t.x-t.w/2:e-t.y-t.h/2);return X(Math.min(...r)*.45,4,44)}),p=Math.min(t.length,4);for(let e=0;e<p;e++){let n=t[e];this.boxes.set([n.x,n.y,n.w/2,n.h/2],e*4),this.rounds[e]=n.r,[n.ink.pale,n.ink.base,n.ink.deep].forEach((t,n)=>this.inks[n].set([t.r/255,t.g/255,t.b/255],e*3))}let m=(n,r)=>{if(!n)return!1;let{at:a}=n;return i.useProgram(n.id),ee(i,n,r),i.uniform2f(a.uSize??null,e.w,e.h),i.uniform1f(a.uDark??null,+!!t[0]?.ink.dark),i.uniform4f(a.uView??null,c,l,u,d),i.uniform4fv(a.uFade??null,f),i.uniform4fv(a.uBox??null,this.boxes),i.uniform1fv(a.uRound??null,this.rounds),i.uniform1i(a.uBoxes??null,p),i.uniform3fv(a.uPale??null,this.inks[0]),i.uniform3fv(a.uBase??null,this.inks[1]),i.uniform3fv(a.uDeep??null,this.inks[2]),!0},h=this.program(`petal-${r.name}`,r.vertex,r.fragment),g=e.lite?void 0:this.lens??=new A(i,(...e)=>this.program(...e));this.sort(e,n,a);let[_,v,...y]=this.layers,b=(t,n)=>{if(!t.petals.count||!m(h,n))return;i.uniform1f(h.at.uLayer??null,e.lite?2:t.side);let r=this.mesh(`petal${this.layers.indexOf(t)}`,t.cells,t.cells,4);this.fill(r,t.petals),this.instances(r,t.petals.count)};i.enable(i.BLEND),i.blendFunc(i.ONE,i.ONE_MINUS_SRC_ALPHA),i.clearColor(0,0,0,0),i.disable(i.DEPTH_TEST);for(let[t,n]of[[_,Y[2]],[v,it[2]]])g?.prepare(t.soft,e.w,e.h,rt,n,e=>b(t,e)),this.area.join(t.soft.area);let x=k(this.area,{w:e.w,h:e.h,pw:o,ph:s,scale:a});if(!x)return;let[S,C]=[j(this.cv.width,x.w,o),j(this.cv.height,x.h,s)];if(this.cv.width!==S&&(this.cv.width=S),this.cv.height!==C&&(this.cv.height=C),i.bindFramebuffer(i.FRAMEBUFFER,null),i.viewport(0,0,x.w,x.h),i.clear(i.COLOR_BUFFER_BIT|i.DEPTH_BUFFER_BIT),g?.lay(_.soft,x),n.shades.count&&m(this.program(`shade`,ut,dt),x)){let e=this.mesh(`shade`,1,1,3);this.fill(e,n.shades),this.instances(e,n.shades.count)}i.enable(i.DEPTH_TEST),i.depthFunc(i.LEQUAL);for(let e of y)b(e,x);if(n.strands.count&&m(this.program(`strand`,ct,lt),x)){i.depthMask(!1);let e=this.mesh(`strand`,1,1,3);this.fill(e,n.strands),this.instances(e,n.strands.count),i.depthMask(!0)}i.disable(i.DEPTH_TEST),g?.lay(v.soft,x),i.bindVertexArray(null),i.invalidateFramebuffer(i.FRAMEBUFFER,[i.DEPTH]),e.ctx.drawImage(this.cv,0,C-x.h,x.w,x.h,x.x/a,x.y/a,x.w/a,x.h/a)}leave(){this.users--,this.users||(this.cv.width=this.cv.height=1)}},Q;function on(){return(!Q||!Q.ok&&!Q.users||Q.lost)&&(Q=new an),Q}function sn(e,t,n){let{r,g:i,b:a}=t.ink.base;for(let[o,s]of[[22,.06],[13,.09],[6,.16],[1.5,.6]])e.ctx.beginPath(),e.ctx.roundRect(t.x-t.w/2,t.y-t.h/2,t.w,t.h,t.r),e.ctx.lineWidth=o,e.ctx.strokeStyle=`rgba(${r},${i},${a},${s*n})`,e.ctx.stroke()}var cn={name:`blossom`,vertex:`${r}
layout(location=0) in vec2 at;
layout(location=1) in vec4 iSpot;
layout(location=2) in vec4 iTurn;
layout(location=3) in vec4 iForm;
layout(location=4) in vec4 iLook;
out vec3 vNormal, vSpot;
centroid out vec2 vAt;
flat out vec4 vLook;
flat out float vSeed;
${ot}
// iForm: curl, cup, width, seed. iLook: colour set, kind, bareness of the base, alpha
vec3 surface(float u, float v) {
  bool leaf = iLook.y > .5;
  float w = leaf ? pow(sin(3.1416 * pow(v, .78)), .9) : pow(v, .6) * (1. - .4 * pow(v, 3.4));
  float x = u * iForm.z * w;
  float a = abs(u);
  float y = leaf ? v : v * (1. - .2 * pow(a, 2.4) * v) - .13 * exp(-a * 5.) * smoothstep(.62, 1., v);
  float c = iForm.x + (iForm.x < 0. ? -.001 : .001);
  vec3 p = vec3(x, sin(c * y) / c, (1. - cos(c * y)) / c);
  float wave = leaf ? .025 * sin(v * 19. + iForm.w) * a : .05 * sin(u * 5. + iForm.w) * v * v * a + .035 * sin(v * 7. + u * 2. + iForm.w * 2.) * a;
  p += vec3(0., -sin(c * y), cos(c * y)) * (iForm.y * x * x + wave);
  p.y -= .5;
  return p;
}
void main() {
  float e = .02, u = at.x, v = max(at.y, .001);
  vec3 p = surface(u, v);
  vec3 du = surface(u + e, v) - surface(u - e, v);
  vec3 dv = surface(u, v + e) - surface(u, max(v - e, .001));
  vNormal = turn(iTurn, normalize(cross(du, dv) + vec3(0., 0., 1e-5)));
  vSpot = iSpot.xyz + turn(iTurn, p * iSpot.w);
  vAt = vec2(u, v);
  vLook = iLook;
  vSeed = iForm.w;
  gl_Position = place(vSpot);
}`,fragment:`${r}${st}
in vec3 vNormal, vSpot;
centroid in vec2 vAt;
flat in vec4 vLook;
flat in float vSeed;
uniform vec3 uPale[4], uBase[4], uDeep[4];
uniform float uLayer;
void main() {
  // Pieces well in front of or behind the focus go to the blurred layers, with a soft hand-over
  float far = smoothstep(-34., -58., vSpot.z), near = smoothstep(46., 78., vSpot.z);
  float share = uLayer > 1. ? 1. : uLayer == 0. ? 1. - max(far, near) : uLayer < 0. ? far : near;
  float alpha = shown(here(), vSpot.z) * vLook.w * share;
  if (alpha < .004) discard;
  int set = int(vLook.x);
  bool leaf = vLook.y > .5;
  vec3 pale = uPale[set], base = uBase[set], deep = uDeep[set];
  vec3 n = normalize(vNormal);
  float outer = step(n.z, 0.);
  n *= 1. - 2. * outer;
  float a = abs(vAt.x), v = vAt.y;

  // Veins fan out from the base and fade where they would be finer than a pixel
  float f = leaf ? v * 9. - a * 3.6 : vAt.x * (5.5 + sin(vSeed) * .6) + sin(v * 5. + vSeed) * .12;
  float fine = fwidth(f);
  float vein = smoothstep(.34, .5, abs(fract(f) - .5)) * smoothstep(.55, .18, fine);
  float mid = exp(-a * (leaf ? 16. : 9.)) * (leaf ? 1. : smoothstep(.9, .1, v) * .6);
  vein = max(vein * smoothstep(1., .35, v) * (leaf ? .5 : .75), mid);

  vec3 albedo, through;
  if (leaf) {
    vec3 young = mix(vec3(.50, .30, .20), vec3(.42, .50, .22), .55 + .45 * sin(vSeed * 3.));
    albedo = mix(young, young * 1.35, vein * .6) * (1. - .12 * outer);
    through = vec3(.62, .66, .20);
  }
  else {
    float heart = smoothstep(.62, .0, v);
    albedo = mix(pale, base, .16 + .62 * heart + .3 * smoothstep(.55, 1., a) * v + .12 * outer + .1 * sin(vSeed * 5.));
    albedo = mix(albedo, deep, heart * heart * mix(.55, .22, vLook.z) + vein * .16);
    through = mix(base, deep, .25 + .3 * vein + .3 * heart * (1. - vLook.z * .7));
    through *= 1. + .2 * uDark;
  }
  float key = max((dot(n, KEY) + .3) / 1.3, 0.);
  float sky = .5 - .5 * n.y;
  float back = pow(max(dot(-n, SUN), 0.), 1.5);
  float thin = leaf ? .5 : mix(.62, 1., smoothstep(.0, .75, v)) * (1. - .3 * vein);
  float deepIn = mix(smoothstep(-.3, .55, v), 1., vLook.z);
  vec3 cool = mix(vec3(.80, .82, .95), vec3(.92, .94, 1.04), 1. - uDark);
  vec3 lit = albedo * (cool * (mix(.46, .32, uDark) + .32 * sky) + vec3(1.06, 1., .93) * key * mix(leaf ? .52 : .40, .62, uDark)) * mix(vec3(1.), deepIn * vec3(1.) + (1. - deepIn) * vec3(.60, .36, .42), leaf ? .6 : .9);
  lit += through * (back * .4 + mix(.10, .05, uDark)) * thin * mix(.55, 1., deepIn);
  // A satin sheen, brightest where the surface turns away
  float rim = pow(1. - n.z, 3.);
  float gloss = pow(max(dot(n, normalize(KEY + vec3(0., 0., 1.))), 0.), leaf ? 26. : 14.);
  lit += mix(pale, vec3(1.), .5) * (rim * (.10 + .20 * sky) + gloss * (leaf ? .22 : mix(.03, .10, uDark))) * deepIn;
  // The cut edge catches the light, which gives the petal its thickness
  float lip = max(smoothstep(1. - 2.2 * fwidth(vAt.x) , 1., a), smoothstep(1. - 2.2 * fwidth(v), 1., v));
  lit = mix(lit, lit * .84 + .16 * (outer > .5 ? through : vec3(1.)), lip * (leaf ? .3 : .75));
  // Distance greys what is far away a little
  lit = mix(lit, mix(base, vec3(uDark > .5 ? .12 : .95), .55), .3 * smoothstep(0., -90., vSpot.z));
  color = vec4(clamp(lit, 0., 1.) * tucked(here(), vSpot.z) * alpha, alpha);
}`},ln={r:8,g:6,b:12},un={r:140,g:88,b:114},dn={name:`rose`,vertex:`${r}
layout(location=0) in vec2 at;
layout(location=1) in vec4 iSpot;
layout(location=2) in vec4 iTurn;
layout(location=3) in vec4 iForm;
layout(location=4) in vec4 iLook;
out vec3 vNormal, vSpot;
centroid out vec2 vAt;
flat out vec4 vLook;
flat out float vSeed;
${ot}
// iForm: curl, cup, width, seed. iLook: colour set, kind (1 leaf, 2 petal) plus depth of tone, bareness of the base, alpha
vec3 surface(float u, float v) {
  bool leaf = iLook.y < 1.5;
  float w = leaf ? pow(sin(3.1416 * pow(v, .74)), .8) : pow(v, .52) * (1. - .34 * pow(v, 5.));
  float x = u * iForm.z * w;
  float a = abs(u);
  float y = leaf ? v : v * (1. - .24 * pow(a, 2.2) * v);
  float c = iForm.x + (iForm.x < 0. ? -.001 : .001);
  vec3 p = vec3(x, sin(c * y) / c, (1. - cos(c * y)) / c);
  float wave = leaf ? .025 * sin(v * 19. + iForm.w) * a : .045 * sin(u * 4. + iForm.w) * v * v * a + .03 * sin(v * 6. + u * 2. + iForm.w * 2.) * a;
  // A rose petal rolls its rim back
  if (!leaf) wave -= .16 * clamp(1.5 - iForm.x, 0., 1.) * smoothstep(.62, 1., v) * (.6 + .4 * a);
  p += vec3(0., -sin(c * y), cos(c * y)) * (iForm.y * x * x + wave);
  p.y -= .5;
  return p;
}
void main() {
  float e = .02, u = at.x, v = max(at.y, .001);
  vec3 p = surface(u, v);
  vec3 du = surface(u + e, v) - surface(u - e, v);
  vec3 dv = surface(u, v + e) - surface(u, max(v - e, .001));
  vNormal = turn(iTurn, normalize(cross(du, dv) + vec3(0., 0., 1e-5)));
  vSpot = iSpot.xyz + turn(iTurn, p * iSpot.w);
  vAt = vec2(u, v);
  vLook = iLook;
  vSeed = iForm.w;
  gl_Position = place(vSpot);
}`,fragment:`${r}${st}
in vec3 vNormal, vSpot;
centroid in vec2 vAt;
flat in vec4 vLook;
flat in float vSeed;
uniform vec3 uPale[4], uBase[4], uDeep[4];
uniform float uLayer;
void main() {
  // Pieces well in front of or behind the focus go to the blurred layers, with a soft hand-over
  float far = smoothstep(-34., -58., vSpot.z), near = smoothstep(46., 78., vSpot.z);
  float share = uLayer > 1. ? 1. : uLayer == 0. ? 1. - max(far, near) : uLayer < 0. ? far : near;
  float alpha = shown(here(), vSpot.z) * vLook.w * share;
  if (alpha < .004) discard;
  int set = int(vLook.x);
  bool leaf = vLook.y < 1.5;
  float tone = leaf ? 0. : fract(vLook.y);
  vec3 pale = uPale[set], base = uBase[set], deep = uDeep[set];
  vec3 n = normalize(vNormal);
  float outer = step(n.z, 0.);
  n *= 1. - 2. * outer;
  float a = abs(vAt.x), v = vAt.y;

  // Veins fan out from the base and fade where they would be finer than a pixel
  float f = leaf ? v * 9. - a * 3.6 : vAt.x * (5.5 + sin(vSeed) * .6) + sin(v * 5. + vSeed) * .12;
  float fine = fwidth(f);
  float vein = smoothstep(.34, .5, abs(fract(f) - .5)) * smoothstep(.55, .18, fine);
  float mid = exp(-a * (leaf ? 16. : 9.)) * (leaf ? 1. : smoothstep(.9, .1, v) * .6);
  vein = max(vein * smoothstep(1., .35, v) * (leaf ? .5 : .75), mid);

  vec3 albedo, through;
  if (leaf) {
    vec3 young = mix(vec3(.24, .36, .17), vec3(.40, .52, .22), .5 + .5 * sin(vSeed * 3.));
    young = mix(young, vec3(.52, .28, .20), .55 * smoothstep(.4, 1., sin(vSeed * 7.)) + .3 * smoothstep(.75, 1., a));
    albedo = mix(young, young * 1.35, vein * .6) * (1. - .12 * outer);
    through = vec3(.62, .66, .20);
  }
  else {
    float heart = smoothstep(.62, .0, v);
    albedo = mix(pale, base, clamp(.30 + .5 * heart + .75 * tone - .22 * smoothstep(.7, 1., v) - .16 * outer + .08 * sin(vSeed * 5.), 0., 1.));
    albedo = mix(albedo, deep, heart * heart * mix(.45, .15, vLook.z) + vein * .08 + tone * .3);
    through = mix(base, deep, .25 + .3 * vein + .3 * heart * (1. - vLook.z * .7));
    through *= 1. + .2 * uDark;
  }
  float key = max((dot(n, KEY) + .3) / 1.3, 0.);
  float sky = .5 - .5 * n.y;
  float back = pow(max(dot(-n, SUN), 0.), 1.5);
  float thin = leaf ? .5 : mix(.62, 1., smoothstep(.0, .75, v)) * (1. - .3 * vein);
  float deepIn = leaf ? 1. : mix(smoothstep(.0, .95, v), 1., vLook.z);
  vec3 cool = mix(vec3(.80, .82, .95), vec3(.92, .94, 1.04), 1. - uDark);
  vec3 lit = albedo * (cool * (mix(.46, .32, uDark) + .32 * sky) + vec3(1.06, 1., .93) * key * mix(leaf ? .52 : .40, .62, uDark)) * mix(vec3(1.), deepIn * vec3(1.) + (1. - deepIn) * vec3(.60, .36, .42), leaf ? .6 : .9);
  lit += through * (back * .4 + mix(.10, .05, uDark)) * thin * mix(.55, 1., deepIn);
  // A satin sheen, brightest where the surface turns away
  float rim = pow(1. - n.z, 3.);
  float gloss = pow(max(dot(n, normalize(KEY + vec3(0., 0., 1.))), 0.), leaf ? 26. : 14.);
  lit += mix(pale, vec3(1.), .5) * (rim * (.10 + .20 * sky) + gloss * (leaf ? .22 : mix(.03, .10, uDark))) * deepIn;
  // The cut edge catches the light, which gives the petal its thickness
  float lip = max(smoothstep(1. - 2.2 * fwidth(vAt.x) , 1., a), smoothstep(1. - 2.2 * fwidth(v), 1., v));
  lit = mix(lit, lit * .84 + .16 * (outer > .5 ? through : vec3(1.)), lip * (leaf ? .3 : .75));
  // Distance greys what is far away a little
  lit = mix(lit, mix(base, vec3(uDark > .5 ? .12 : .95), .55), .3 * smoothstep(0., -90., vSpot.z));
  color = vec4(clamp(lit, 0., 1.) * tucked(here(), vSpot.z) * alpha, alpha);
}`},er={r:8,g:6,b:12},tr={r:140,g:88,b:114},nr=[`data-engine`],rr={blossom:function(e,t,n={}){return ie(e,t,n,function(){let e,t=[],n=[],r=new tn,i=new oe,a=[0,0,0,1],o=[0,0,0,1],s=[0,0,0,1],c=[0,0,0],l=[0,0,0],u=[0,0,0];function d(e,t,n,r,i,a){let o=B(e,t),c=[0,0,0,1],l=r?1.1:.42;K(c,o.nx*l+F(-.3,.3),o.ny*l+F(-.34,.2),1),U(c,c,W(s,0,0,1,F(0,P)));let u=!r&&Math.random()<.36,d=r?0:e.lite?5:n>9?13:8;return{bed:e,at:t,size:n,turn:c,delay:i,pace:a,out:n*(r?F(.5,1):u?F(.1,.35):F(.3,.62)),z:u?-n*1.3:n*F(.12,.7),petals:Array.from({length:5},(e,t)=>({angle:t/5*P+F(-.1,.1),tilt:F(-.12,.12),curl:F(-.1,.35),cup:F(.25,.6),wide:F(.56,.64),seed:F(0,P),size:F(.94,1.06),leaves:0,gone:!1})),stamens:Array.from({length:d},(e,t)=>({angle:t*2.4+F(-.3,.3),lean:F(.12,.62),len:F(.34,.56)})),full:r?F(.02,.2):F(.86,1),grown:0,state:`grow`,age:0,until:0,left:1,sway:0,swing:0,lift:F(.7,1.3),stem:F(-.6,.6)}}function f(e,n=1){let r=V(e,e.from),i=18.5*e.k,a=i*(e.lite?5.9:4.9)/(.45+.55*e.power),o=Math.max(3,Math.round(e.round/a)),s=F(0,1);for(let a=0;a<o;a++){let c=(a+s+F(-.2,.2))/o*e.round,l=Math.abs(c-r)%e.round;l=Math.min(l,e.round-l)/(e.round/2);let u=l*.95*n,f=Math.random()<.25?1:Math.random()<.5?2:Math.random()<.7?3:4,p=c-f*i*.5;for(let r=0;r<f;r++){let a=i*F(.7,1.05)*(r===1?1.12:.92);t.push(d(e,p+a*.5,a,!1,u+F(0,.3)*n,1.5*F(.85,1.2)*n)),p+=a*F(.9,1.2)}for(let r of[-1,1])Math.random()<.3+e.k*.3&&t.push(d(e,c+r*i*(f*.55+F(.35,.8)),i*F(.4,.62),!0,u+F(.1,.5)*n,1.5*n))}t.sort((e,t)=>e.z-t.z)}let p=e=>t.filter(t=>t.bed===e&&t.state!==`shed`);function m(e,t){e.state=`shed`;for(let n of e.petals)n.leaves=e.age+t+F(.05,1.15)}function h(e,t,r,a,o,s,c){if(t.gone=!0,n.length>=260)return;let l=J(e.bed,[r[0],r[1],e.z<0?Math.min(r[2],-4):Math.max(r[2],3)],[...a],c,{curl:o,cup:s,wide:t.wide,seed:t.seed,lands:Math.random()<.3});i.sample(r[0],r[1],r[2]),l.vel=[i.x*.35,i.y*.35-F(4,26),0],e.z<0?l.vel[2]=-F(4,60):function(e){let t=Math.random();t<.1?e.vel[2]+=F(70,120):t<.3?e.vel[2]-=F(40,90):e.vel[2]+=F(-12,26)}(l),n.push(l)}function g(e){return e.ink.dark?ln:un}function _(e,t,n,i,a,o,s,c,l,u,d){let f=r.petals.next(),p=r.petals.data;p[f]=t[0],p[f+1]=t[1],p[f+2]=t[2],p[f+3]=i,p[f+4]=n[0],p[f+5]=n[1],p[f+6]=n[2],p[f+7]=n[3],p[f+8]=a,p[f+9]=o,p[f+10]=s,p[f+11]=c,p[f+12]=e,p[f+13]=l,p[f+14]=u,p[f+15]=d}function v(e,t,n){let{bed:u}=e;e.age+=n;let d=e.grown;e.state!==`close`&&e.age>e.delay?e.grown=Math.min(1,e.grown+n/e.pace):e.state===`close`&&e.age>e.delay&&(e.grown=Math.max(0,e.grown-n/1.1));let f=B(u,e.at),p=u.x+f.x+f.nx*e.out,m=u.y+f.y+f.ny*e.out;i.sample(p,m,0),e.swing+=((X(i.x/150,-1,1)*.62*e.lift-e.sway)*46-e.swing*5.4)*n,e.sway+=e.swing*n,!i.speed&&Math.abs(e.sway)<.004&&Math.abs(e.swing)<.02&&(e.sway=e.swing=0);let v=e.grown!==d||e.state===`shed`||e.sway!==0||e.state===`grow`&&e.grown<1||e.state===`close`;if(!e.grown)return v;let y=R(0,.55,e.grown),b=e.full*R(.22,1,e.grown),x=1-e.left,S=e.size*(.24+.76*y)*R(0,.12,e.grown);U(a,W(s,.25,.97,0,e.sway),e.turn);let C=p+e.sway*e.size*.7,{ink:w,alpha:T}=u;if(e.left>0){let t=e.size*(.5+.5*b);r.shade(C+1.2,m+2+e.size*.16,t*.92,0,t*.88,.75,!1,g(u),(w.dark?.4:.26)*y*e.left*T),w.dark&&!u.lite&&e.full>.5&&r.shade(C,m,e.size*1.5,0,e.size*1.5,1,!0,w.base,.1*b*e.left*T)}let E=M(l,a,0,0,-1),D=u.x+f.x-f.nx*1.5+f.ny*e.stem*e.size,$=u.y+f.y-f.ny*1.5-f.nx*e.stem*e.size,k=C+E[0]*S*.2,A=m+E[1]*S*.2,j=e.z-S*.16,G=(1-R(.55,1,x))*T;r.strand(k,A,j,S*.045,D,$,Math.min(j,-1),S*.035,.46,.38,.2,G),r.strand(C,m,j+S*.1,S*.1,C+E[0]*S*.26,m+E[1]*S*.26,j,S*.055,.5,.2,.2,G);let N=0;for(let n of e.petals){if(n.gone)continue;let r=L(.98,.22+n.tilt-.1*b,b)+Math.abs(e.sway)*.12;U(o,a,W(s,0,0,1,n.angle+(1-b)*.5)),U(o,o,W(s,1,0,0,r));let i=S*n.size,l=L(1.9,n.curl,b),u=L(1.5,n.cup,R(0,.8,b));M(c,o,0,i*.53,0),c[0]+=C,c[1]+=m,c[2]+=e.z,e.state===`shed`&&e.age>n.leaves?(h(e,n,c,o,l,u,i),e.swing+=F(-1.6,1.6)):(N++,_(t,c,o,i,l,u,n.wide*L(.86,1,b),n.seed,0,0,T))}if(e.state===`shed`&&(e.left+=(N/5-e.left)*(1-Math.exp(-n*6))),b>.3){let t=R(.3,.95,b)*(1-R(.6,1,x))*T,{deep:n,pale:i}=w;for(let o of e.stamens){let s=S*o.len,c=M(l,a,Math.cos(o.angle)*Math.sin(o.lean)*s,Math.sin(o.angle)*Math.sin(o.lean)*s,Math.cos(o.lean)*s),u=C+c[0],d=m+c[1],f=e.z+c[2];r.strand(C,m,e.z+1,.028*S,u,d,f,.018*S,L(i.r,n.r,.45)/255,L(i.g,n.g,.45)/255,L(i.b,n.b,.45)/255,t),r.strand(u-.02*S,d,f+.4,.046*S,u+.03*S,d+.02*S,f+.4,.046*S,.95,.68,.27,t)}}return v}function y(e,t,n){let{bed:a,pos:c,rest:d}=e;e.age+=n.dt;let f=!1;if(d){let t=n.time-d.since,r=1-Math.exp(-n.dt*9),l=Math.exp(-t*3.2)*Math.sin(t*11)*.3;U(o,W(s,0,0,1,l),d.pose);for(let t=0;t<4;t++)e.turn[t]+=(o[t]-e.turn[t])*r;let u=Math.hypot(...e.turn)||1;for(let t=0;t<4;t++)e.turn[t]/=u;c[0]+=(a.x+d.x-c[0])*r,c[1]+=(a.y-a.h/2+d.y-c[1])*r,c[2]+=(d.z-c[2])*r,f=t>1.7,(n.time>d.until||i.speed>70)&&(e.rest=void 0,e.lands=!1,e.age=0,e.life=F(2.6,4),e.vel=[F(6,20),F(-46,-30),F(4,20)],e.spin=[F(-4,4),F(-4,4),F(-2,2)],i.gust(44,1.6),f=!1)}else if(e.aim!==void 0&&(e.vel[0]+=X((a.x+e.aim-c[0])*9-e.vel[0]*3,-260,260)*n.dt,e.vel[2]+=X((6-c[2])*9-e.vel[2]*3,-260,260)*n.dt),ue(e,i,n.dt),de(e)){let t=n.time+(e.aim===void 0?F(2.5,5):F(6,9));e.rest={x:X(c[0]-a.x,-a.w/2+a.r*.7,a.w/2-a.r*.7),y:-e.size*.1,z:e.size*F(.2,.4),pose:q(e),since:n.time,until:t}}let p=d?1:1-R(e.life-1,e.life,e.age);if(p<=0||c[0]<-30||c[0]>n.w+30||c[1]>n.h+30||c[1]<-60||c[2]>230)return!1;let m=p*a.alpha*R(0,.25,e.stray||e.aim!==void 0?e.age:1)*(1-R(130,220,c[2]));return _(t,c,e.turn,e.size,e.curl,e.cup,e.wide,e.seed,0,1,m),c[2]>-4&&z(a,c[0],c[1])<14&&function(e,t,n,i,a,o){let s=Math.max(t[2],0),c=M(l,n,0,i*.5,0),d=c[0],f=c[1],p=M(u,n,0,0,1),m=Math.hypot(d,f),h=i*.16;m<h&&(d=m>.01?d/m*h:h,f=m>.01?f/m*h:0),r.shade(t[0]+1+s*.2,t[1]+1.5+s*.42,d,f,i*a*(.3+.7*Math.abs(p[2])),X(.45+s*.02,0,1),!1,g(e),o/(1+s*.045))}(a,c,e.turn,e.size,e.wide,(a.ink.dark?.55:.26)*m),f?x=Math.min(x,e.rest.until):b=!0,!0}let b=!1,x=1/0;function S(e,t,r){let i=17.5*e.k*F(.85,1.12),a=e.y-e.h/2,o=J(e,[e.x+t+F(-34,10),a-F(62,100)-r*40,F(0,9)],K([0,0,0,1],F(-.6,.6),F(-1,.2),F(.2,1)),i,{lands:!0,aim:t,life:9,slow:F(34,44)});return o.vel=[F(4,20),F(16,30),0],n.push(o),o}function C(e){let t=Math.round(X(e.w/(44*e.k)*(.5+.5*e.power),2,9)),n=e.w/2-Math.max(e.r*.8,6),r=F(.3,.7)*(Math.random()<.5?-n:n);return Array.from({length:t},(i,a)=>a<t*.6?X(r+(a-t*.3+F(.1,.9))*17*e.k,-n,n):X(-r*F(0,1.4)+F(-12,12),-n,n))}return{color:`#f5a3c0`,bloom(e){let t=p(e);for(let e of t)Object.assign(e,{state:`grow`,age:e.delay,delay:0});t.length||f(e),i.gust(20,1.4)},scatter(e){let t=p(e),n=!t.length;n&&(f(e,.42),t=p(e));for(let r of t){let t=B(e,r.at);m(r,n?r.delay+r.pace*.85:.12+(t.x/e.w+.5)*.55)}i.gust(118,n?2:1.7)},settle(e){C(e).forEach((t,n)=>S(e,t,n%3*F(.3,.8))),i.gust(12,1)},retreat(e){for(let t of p(e))Object.assign(t,{state:`close`,age:0,delay:F(0,.45)})},drift(e){if(n.length>40)return;let t=14.5*e.k*F(.85,1.15),r=Math.random()<.62,a=r?e.y-e.h/2-F(14,58):e.y+F(-.3,.5)*e.h,o=J(e,[e.x-e.w/2-F(56,84),a,r?F(-6,24):-F(8,30)],K([0,0,0,1],F(-1,1),F(-1,1),F(.3,1)),t,{stray:!0,lands:r&&Math.random()<.5,life:7});o.vel=[F(26,44),F(-6,10),F(-4,8)],n.push(o),i.gust(F(40,58),3)},fit(e){for(let n of t)n.bed===e&&(n.at=Math.min(n.at,e.round*2))},pose(e,t){if(t!==`settle`){f(e);for(let t of p(e))Object.assign(t,{grown:1,delay:0})}else for(let t of C(e)){let n=S(e,t,0);n.turn=q(n),n.pos=[e.x+t,e.y-e.h/2-n.size*.1,n.size*.3],n.rest={x:t,y:-n.size*.1,z:n.size*.3,pose:n.turn,since:-1e3,until:1/0},n.age=1}},wipe(e){t=t.filter(t=>t.bed!==e),n=n.filter(t=>t.bed!==e)},draw(a,o){let s=(e?.lost&&(e.leave(),e=void 0),e||(e=on(),e.users++),e);r.reset(),b=!1,x=1/0;let c=o.every(e=>e.reduced);c||i.step(a.dt,a.time,o);let l=0;for(let e of t)v(e,o.indexOf(e.bed),a.dt)&&(b=!0),e.state===`grow`&&!e.bed.held&&!e.bed.reduced&&e.grown===1?(e.until||=a.time+5.2,a.time>e.until?Object.assign(e,{state:`close`,age:0,delay:F(0,.5)}):x=Math.min(x,e.until)):e.until=0,e.state===`close`&&!e.grown||e.state===`shed`&&e.left<.03&&e.petals.every(e=>e.gone)||(t[l++]=e);t.length=l,l=0;for(let e of n)y(e,o.indexOf(e.bed),a)&&(n[l++]=e);if(n.length=l,s.ok)s.draw(a,o,r,cn);else for(let e of o)sn(a,e,e.alpha*Math.max(0,...t.filter(t=>t.bed===e).map(e=>nt(e.grown)*e.left)));return c?1/0:b||i.speed>0&&l>0?0:Math.max(.001,x-a.time)},empty:e=>!t.length&&!n.some(t=>!e||!t.stray),clear(){t=[],n=[],i.speed=i.goal=i.left=0,e?.leave(),e=void 0}}}())},rose:function(e,t,n={}){return ie(e,t,n,function(){let e,t=[],n=[],r=!1,i=1/0,a=new tn,o=new oe,s=[0,0,0,1],c=[0,0,0,1],l=[0,0,0,1],u=[0,0,0],d=[0,0,0],f=[0,0,0],p=[0,0,0];function m(e,t,n,r,i,a,o){let s=(e.lite?7:5)*e.k,c=Math.max(2,Math.ceil(r/s)+1),l=new Float32Array(c*3),u=74*e.k;for(let r=0;r<c;r++){let i=r*s,a=B(e,t+n*i),c=o+i/u*P*(1+.12*Math.sin(i*.013+o*3)),d=(1.5+5.2*Math.sin(c))*e.k;l[r*3]=a.x+a.nx*d,l[r*3+1]=a.y+a.ny*d,l[r*3+2]=Math.cos(c)*7*e.k+.5}return{length:r,thick:i,late:a,spots:l,gap:s}}function h(e,t,n){let{spots:r}=t,i=X(n/t.gap,0,r.length/3-1.001),a=(i|0)*3,o=i%1;for(let t=0;t<3;t++)e[t]=L(r[a+t],r[a+3+t],o);return e}function g(e,t,n,r,i,a=!1){let o=h(p,t,n),s=B(e,V(e,{x:o[0],y:o[1]})),c=Math.random()<.5?-1:1,u={shoot:t,at:n,kind:r,size:i,turn:[0,0,0,1],x:0,y:0,z:0,open:0,pace:r===`rose`?F(1.25,1.7):F(.6,.95),full:1,petals:[],left:1,leaves:0,gone:!1,sway:0,swing:0,limp:F(.7,1.3),seed:F(0,P)};if(r===`rose`){let t=i*(a?F(.5,.8):F(.22,.42));u.x=s.nx*t,u.y=s.ny*t-i*.06,u.z=i*(a?.3:.42)-Math.min(o[2],0),K(u.turn,s.nx*.5+F(-.3,.3),s.ny*.42+F(-.4,.05),1),U(u.turn,u.turn,W(l,0,0,1,F(0,P))),u.petals=function(e,t,n){let r=t?7:n?12:e>13?19:14;return Array.from({length:r},(e,i)=>{let a=i/(r-1);return{angle:i*2.39996+F(-.12,.12),tilt:L(.1,1.28,a**.8)+F(-.08,.08),shut:L(.82,1.2,a),curl:L(.15,1.5,a)+F(-.12,.12),cup:L(.5,1.9,a),wide:(L(.68,.6,a)+F(-.03,.03))*(n&&!t?1.12:1),size:L(1.02,.5,a**.9)*F(.95,1.05),tone:X(a*.8+F(-.06,.1),0,.95),seed:F(0,P),leaves:0,gone:!1}})}(i,a,e.lite),u.full=a?F(.12,.3):F(.88,1)}else{let e=s.nx+-s.ny*c*F(.4,1.1),t=s.ny+s.nx*c*F(.4,1.1)-.12;K(u.turn,F(-.35,.35),F(-.6,0),1),U(u.turn,u.turn,W(l,0,0,1,Math.atan2(t,e)-Math.PI/2)),u.limp*=c}return u}function _(e,n=1){let r=V(e,e.from),i=[],a=[],{k:o,round:s,power:c}=e,l=F(0,P);for(let t of[1,-1]){let n=s/2*(t>0?1.04:.98),u=m(e,r,t,n,1.55*o,0,t>0?l:l+.6),d=m(e,r+t*9*o,t,n*F(.62,.86),1.05*o,.12,l+Math.PI+F(-.4,.4));i.push(u,d);let f=104*o/(.45+.55*c);for(let r=f*(t>0?F(.12,.3):F(.5,.75));r<n-6;r+=f*F(.72,1.25)){let t=19.5*o*F(.78,1.12);a.push(g(e,u,r,`rose`,t)),Math.random()<.55&&a.push(g(e,u,Math.min(n-2,r+t*F(1.15,1.6)),`rose`,t*F(.5,.62),!0));for(let i of[-1,1])Math.random()<.8&&a.push(g(e,u,X(r+i*t*F(.55,1),2,n),`leaf`,13.5*o*F(.85,1.2)))}for(let t of[u,d])for(let n=F(12,30)*o;n<t.length;n+=F(24,46)*o*(e.lite?1.35:1))a.push(g(e,t,n,Math.random()<.84||o<.7?`leaf`:`curl`,12*o*F(.75,1.2)))}t.push({bed:e,shoots:i,growths:a,grown:0,time:(.75+s/620)*n,state:`grow`,age:0,wait:0,until:0,hurry:n})}let v=e=>t.filter(t=>t.bed===e&&t.state!==`shed`),y=e=>e.ink.dark?er:tr;function b(e,t,n,r,i,o,s,c,l,u,d){let f=a.petals.next(),p=a.petals.data;p[f]=t[0],p[f+1]=t[1],p[f+2]=t[2],p[f+3]=r,p[f+4]=n[0],p[f+5]=n[1],p[f+6]=n[2],p[f+7]=n[3],p[f+8]=i,p[f+9]=o,p[f+10]=s,p[f+11]=c,p[f+12]=e,p[f+13]=l,p[f+14]=u,p[f+15]=d}function x(e,t,r,i,a,s){if(n.length>=220)return;let c=J(e,[t[0],t[1],Math.max(t[2],3)],[...r],i,{kind:a,slow:F(40,56),lands:Math.random()<.3,...s});o.sample(t[0],t[1],t[2]),c.vel=[o.x*.35,o.y*.35-F(6,30),F(-10,24)];let l=Math.random();l<.1?c.vel[2]+=F(60,110):l<.32&&(c.vel[2]-=F(40,90)),n.push(c)}function S(e,t,n){let{bed:r}=e,{ink:i,alpha:s}=r;e.age+=n;let c=!1,l=e.grown;if(e.state===`grow`?e.grown=Math.min(1,e.grown+n/e.time):e.age>e.wait?e.grown=Math.max(0,e.grown-n/(e.time/e.hurry*.95)):c=!0,e.grown!==l&&(c=!0),!e.grown)return c;let u=e.state===`grow`?1-(1-e.grown)**1.35:e.grown;for(let t of e.shoots){let e=t.length*X((u-t.late)/(1-t.late)),n=t.spots.length/3;if(e<=1)continue;h(p,t,0);let o=r.x+p[0],c=r.y+p[1],l=p[2],d=t.thick;for(let u=1;u<n;u++){let n=Math.min(u*t.gap,e);h(p,t,n);let f=r.x+p[0],m=r.y+p[1],g=p[2],_=1-R(0,90*r.k,e-n),v=t.thick*(.28+.72*R(0,46*r.k,e-n)),b=1-n/t.length;if(a.strand(o,c,l,d,f,m,g,v,L(.36+.08*b,.52,_),L(.4-.06*b,.6,_),L(.21,.26,_),s),u%2==0&&g>1&&a.shade(f+1+g*.25,m+1.5+g*.45,f-o,m-c,v*1.5,.8,!1,y(r),(i.dark?.5:.24)*s),o=f,c=m,l=g,d=v,n>=e)break}}for(let i of e.growths){if(i.gone&&i.kind!==`rose`)continue;let a=i.shoot.length*X((u-i.shoot.late)/(1-i.shoot.late)),l=i.open,d=e.state===`close`||e.state===`shed`&&i.left<.05?0:a>i.at+3?1:e.state===`grow`?i.open:0;if(i.open=X(i.open+X(d-i.open,-n/(i.kind===`rose`?.75:.42),n/(i.pace*e.hurry))),i.open!==l&&(c=!0),!i.open)continue;h(p,i.shoot,Math.min(i.at,a));let f=r.x+p[0]+i.x,m=r.y+p[1]+i.y;o.sample(f,m,0),i.swing+=((X(o.x/150,-1,1)*.5*Math.abs(i.limp)-i.sway)*44-i.swing*5)*n,i.sway+=i.swing*n,!o.speed&&Math.abs(i.sway)<.004&&Math.abs(i.swing)<.02&&(i.sway=i.swing=0),i.sway&&(c=!0),i.kind===`rose`?T(e,i,f,m,p[2]+i.z,t)&&(c=!0):i.kind===`curl`?C(i,f,m,p[2],s):w(e,i,f,m,p[2],t)}return c}function C(e,t,n,r,i){let o=t,s=n,c=M(d,e.turn,0,1,0),l=Math.atan2(c[1],c[0])+e.sway*.5,u=Math.sign(e.limp);for(let t=0;t<20;t++){let n=t/19;if(n>e.open)break;l+=u*(.04+.62*n*n*e.open);let c=e.size*.2*(1-.62*n),d=o+Math.cos(l)*c,f=s+Math.sin(l)*c;a.strand(o,s,r+n*3,e.size*.036*(1-.5*n),d,f,r+n*3,e.size*.036*(1-.5*n),.5,.6,.28,i),o=d,s=f}}function w(e,t,n,r,i,o){let{bed:f}=e,{alpha:p}=f,m=R(0,1,t.open),h=t.size*(.25+.75*m);if(U(s,W(l,.4,.9,.25,t.sway*1.1+(1-m)*.9*Math.sign(t.limp)),t.turn),e.state===`shed`&&t.leaves&&e.age>t.leaves){t.gone=!0,M(u,s,0,h*.8,0),x(f,[n+u[0],r+u[1],i+u[2]],s,h,1,{curl:.35,cup:.35,wide:.36,seed:t.seed,slow:F(48,60)});return}let g=M(d,s,0,h*.62,h*.06),_=n+g[0],v=r+g[1],S=i+g[2];a.strand(n,r,i,h*.05,_,v,S,h*.035,.45,.45,.24,p);for(let e=0;e<3;e++){let d=(e===0?0:e===1?.95:-.95)*m,_=h*(e===0?1.12:.86),v=e===0?1:.62;U(c,s,W(l,0,0,1,d)),U(c,c,W(l,1,0,0,L(.5,-.06+.12*Math.sin(t.seed+e),m))),M(u,c,0,_*.5,0),u[0]+=n+g[0]*v,u[1]+=r+g[1]*v,u[2]+=i+g[2]*v+e*.3,b(o,u,c,_,.45+.2*Math.sin(t.seed*2+e),L(2.2,.7,m),.37,t.seed+e*.15,1,1,p),i>-2&&a.shade(u[0]+1.5,u[1]+3,u[0]-n-g[0]*v,u[1]-r-g[1]*v,_*.3*m,.7,!1,y(f),(f.ink.dark?.4:.17)*m*p)}}function T(e,t,n,r,i,o){let{bed:f}=e,{ink:p,alpha:m}=f,h=R(0,.5,t.open),g=t.full*R(.2,1,t.open),_=t.size*(.22+.78*h)*R(0,.1,t.open);U(s,W(l,.25,.97,0,t.sway*.8),t.turn);let v=n+t.sway*t.size*.35,S=_*(.55+.45*g);a.shade(v+1.5,r+2.5+_*.16,S*.95,0,S*.9,.7,!1,y(f),(p.dark?.5:.3)*h*t.left*m),p.dark&&!f.lite&&t.full>.5&&a.shade(v,r,_*1.7,0,_*1.7,1,!0,p.base,.1*g*t.left*m);let C=M(d,s,0,0,-1);a.strand(v,r,i-_*.1,_*.13,v+C[0]*_*.3,r+C[1]*_*.3,i-_*.28,_*.08,.4,.46,.22,m),a.strand(v+C[0]*_*.3,r+C[1]*_*.3,i-_*.28,_*.06,n-t.x,r-t.y,i-t.z,_*.05,.42,.46,.24,m);let w=f.lite?3:5;for(let e=0;e<w;e++){U(c,s,W(l,0,0,1,e/w*P+.3)),U(c,c,W(l,1,0,0,L(1.15,-.3,g)));let n=_*L(.72,.62,g);M(u,c,0,n*.5,-_*.04),b(o,[v+u[0],r+u[1],i+u[2]-_*.08],c,n,L(.9,-.4,g),.8,.2,t.seed,1,1,m)}let T=0;for(let n of t.petals){if(n.gone)continue;U(c,s,W(l,0,0,1,n.angle+(1-g)*.7)),U(c,c,W(l,1,0,0,L(n.shut,n.tilt,g)));let a=_*L(.86,n.size,g),d=L(1.9,n.curl,g),p=L(1.35,n.cup,g);M(u,c,0,a*.5+_*.03,0),u[0]+=v,u[1]+=r,u[2]+=i,e.state===`shed`&&e.age>n.leaves?(n.gone=!0,x(f,u,c,Math.max(a,_*.62),2+n.tone*.5,{curl:X(d,.35,.9),cup:X(p,.4,.8),wide:n.wide*.94,seed:n.seed}),t.swing+=F(-.7,.7)):(T++,b(o,u,c,a,d,p,n.wide,n.seed,2+L(.5,n.tone,g),0,m))}return t.left=T/t.petals.length,e.state===`shed`&&T>0}function E(e,t,n){let{bed:s,pos:u,rest:p}=e;e.age+=n.dt;let m=!1;if(p){let t=n.time-p.since,r=1-Math.exp(-n.dt*9),i=Math.exp(-t*3)*Math.sin(t*10)*.28;U(c,W(l,0,0,1,i),p.pose);for(let t=0;t<4;t++)e.turn[t]+=(c[t]-e.turn[t])*r;let a=Math.hypot(...e.turn)||1;for(let t=0;t<4;t++)e.turn[t]/=a;u[0]+=(s.x+p.x-u[0])*r,u[1]+=(s.y-s.h/2+p.y-u[1])*r,u[2]+=(p.z-u[2])*r,m=t>1.7,(n.time>p.until||o.speed>70)&&(e.rest=void 0,e.lands=!1,e.aim=void 0,e.age=0,e.life=F(2.6,4),e.vel=[F(6,20),F(-46,-30),F(4,20)],e.spin=[F(-4,4),F(-4,4),F(-2,2)],o.gust(44,1.6),m=!1)}else if(e.aim!==void 0&&(e.vel[0]+=X((s.x+e.aim-u[0])*9-e.vel[0]*3,-260,260)*n.dt,e.vel[2]+=X((6-u[2])*9-e.vel[2]*3,-260,260)*n.dt),ue(e,o,n.dt),de(e)){let t=n.time+(e.aim===void 0?F(2.5,5):F(6,9));e.rest={x:X(u[0]-s.x,-s.w/2+s.r*.7,s.w/2-s.r*.7),y:-e.size*.12,z:e.size*F(.2,.4),pose:q(e),since:n.time,until:t}}let h=e.rest?1:1-R(e.life-1,e.life,e.age);if(h<=0||u[0]<-30||u[0]>n.w+30||u[1]>n.h+30||u[1]<-60||u[2]>230)return!1;let g=h*s.alpha*R(0,.25,e.stray||e.aim!==void 0?e.age:1)*(1-R(130,220,u[2]));if(b(t,u,e.turn,e.size,e.curl,e.cup,e.wide,e.seed,e.kind,1,g),u[2]>-4&&z(s,u[0],u[1])<14){let t=Math.max(u[2],0),n=M(d,e.turn,0,e.size*.5,0),r=M(f,e.turn,0,0,1),i=Math.hypot(n[0],n[1])<e.size*.16;a.shade(u[0]+1+t*.2,u[1]+1.5+t*.42,i?e.size*.16:n[0],i?0:n[1],e.size*e.wide*(.3+.7*Math.abs(r[2])),X(.45+t*.02,0,1),!1,y(s),(s.ink.dark?.55:.28)*g/(1+t*.045))}return m?i=Math.min(i,e.rest.until):r=!0,!0}function D(e,t,r){let i=Math.random()<.16,a=(i?15:18)*e.k*F(.85,1.12),o=J(e,t,K([0,0,0,1],F(-.7,.7),F(-1,.4),F(.3,1)),a,{kind:i?1:2+F(0,.45),wide:i?.37:.62,cup:F(.4,.75),curl:F(.4,.8),slow:F(36,48),...r});return n.push(o),o}function $(e){let t=Math.round(X(e.w/(46*e.k)*(.5+.5*e.power),2,8)),n=e.w/2-Math.max(e.r*.8,6),r=F(.3,.7)*(Math.random()<.5?-n:n);return Array.from({length:t},(i,a)=>a<t*.6?X(r+(a-t*.3+F(.1,.9))*19*e.k,-n,n):X(-r*F(0,1.4)+F(-12,12),-n,n))}return{color:`#f0859f`,bloom(e){let t=v(e);for(let e of t)Object.assign(e,{state:`grow`,age:0,until:0});t.length||_(e),o.gust(18,1.4)},scatter(e){let t=v(e),n=!t.length;n&&(_(e,.45),t=v(e));for(let e of t)e.state=n?`grow`:`shed`,n?e.until=-1:k(e);n||o.gust(120,1.9)},settle(e){$(e).forEach((t,n)=>{let r=D(e,[e.x+t+F(-34,10),e.y-e.h/2-F(62,100)-n%3*F(10,30),F(0,9)],{lands:!0,aim:t,life:9});r.vel=[F(4,20),F(16,30),0]}),o.gust(12,1)},retreat(e){for(let t of v(e))Object.assign(t,{state:`close`,age:0,wait:.55})},drift(e){if(n.length>40)return;let t=Math.random()<.62,r=t?e.y-e.h/2-F(14,58):e.y+F(-.3,.5)*e.h,i=D(e,[e.x-e.w/2-F(56,84),r,t?F(-6,24):-F(8,30)],{stray:!0,lands:t&&Math.random()<.5,life:7});i.vel=[F(26,44),F(-6,10),F(-4,8)],o.gust(F(42,60),3)},fit(e){for(let n of v(e)){let{grown:r,state:i,until:a,age:o}=n;t.splice(t.indexOf(n),1),_(e);let s=t.at(-1);Object.assign(s,{grown:r,state:i,until:a,age:o});for(let e of s.growths)e.open=+(r===1)}},pose(e,n){if(n!==`settle`){_(e);let n=t.at(-1);n.grown=1;for(let e of n.growths)e.open=1}else for(let t of $(e)){let n=D(e,[0,0,0],{lands:!0,aim:t});n.turn=q(n),n.pos=[e.x+t,e.y-e.h/2-n.size*.12,n.size*.3],n.rest={x:t,y:-n.size*.12,z:n.size*.3,pose:n.turn,since:-1e3,until:1/0},n.age=1}},wipe(e){t=t.filter(t=>t.bed!==e),n=n.filter(t=>t.bed!==e)},draw(s,c){let l=(e?.lost&&(e.leave(),e=void 0),e||(e=on(),e.users++),e);a.reset(),r=!1,i=1/0;let u=c.every(e=>e.reduced);u||o.step(s.dt,s.time,c);let d=0;for(let e of t){if(S(e,c.indexOf(e.bed),s.dt)&&(r=!0),e.state===`grow`&&!e.bed.reduced&&e.grown===1){let t=e.growths.every(e=>e.open===1);e.until===-1?e.growths.filter(e=>e.open>.8).length>e.growths.length*.7&&(k(e),o.gust(120,1.9)):!e.bed.held&&t&&(e.until||=s.time+5.6,s.time>e.until?Object.assign(e,{state:`close`,age:0,wait:.55}):i=Math.min(i,e.until))}(e.state===`grow`||e.grown)&&(t[d++]=e)}t.length=d,d=0;for(let e of n)E(e,c.indexOf(e.bed),s)&&(n[d++]=e);if(n.length=d,l.ok)l.draw(s,c,a,dn);else for(let e of c)sn(s,e,e.alpha*Math.max(0,...t.filter(t=>t.bed===e).map(e=>R(0,1,e.grown))));return u?1/0:r||o.speed>0&&d>0?0:Math.max(.001,i-s.time)},empty:e=>!t.length&&!n.some(t=>!e||!t.stray),clear(){t=[],n=[],o.speed=o.goal=o.left=0,e?.leave(),e=void 0}};function k(e){Object.assign(e,{state:`shed`,age:0,wait:1.75});for(let t of e.growths){let n=.12+(h(p,t.shoot,t.at)[0]/e.bed.w+.5)*.5;t.kind===`rose`?t.petals.forEach((e,r)=>e.leaves=n+r/t.petals.length*.75+F(0,.3)):t.kind===`leaf`&&Math.random()<.26&&(t.leaves=n+F(.2,1))}}}())}},O=Object.keys(rr),ir=e({__name:`Petals`,props:{triggerOn:{default:void 0},preset:{default:`bloom`},color:{default:void 0},intensity:{default:1},spread:{default:130},breeze:{default:0},hold:{type:Boolean,default:!1},engine:{default:`random`},target:{default:void 0},disabled:{type:Boolean,default:!1}},emits:[`start`,`end`],setup(e,{expose:t,emit:n}){let r=e,i=n,s=p(`root`);function l(){let e=s.value;return e?(r.target?e.querySelector(r.target):null)??(e.firstElementChild instanceof HTMLElement?e.firstElementChild:e):null}let d=E(()=>({color:r.color,intensity:r.intensity,hold:r.hold})),h=Object.fromEntries(O.map(e=>[e,m(null)])),_=Object.fromEntries(O.map(e=>[e,rr[e](h[e],l,d)])),v=E(()=>O.some(e=>_[e].active.value)),y=m(O[0]),b=!1,x;function S(e){x={x:e.clientX,y:e.clientY,at:performance.now()}}function C(e,t){if(r.disabled)return;let n=x&&performance.now()-x.at<800?x:void 0,i=t?.preset??r.preset,a=function(e){if(r.engine!==`random`)return r.engine;if(b||e===`scatter`&&_[y.value].active.value)return y.value;let t=O.filter(e=>e!==y.value);return y.value=t[Math.floor(Math.random()*t.length)],y.value}(i);i===`bloom`?b=!!(t?.hold??r.hold):i===`scatter`&&(b=!1),_[a].trigger(e??n,{preset:r.preset,...t})}function T(){b=!1;for(let e of O)_[e].release()}let D=m(!1),k;c(()=>{r.engine===`random`&&(y.value=O[Math.floor(Math.random()*O.length)]),k=new IntersectionObserver(([e])=>{D.value=!!e?.isIntersecting}),s.value&&k.observe(s.value)}),o(()=>k?.disconnect());let A=E(()=>r.engine===`random`?y.value:r.engine);return G(()=>[r.breeze,r.disabled,D.value,r.color,A.value],([e,t,n,,r])=>{for(let i of O)_[i].setBreeze(i===r&&!t&&n?e:0)}),G(()=>r.hold,e=>e||T()),G(()=>r.triggerOn,()=>C()),G(v,e=>{i(e?`start`:`end`)}),t({trigger:C,release:T}),(t,n)=>(I(),f(`span`,{ref_key:`root`,ref:s,class:`relative inline-flex`,onPointerdownCapture:S},[u(t.$slots,`default`),(I(!0),f(g,null,a($(O),t=>(I(),f(`canvas`,{key:t,ref_for:!0,ref:(e=>t=>{h[e].value=t instanceof HTMLCanvasElement?t:null})(t),"data-engine":t,width:`0`,height:`0`,"aria-hidden":`true`,class:`pointer-events-none absolute z-10`,style:w({inset:`-${e.spread}px`,width:`calc(100% + ${e.spread*2}px)`,height:`calc(100% + ${e.spread*2}px)`})},null,12,nr))),128))],544))}}),ar={class:`grid h-full place-items-center`},or=e({__name:`Blossom`,setup(e,{expose:t}){let n=m(!1),r=p(`fx`);return t({play:function(){n.value=!n.value,r.value?.trigger(void 0,{preset:n.value?`bloom`:`scatter`})}}),(e,t)=>(I(),f(`div`,ar,[y(ir,{ref_key:`fx`,ref:r,hold:``,engine:`blossom`,intensity:1.2},{default:i(()=>[...t[0]||=[d(`div`,{class:`flex h-34 w-52 flex-col justify-between rounded-2xl bg-[#235443] p-4 text-white shadow-xl shadow-black/20`},[d(`p`,{class:`text-3xl/none font-semibold tracking-tight`},[s(` Thank`),d(`br`),s(`you `)]),d(`p`,{class:`text-xs text-white/70`},` From Jonas `)],-1)]]),_:1},512)]))}});export{or as default};