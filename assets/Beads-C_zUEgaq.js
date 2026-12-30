import{$,A as e,F as dt,G as r,I as i,K as a,N as o,P as s,Q as c,R as l,S as u,T as d,W as f,X,a as m,c as h,d as g,et as _,i as v,k as y,l as b,o as x,r as ee,s as S,tt as C,u as te,x as ne}from"./index-ZbnSUCXA.js";var re=Math.PI*2,w=(e,t=0,n=1)=>e<t?t:e>n?n:e,T=(e,t,n)=>e+(t-e)*n,E=(e,t,n)=>{let r=w((n-e)/(t-e));return r*r*(3-2*r)},D=(e,t,n)=>t+e()*(n-t);function O(e,t,n,r,i){let a=Math.abs(e)-n+i,o=Math.abs(t)-r+i;return Math.hypot(Math.max(a,0),Math.max(o,0))+Math.min(Math.max(a,o),0)-i}var k=230,ie=class{nx=2;ny=2;cell=4;slopes=new Float32Array(12288);turn=0;awake=!1;h=new Float32Array(6144);v=new Float32Array(6144);w=0;tall=0;resize(e,t){Math.abs(e-this.w)<.5&&Math.abs(t-this.tall)<.5||(this.w=e,this.tall=t,this.cell=Math.max(3,e/96,t/64),this.nx=w(Math.round(e/this.cell),2,96),this.ny=w(Math.round(t/this.cell),2,64),this.clear())}clear(){this.h.fill(0),this.v.fill(0),this.slopes.fill(0),this.turn++,this.awake=!1}push(e,t,n,r){let{nx:i,ny:a,cell:o,v:s}=this,c=Math.max(n,o)/o,l=e/o-.5,u=t/o-.5;for(let e=Math.max(0,Math.floor(u-c*2.5));e<Math.min(a,u+c*2.5);e++)for(let t=Math.max(0,Math.floor(l-c*2.5));t<Math.min(i,l+c*2.5);t++)s[e*i+t]+=r*Math.exp(-((t-l)**2+(e-u)**2)/(c*c));this.awake=!0}step(e){if(!this.awake)return;let{nx:t,ny:n,cell:r,h:i,v:a,slopes:o}=this,s=Math.max(1,Math.ceil(e*k/r/.6)),c=e/s,l=(k/r)**2*c,u=Math.exp(-9*c),d=0;for(let e=0;e<s;e++){for(let e=0;e<n;e++){let r=e?-t:0,o=e<n-1?t:0;for(let n=0;n<t;n++){let s=e*t+n,c=i[s];a[s]=(a[s]+(i[s+r]+i[s+o]+i[n?s-1:s]+i[n<t-1?s+1:s]-4*c)*l)*u}}let e=0;for(let r=0;r<t*n;r++)e+=i[r]+=a[r]*c;e/=t*n;for(let r=0;r<t*n;r++)i[r]-=e}for(let e=0;e<n;e++)for(let a=0;a<t;a++){let s=e*t+a,c=(i[e*t+Math.min(t-1,a+1)]-i[e*t+Math.max(0,a-1)])/(2*r),l=(i[Math.min(n-1,e+1)*t+a]-i[Math.max(0,e-1)*t+a])/(2*r);o[s*2]=c,o[s*2+1]=l,d=Math.max(d,Math.abs(c),Math.abs(l))}this.turn++,d<.005&&this.clear()}},A=16,j=`#version 300 es
uniform vec4 uView;
/** A tile as a part of the canvas, and the beads that count in it */
layout(location = 0) in vec4 aTile;
layout(location = 1) in uvec4 aNear;
out vec2 p;
flat out uvec4 near_;
void main() {
  vec2 c = aTile.xy + vec2(gl_VertexID & 1, gl_VertexID >> 1) * aTile.zw;
  near_ = aNear;
  p = c * uView.xy - uView.zw;
  gl_Position = vec4(c.x * 2. - 1., 1. - c.y * 2., 0., 1.);
}`,M=`#version 300 es
precision highp float;
precision highp int;
in vec2 p;
flat in uvec4 near_;
out vec4 color;
uniform vec4 uBox, uBead[48], uForm[48], uCalm[6], uGrid;
uniform vec3 uUp, uLow, uBed;
uniform vec3 uLook;
uniform vec4 uState;
uniform vec2 uDrift;
uniform float uDensity, uTime, uInk, uNeck;
uniform sampler2D uWaves;

const vec3 EYE = vec3(.2126, .7152, .0722);

/** 1 at the low end, 0 at the high end */
float fall(float from, float to, float x) { return 1. - smoothstep(to, from, x); }

/** Direction and distance to the outline of the control */
vec3 outline(vec2 q, float r) {
  vec2 a = abs(q) - uBox.xy + r;
  vec2 m = max(a, 0.);
  float l = length(m);
  vec2 g = l > 0. ? m / l : (a.x > a.y ? vec2(1., 0.) : vec2(0., 1.));
  return vec3(g * sign(q), l + min(max(a.x, a.y), 0.) - r);
}

float lamp(vec3 r, vec3 at, vec3 across, vec2 size, float soft) {
  float k = dot(r, at);
  if (k < .12) return 0.;
  vec3 up = cross(at, across);
  vec2 q = abs(vec2(dot(r, across), dot(r, up)) / k) - size;
  float d = length(max(q, 0.)) + min(max(q.x, q.y), 0.);
  return 1. - smoothstep(-soft, soft, d);
}

/** What the metal mirrors in a direction: light from above and light from below, each with its own hue */
vec2 studio(vec3 r, float soft) {
  float sky = uLook.x, page = uState.x;
  float high = -r.y * .86 - r.x * .42;
  // The ceiling ends in dark walls, sooner on the near side
  float roof = smoothstep(.34 - soft * .5, .74 + soft * .5, r.z + .2 * high);
  // Straight above hangs a wide window with a dark beam under it: what a flat skin shows
  float over = r.y + r.x * .3 + .05 * sin(r.x * 9.);
  float panes = mix(mix(.5, .3, fall(.45, .25, sky)), 1.42, fall(.05 + soft, -.05 - soft, over));
  panes = mix(panes, .92, smoothstep(.1, .3 + soft, over));
  float roofed = sky * mix(panes, mix(.74, 1.2, smoothstep(-.5, .5, high)), fall(.93, .7, r.z)) * roof;
  // The deeper colour lies in the shadows; a dark liquid glows in it and keeps the lighter one for its top light
  float beam = smoothstep(-.04 - soft, .06 + soft, over);
  float deep = mix(.62 * beam, .93 - .42 * fall(0., -.26, over), fall(.45, .25, sky));
  float up = roofed * (1. - deep) + 1.75 * lamp(r, normalize(vec3(-.36, -.72, .6)), normalize(vec3(.6, 0., .36)), vec2(.5, .19), .035 + soft);
  float low = roofed * deep * mix(1.15, 1.5, fall(.45, .25, sky)) + 1.15 * lamp(r, normalize(vec3(.42, .74, .52)), normalize(vec3(.52, 0., -.42)), vec2(.62, .055), .03 + soft * .8);
  // Bright horizon behind, dim in front
  float h = (r.z + .12) / (.12 + soft * .6);
  float rim = exp(-h * h) * mix(.16, 1.05, smoothstep(-.75, .7, high));
  up += rim * .7;
  low += rim * .5;
  // The page itself, darker close to where the metal touches it
  low += page * smoothstep(-1.02, -.3, r.z) * fall(.05, -.25, r.z) * .62;
  return vec2(up + .012, low + .012);
}

/** Light left by a film of oil, for how far it travels through it */
vec3 oil(float path) {
  vec3 wave = vec3(610., 540., 455.), blur = path * vec3(200., 190., 175.) / (wave * wave);
  return .5 - .5 * exp(-blur * blur * 2.) * cos(6.28319 * path / wave);
}

vec3 guard(vec3 c, float at) {
  float l = dot(c, EYE);
  vec3 kept = c;
  if (uInk > 0.) kept = c + max(0., .235 - l) * uBed / max(dot(uBed, EYE), .02);
  else {
    float knee = .1, top = .155;
    if (l > knee) kept = c * (knee + (top - knee) * (1. - exp(-(l - knee) / (top - knee)))) / l;
  }
  return mix(c, kept, at);
}

vec3 encode(vec3 c) {
  c = clamp(c, 0., 1.);
  return mix(c * 12.92, 1.055 * pow(c, vec3(1. / 2.4)) - .055, step(.0031308, c));
}

float hash(vec2 q) { return fract(sin(dot(q, vec2(12.9898, 78.233))) * 43758.5453); }

void main() {
  float cap = uBox.w, k = uNeck;
  vec3 box = outline(p, uBox.z);
  float d = box.z, w = cap, e = 2.1, whole = 1.;
  // Further in, liquid rounds a tight corner off
  vec2 g = outline(p, min(min(uBox.x, uBox.y), max(uBox.z, cap * 1.15))).xy;

  if (near_.x > 0u) {
    float sum = 0., slack = 0., wide = 0., bend = 0., flat_ = 0.;
    vec2 lean = vec2(0.);
    for (int n = 0; n < ${A}; n++) {
      int i = int(near_[n / 4] >> (n % 4 * 8) & 255u) - 1;
      if (i < 0) break;
      vec4 b = uBead[i], f = uForm[i];
      vec2 q = p - b.xy;
      float along = dot(q, f.xy);
      vec2 side = q - f.xy * along;
      float s = b.w;
      q = f.xy * along / s + side * sqrt(s);
      float l = length(q) + 1e-4;
      float a = exp(clamp((b.z - l) / k, -40., 40.));
      sum += a;
      lean += a * (f.xy * along / (s * s) + side * s) / l;
      slack += a * f.w;
      float r = min(b.z, cap);
      wide += a * mix(r, cap, f.z);
      bend += a * mix(1. + .5 * smoothstep(cap * .8, cap * 1.5, b.z), 2.1, f.z);
      flat_ += a * f.z;
    }
    float all = -k * log(max(sum, 1e-30));
    float in_ = 1. / max(sum, 1e-30);
    float held = box.z - slack * in_;
    whole = flat_ * in_;
    float km = mix(13., 3., whole * whole);
    float h = clamp(.5 + .5 * (all - held) / km, 0., 1.);
    d = mix(held, all, h) + km * h * (1. - h);
    g = mix(g, lean * in_, h);
    w = mix(cap, wide * in_, h);
    e = mix(2.1, bend * in_, h);
  }

  // The rounded edge is not equally wide all round
  w *= 1. + .2 * whole * sin(p.x * .027 + p.y * .051 + uTime * .19);

  float cover = clamp(.5 - d * uDensity, 0., 1.);
  float text = 0.;
  for (int i = 0; i < 6; i++) {
    vec4 c = uCalm[i];
    if (c.z <= c.x) break;
    vec2 q = max(max(c.xy - p, p - c.zw), 0.);
    text = max(text, 1. - smoothstep(1., 22., length(q)));
  }

  float shade = 0., under = 0.;
  vec3 dish = vec3(0.);
  if (cover < 1.) {
    // Contact shadow, a little below the metal
    float near = max(d - g.y * 2.5, 0.);
    shade = uState.y * exp(-near / max(w * .26, .8)) * mix(.45, 1., smoothstep(-1., .6, g.y)) * fall(14., 5., d);

    // The dish the metal lies in: satin, in shade under its upper edge and lit at the lower one
    float lip = exp(min(box.z, 0.) / 2.2) * uState.z;
    dish = uBed * (.9 + .3 * smoothstep(-1., 1., p.y / uBox.y) - .1 * p.x / uBox.x);
    dish *= 1. - .62 * exp(min(box.z, 0.) / 6.) * fall(.4, -.7, box.y);
    dish += (uBed + .06) * .7 * lip * smoothstep(.3, 1., box.y);
    dish *= 1. - .5 * exp(-max(d, 0.) / max(w * .3, 1.));
    dish = guard(dish, text);
    under = uState.z * clamp(.5 - (box.z + .8) * uDensity, 0., 1.);
  }

  vec3 metal = vec3(0.);
  if (cover > 0.) {
    float u = clamp(-d / w, 0., 1.);
    vec2 n = g * pow(1. - u, e) * .985;
    vec2 cell = (p + uBox.xy) / uGrid.z;
    vec2 wave = texture(uWaves, clamp(cell, vec2(.5), uGrid.xy - .5) / vec2(96., 64.)).xy;
    // Never quite flat: long swells that hardly move
    float t = uTime;
    wave += .034 * vec2(sin(p.x * .027 + p.y * .031 + t * .31), cos(p.x * .036 - p.y * .029 + t * .27) + .5 * sin(p.x * .071 + t * .4));
    n -= wave * whole;
    float l = length(n);
    n *= min(1., .992 / max(l, 1e-4));
    float nz = sqrt(1. - dot(n, n));
    float soft = min(.45, length(fwidth(n)) * .9);
    vec3 r = vec3(2. * nz * n, 2. * nz * nz - 1.);
    // The eye is close, so even a flat skin mirrors a sweep of the room
    r = normalize(r + vec3(p * vec2(.0022, .0062) * whole + uDrift, 0.));
    vec2 light = studio(r, soft);
    light = mix(uLook.x * vec2(.42, .2), light, uLook.z);
    float graze = pow(1. - nz, 5.);
    vec3 up = mix(uUp, vec3(1.), graze * .75), low = mix(uLow, vec3(1.), graze * .5);
    if (uLook.y > 0.) {
      float swirl = sin(p.x * .034 + 1.6 * sin(p.y * .05 + t * .11) + t * .13) + .6 * sin(p.y * .07 - p.x * .019 - t * .09);
      vec3 film = oil((560. + 95. * swirl) * (.42 + .58 * nz) + 120. * r.x - 90. * r.y);
      film = pow(film, vec3(1.35)) * 1.5;
      up = mix(up, film, uLook.y);
      low = mix(low, film, uLook.y);
    }
    metal = up * light.x + low * light.y;
    // The brightest lamps bleach the colour, as on film
    float peak = max(metal.r, max(metal.g, metal.b));
    metal += max(peak - .85, 0.) * .42;
    metal *= 1. + uState.w;
    metal = guard(metal, text);
  }

  float a = 1. - (1. - shade) * (1. - under);
  vec3 c = encode(dish) * under;
  c = c * (1. - cover) + encode(metal) * cover;
  a = a * (1. - cover) + cover;
  c += (hash(gl_FragCoord.xy) - .5) / 255. * a;
  color = vec4(clamp(c, 0., a), a);
}`,N=28,ae=class{cv=document.createElement(`canvas`);gl=this.cv.getContext(`webgl2`,{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1});at;program;failed=!1;tiles;most=new Float32Array(48);sent;turn=0;users=0;get lost(){return!!this.gl?.isContextLost()}get ok(){return!!this.gl&&!this.failed&&!this.lost}open(e){let t=e.createProgram();for(let[n,r]of[[e.VERTEX_SHADER,j],[e.FRAGMENT_SHADER,M]]){let i=e.createShader(n);e.shaderSource(i,r),e.compileShader(i),e.attachShader(t,i)}if(e.linkProgram(t),!e.getProgramParameter(t,e.LINK_STATUS)){this.failed=!0;return}let n={},r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<r;i++){let r=e.getActiveUniform(t,i).name;n[r.replace(`[0]`,``)]=e.getUniformLocation(t,r)}e.bindTexture(e.TEXTURE_2D,e.createTexture()),e.texStorage2D(e.TEXTURE_2D,1,e.RG16F,96,64);for(let t of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T])e.texParameteri(e.TEXTURE_2D,t,e.CLAMP_TO_EDGE);for(let t of[e.TEXTURE_MIN_FILTER,e.TEXTURE_MAG_FILTER])e.texParameteri(e.TEXTURE_2D,t,e.LINEAR);e.useProgram(t),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer());for(let t of[0,1])e.enableVertexAttribArray(t),e.vertexAttribDivisor(t,1);return e.vertexAttribPointer(0,4,e.FLOAT,!1,32,0),e.vertexAttribIPointer(1,4,e.UNSIGNED_INT,32,16),this.program=t,n}cut(e){let{box:t,beads:n,forms:r,count:i,neck:a,w:o,h:s}=e,c=i?Math.ceil(o/N):1,l=i?Math.ceil(s/N):1;(!this.tiles||this.tiles.byteLength<c*l*32)&&(this.tiles=new ArrayBuffer(c*l*32));let u=new Float32Array(this.tiles),d=new Uint8Array(this.tiles),f=o/c,X=s/l,m=Math.hypot(f,X)/2,{most:h}=this,g=0;for(let e=0;e<l;e++)for(let o=0;o<c;o++){let s=(o+.5)*f-t.x,_=(e+.5)*X-t.y,v=-1/0,y=-1/0;for(let e=0;e<i;e++){let t=e*4,i=s-n[t],a=_-n[t+1],o=n[t+3],c=Math.sqrt(o),l=(i*r[t]+a*r[t+1])/o,u=(i*r[t+1]-a*r[t])*c,d=m*Math.max(1/o,c),f=n[t+2]-Math.sqrt(l*l+u*u);h[e]=f+d,f-d>v&&(v=f-d),f+d>y&&(y=f+d)}if(i&&y+a*Math.log(i)<-14&&O(s,_,t.hw,t.hh,t.r)-m>1)continue;u[g*8]=o/c,u[g*8+1]=e/l,u[g*8+2]=1/c,u[g*8+3]=1/l;let b=g++*32+16;d.fill(0,b,b+A);for(let e=0;e<i&&e<A;e++){let t=0;for(let e=1;e<i;e++)h[e]>h[t]&&(t=e);if(h[t]<v-a*8)break;d[b+e]=t+1,h[t]=-1/0}}return g}draw(e){if(!this.ok)return!1;let t=this.gl;this.at??=this.open(t);let n=this.at;if(!n||!this.program)return!1;let{width:r,height:i}=e.ctx.canvas;this.cv.width<r&&(this.cv.width=r),this.cv.height<i&&(this.cv.height=i),t.viewport(0,0,r,i);let{box:a,look:o,waves:s}=e;t.uniform4f(n.uView,e.w,e.h,a.x,a.y),t.uniform4f(n.uBox,a.hw,a.hh,a.r,e.edge),t.uniform3f(n.uUp,...o.up),t.uniform3f(n.uLow,...o.low),t.uniform3f(n.uBed,...o.bed),t.uniform3f(n.uLook,o.sky,o.oil,e.contrast),t.uniform4f(n.uState,e.dark?.06:.85,e.dark?.55:.34,e.dish,e.flash),t.uniform2f(n.uDrift,...e.drift),t.uniform1f(n.uDensity,e.density),t.uniform1f(n.uTime,e.time),t.uniform1f(n.uInk,e.ink),t.uniform1f(n.uNeck,e.neck),e.count&&(t.uniform4fv(n.uBead,e.beads,0,e.count*4),t.uniform4fv(n.uForm,e.forms,0,e.count*4)),t.uniform4fv(n.uCalm,e.calm),t.uniform4f(n.uGrid,s.nx,s.ny,s.cell,0),(this.sent!==s||this.turn!==s.turn)&&(t.texSubImage2D(t.TEXTURE_2D,0,0,0,s.nx,s.ny,t.RG,t.FLOAT,s.slopes,0),this.sent=s,this.turn=s.turn);let c=this.cut(e);return t.bufferData(t.ARRAY_BUFFER,new Uint8Array(this.tiles,0,c*32),t.STREAM_DRAW),t.clear(t.COLOR_BUFFER_BIT),t.drawArraysInstanced(t.TRIANGLE_STRIP,0,4,c),e.ctx.clearRect(0,0,r,i),e.ctx.drawImage(this.cv,0,this.cv.height-i,r,i,0,0,r,i),!0}leave(){this.users--,this.users||(this.cv.width=this.cv.height=1)}},P;function oe(){return(!P||!P.ok&&!P.users||P.lost)&&(P=new ae),P.users++,P}var F=3.6,I=7.5,se=.45;function L(e,t){let n=2.0944*t**3;return e<n?Math.cbrt(e/2.0944):Math.sqrt((e-n)/(Math.PI*t*.8)+t*t)}function R(e,t,{hw:n,hh:r,r:i}){return[(O(e+1.5,t,n,r,i)-O(e-1.5,t,n,r,i))/3,(O(e,t+1.5,n,r,i)-O(e,t-1.5,n,r,i))/3]}var ce=class{beads=new Float32Array(192);forms=new Float32Array(192);list=[];time=0;closed=1;calm={count:0,near:0,far:0,back:0,close:0};gathering=!1;need=1;get busy(){return this.list.length>0}clear(){this.list.length=0}shift(e,t,n,r){for(let i of this.list)i.x+=e,i.y+=t,i.hx*=n,i.hy*=r;this.need*=(n*r)**.75}inside(e,t,n,r){return O(t,n,e.hw,e.hh,e.r)<-r}cut(e,t,n){let r=4*e.hw*e.hh-(4-Math.PI)*e.r*e.r,i=Math.round(w(t.count*(r/8e3)**.55,8,48*.7)),a=[];for(let t=0;t<i;t++){let t={x:0,y:0,m:1},r=-1;for(let i=0;i<14;i++){let i=D(n,-e.hw,e.hw),o=D(n,-e.hh,e.hh);if(!this.inside(e,i,o,Math.min(e.hw,e.hh)*.22))continue;let s=Math.min(1e6,...a.map(e=>(e.x-i)**2+(e.y-o)**2));s>r&&([t,r]=[{x:i,y:o,m:1},s])}a.push(t)}for(let e of a)e.m=.13+2.8*n()**3;let o=a.reduce((e,t)=>e+t.m,0);for(let e of a)e.m*=r*F/o;return a}add(e,t){if(this.list.length>=48)return;let n={x:0,y:0,vx:0,vy:0,hx:0,hy:0,mass:1,r:1,flat:0,cover:0,reach:0,wait:0,dx:0,dy:0,far:0,beat:0,since:9,ax:1,ay:0,into:void 0,small:!1,landed:!1,...e};n.r=L(n.mass,t),this.list.push(n)}measure(e,t=!0){let n=this.list.filter(e=>!e.small&&!e.into);if(t)for(let t of n){let n=Math.min(t.r+1,Math.min(e.hw,e.hh)*.92),r=Math.max(1,e.r-n),i=e.hw-n,a=e.hh-n,[o,s]=R(t.hx,t.hy,e),c=O(t.hx,t.hy,i,a,Math.min(r,i,a));c>0&&(t.hx=w(t.hx-o*c,-i,i),t.hy=w(t.hy-s*c,-a,a))}for(let e of n)e.reach=e.r*.6;let r=Math.max(3,Math.sqrt(e.hw*e.hh)/14);for(let t=-e.hh;t<=e.hh;t+=r)for(let i=-e.hw;i<=e.hw;i+=r){if(!this.inside(e,i,t,-2))continue;let a,o=1/0;for(let e of n){let n=(e.hx-i)**2+(e.hy-t)**2;n<o&&([a,o]=[e,n])}a&&(a.reach=Math.max(a.reach,Math.sqrt(o)+r*.8+5))}}aim(e,t,n,r,i,a){let o=e.x-r.x,s=e.y-r.y,c=Math.hypot(o,s)||1;o/=c,s/=c;let[l,u]=R(e.x,e.y,t);o+=l+D(a,-.65,.65),s+=u+D(a,-.65,.65);let d=Math.hypot(o,s)||1;e.dx=o/d,e.dy=s/d;let f=0;for(;f<400&&O(e.x+e.dx*f,e.y+e.dy*f,t.hw,t.hh,t.r)<0;)f+=3;let X=T(n.near,n.far,a()**1.5)*w(1.25-e.r/(t.edge*2.2),.5,1.2),m=e.r+1.5,h=w(e.x+e.dx*(f+X),Math.min(0,i.l+m),Math.max(0,i.r-m)),g=w(e.y+e.dy*(f+X),Math.min(0,i.t+m),Math.max(0,i.b-m));e.far=Math.hypot(h-e.x,g-e.y),e.far>.5&&(e.dx=(h-e.x)/e.far,e.dy=(g-e.y)/e.far)}burst(e,t,n,r,i){let a=this.busy;if(this.calm=t,this.time=0,this.need=1,this.gathering=!1,!a){for(let{x:n,y:r,m:a}of this.cut(e,t,i))this.add({x:n,y:r,hx:n,hy:r,mass:a,flat:1},e.edge);let n=this.list.length;this.measure(e,!1);for(let t=0;t<n*.55;t++){let t=this.list[Math.floor(i()*n)],r=this.list[Math.floor(i()*n)];if(t===r||Math.hypot(t.x-r.x,t.y-r.y)>e.edge*3.2)continue;let a=2.0944*D(i,1.7,3.4)**3;this.add({x:(t.x+r.x)/2,y:(t.y+r.y)/2,hx:t.x,hy:t.y,mass:a,flat:1,small:!0},e.edge)}for(let e of this.list)e.cover=e.reach}for(let a of this.list)a.landed=!1,a.wait=Math.hypot(a.x-n.x,a.y-n.y)/1150+i()*.02,this.aim(a,e,t,n,r,i)}gather(e,t,n,r){this.clear(),this.calm={...t,back:0,close:1.05},this.time=0,this.need=1,this.gathering=!0;for(let{x:i,y:a,m:o}of this.cut(e,t,r)){let s={x:i,y:a,hx:i,hy:a,mass:o};this.add(s,e.edge);let c=this.list.at(-1);this.aim(c,e,{...t,near:t.near+8,far:t.far*1.35},{x:0,y:0},n,r),c.x+=c.dx*c.far,c.y+=c.dy*c.far,c.wait=.08+.26*r()}this.measure(e);for(let e of this.list)e.cover=e.reach}step(e,t,n){if(!this.busy)return!1;let{list:r,calm:i,gathering:a}=this;this.time+=e;let o=this.time;!a&&o>i.back&&o-e<=i.back&&this.measure(t);let s=o>i.close-.28;if(this.need!==1&&o>i.back&&o<i.back+se){let n=this.need**(e/se);for(let e of r)e.mass*=n,e.r=L(e.mass,t.edge)}let c=Math.max(1,Math.ceil(e/.006)),l=e/c;for(let e=0;e<c;e++){for(let e of r){if(e.since+=l,e.beat*=Math.exp(-l*8),e.wait>0){e.wait-=l,e.wait<=0&&!a&&(e.vx+=e.dx*e.far*I,e.vy+=e.dy*e.far*I,e.beat=.13,e.since=0,e.ax=e.dx,e.ay=e.dy);continue}let t=a?E(-.05,.45,o-.1):E(i.back,i.back+.3,o);if(t>0){let n=T(0,s?24:12.5,t);e.vx+=((e.hx-e.x)*n*n-e.vx*2*n)*l,e.vy+=((e.hy-e.y)*n*n-e.vy*2*n)*l}let r=Math.exp(-l*I*(1-t));e.vx*=r,e.vy*=r,e.x+=e.vx*l,e.y+=e.vy*l;let c=Math.hypot(e.hx-e.x,e.hy-e.y);t>.3&&!e.into&&(c<e.r*.3+1.5||e.landed||s)?(e.landed||(e.landed=!0,n(e)),e.flat=Math.min(1,e.flat+l/.27)):e.landed||(e.flat=Math.max(0,e.flat-l/.13)),e.cover+=(e.reach-e.cover)*(1-Math.exp(-l*22))}(a||o>i.back)&&this.meet(l,t)}return r.some(e=>e.flat<1&&!e.small&&!e.into)||o<i.back?!1:(this.clear(),!0)}meet(e,t){let{list:n}=this,r=!1;for(let t=0;t<n.length;t++){let i=n[t];if(!(i.into||i.flat>.05||i.wait>0))for(let a=t+1;a<n.length;a++){let t=n[a];if(t.into||t.flat>.05||t.wait>0)continue;let o=t.x-i.x,s=t.y-i.y,c=Math.hypot(o,s)||1,l=c-i.r-t.r;if(l>5)continue;if(l<1.5){let[e,n]=i.mass>t.mass?[i,t]:[t,i];n.into=e;let a=n.mass/(e.mass+n.mass);if(e.hx=T(e.hx,n.hx,n.small?0:a),e.hy=T(e.hy,n.hy,n.small?0:a),e.beat=.16*Math.sqrt(a*2),e.since=0,e.ax=o/c,e.ay=s/c,r=!0,n===i)break;continue}let u=2600*(1-l/5)*e/(i.mass+t.mass);i.vx+=o/c*u*t.mass,i.vy+=s/c*u*t.mass,t.vx-=o/c*u*i.mass,t.vy-=s/c*u*i.mass}}for(let r=n.length-1;r>=0;r--){let i=n[r],a=i.into;if(!a)continue;for(;a.into;)a=a.into;i.into=a;let o=Math.min(i.mass,(i.mass*16+900)*e),s=o/(a.mass+o);a.x+=(i.x-a.x)*s,a.y+=(i.y-a.y)*s,a.mass+=o,i.mass-=o;let c=1-Math.exp(-e*20);i.x+=(a.x-i.x)*c,i.y+=(a.y-i.y)*c,i.vx=a.vx,i.vy=a.vy,a.r=L(a.mass,t.edge),i.r=L(i.mass,t.edge),i.mass<6&&(a.mass+=i.mass,n.splice(r,1))}r&&this.measure(t)}show(e){let{list:t,beads:n,forms:r,gathering:i,time:a}=this,o=0;t.forEach((t,s)=>{let c=t.flat*t.flat*(3-2*t.flat),l=i?E(0,.2,a):1,u=Math.hypot(t.vx,t.vy),d=t.beat*Math.cos(t.since*re*w(70/Math.max(t.r,2),5,14)),f=Math.min(.14,u/2600),X=f>Math.abs(d),m=T(t.r*l,t.small?t.r:t.cover,c),h=Math.max(0,O(t.x,t.y,e.hw,e.hh,e.r)+t.r+8);n[s*4]=t.x,n[s*4+1]=t.y,n[s*4+2]=m,n[s*4+3]=1+(X?f:d)*(1-c),r[s*4]=X?t.vx/u:t.ax,r[s*4+1]=X?t.vy/u:t.ay,r[s*4+2]=c,r[s*4+3]=h*(1-c),o+=t.small?0:c*t.cover*t.cover});let s=t.reduce((e,t)=>e+(t.small?0:t.cover*t.cover),0);return this.closed=s?o/s:1,t.length}},t=(e,t,n)=>`linear-gradient(160deg, ${e} 8%, ${t} 38%, ${n} 56%, ${t} 74%, ${e} 100%)`,le=[{name:`mercury`,label:`Mercury`,tint:[`#f1f4fa`,`#ccd5e4`],sky:.6,ink:`dark`,swatch:t(`#ffffff`,`#c3cad5`,`#5d6470`)},{name:`gold`,label:`Gold`,tint:[`#ffd07c`,`#f0962c`],sky:.66,ink:`dark`,swatch:t(`#fff0c2`,`#eab756`,`#8a5615`)},{name:`copper`,label:`Copper`,tint:[`#ffb08a`,`#dd6231`],sky:.74,ink:`dark`,swatch:t(`#ffdcc8`,`#e08a5f`,`#7c3517`)},{name:`rose`,label:`Rose`,tint:[`#ffc8c4`,`#ec8a9e`],sky:.68,ink:`dark`,swatch:t(`#fff0ee`,`#eeb0b1`,`#97505c`)},{name:`petrol`,label:`Petrol`,tint:[`#b9c4ff`,`#8fe0d0`],sky:.2,oil:1,ink:`light`,swatch:`linear-gradient(150deg, #6fd8c4 4%, #3f63c8 34%, #251a52 54%, #a8489a 76%, #e2b45c 100%)`},{name:`lagoon`,label:`Lagoon`,tint:[`#4be3e6`,`#2a78f5`],sky:.3,ink:`light`,swatch:t(`#9af4ee`,`#1f8fd6`,`#0b2f7a`)},{name:`violet`,label:`Violet`,tint:[`#c3a0ff`,`#7c3df0`],sky:.34,ink:`light`,swatch:t(`#e3d2ff`,`#8a55ec`,`#33127c`)},{name:`emerald`,label:`Emerald`,tint:[`#5cecb0`,`#0c9c78`],sky:.25,ink:`light`,swatch:t(`#b0f7d6`,`#1aa478`,`#054433`)},{name:`ember`,label:`Ember`,tint:[`#ff7a35`,`#e6141c`],sky:.38,ink:`light`,swatch:t(`#ffcf8f`,`#e4532a`,`#6a0d10`)},{name:`ink`,label:`Ink`,tint:[`#b4bdd0`,`#6d7890`],sky:.045,ink:`light`,swatch:t(`#aeb6c6`,`#3a3f4b`,`#08090c`)}],ue=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4,B=([e,t,n])=>.2126*e+.7152*t+.0722*n,de=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)/255);function et(e,t,n,r,i){let a=e.map(ue),o=t.map(ue),s=a.map((e,t)=>(e+o[t])/2),c=(i===`dark`?.265:.055)/Math.max(B(s),.02);return{up:a,low:o,bed:s.map(e=>Math.min(1,e*c)),sky:n,oil:r}}var tt=new Map;function nt(e,t){let n=document.createElement(`span`);if(n.hidden=!0,n.style.color=t,!n.style.color)return;(e.parentElement??e).append(n);let r=getComputedStyle(n).color;n.remove();let i=document.createElement(`canvas`);i.width=i.height=1;let a=i.getContext(`2d`,{willReadFrequently:!0});if(!a)return;a.fillStyle=r,a.fillRect(0,0,1,1);let[o,s,c,l]=a.getImageData(0,0,1,1).data;return l?[o/255,s/255,c/255]:void 0}function rt(e){if(!getComputedStyle(e).getPropertyValue(`--ui-bg`).trim())return matchMedia(`(prefers-color-scheme: dark)`).matches;let t=nt(e,`var(--ui-bg)`);return!!t&&B(t)<.5}var V=(e,t=1)=>`rgb(${e.map(e=>Math.round(255*w(e*t)**(1/2.2))).join(` `)})`;function it({look:e,ink:t}){let{up:n,low:r,bed:i,sky:a}=e,o=V(t===`dark`?n:i,t===`dark`?Math.max(a,.5):2.4),s=V(i,t===`dark`?1.05:.7);return`linear-gradient(174deg, ${V(n,.95)} 0, ${V(n,.7)} 7%, ${o} 12%, ${o} 44%, ${s} 60%, ${s} 74%, ${o} 93%, ${V(r,.8)} 100%)`}var at={needs:[`webgl2`],without:`lighter`,slow:`lighter`},ot={calm:{count:14,near:-4,far:42,back:.36,close:1.16,spread:56},light:{count:10,near:-3,far:17,back:.18,close:.74,spread:30},grand:{count:26,near:0,far:96,back:.5,close:1.35,spread:112}},st=15,ct=.3,lt={density:2,creep:20,gap:5},ut={density:1.4,creep:15,gap:12};function H(e,t,n={}){let i=X(!1),a=X(!1),l=X(+!c(n).appear),u=X(),d=ne(()=>{let{liquid:e,color:t,colors:r}=c(n);return(r?.length||t)&&u.value||function(e){let t=tt.get(e);if(!t){let n=le.find(t=>t.name===e)??le[0];t={look:et(de(n.tint[0]),de(n.tint[1]),n.sky,n.oil??0,n.ink),ink:n.ink},tt.set(e,t)}return t}(e??`mercury`)}),f=ne(()=>it(d.value)),_=X(d.value.ink),y=new ce,C=new ie,re=ee(),D=new Float32Array(24),O={l:0,t:0,w:0,h:0},k={hw:0,hh:0,r:0,edge:10},A,j,M,N,ae,P=!1,F=0,I,se=``,L=0,R=1,$=!1,V=!1,H=Math.random,U=0,W=d.value.look,dt=W,G=1,en=0,K=0,q=!0,J=!1,Y={x:0,y:0,extra:0},tn=!1,p,nn=lt,Z;function rn(){nn=b(at)===`lighter`?ut:lt}function Q(){let n=e.value,r=t(),i=n?.parentElement;if(!n||!r||!i)return;R=h(i);let a=S(r,R);if(!a.width||!a.height)return;sn()&&rn();let o=S(i,R),s=a.left+a.width/2-o.left,c=a.top+a.height/2-o.top;if(y.busy){let e=Y.x-s,t=Y.y-c,u=Math.abs(e)+k.hw-a.width/2,d=Math.abs(t)+k.hh-a.height/2,f=Math.max(Math.abs(e),Math.abs(t),Math.abs(u),Math.abs(d))>24;if(tn=f&&!J&&y.time<ct)return{cv:n,el:r,host:i,box:new DOMRect(o.left+Y.x-k.hw,o.top+Y.y-k.hh,k.hw*2,k.hh*2)};f&&(Y.extra=Math.max(0,u,d),l.value=0),(e||t||f)&&y.shift(e,t,a.width/2/k.hw,a.height/2/k.hh)}if(Y.x=s,Y.y=c,k.hw=a.width/2,k.hh=a.height/2,q){q=!1;let e=Math.min(k.hw,k.hh);k.r=Math.min(e,parseFloat(getComputedStyle(r).borderTopLeftRadius)||0),k.edge=w(e*.62,5,17),C.resize(a.width,a.height),function(e,t){let n=[],r=document.createTreeWalker(e,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT),i=document.createRange();for(let e=r.nextNode();e;e=r.nextNode())if(e instanceof Text){if(!e.data.trim())continue;i.selectNodeContents(e),n.push(S(i,R))}else e instanceof Element&&!e.childNodes.length&&n.push(S(e,R));D.fill(0);let a=t.left+t.width/2,o=t.top+t.height/2;n.filter(e=>e.width>1&&e.height>1).forEach((e,t)=>{let n=Math.min(t,5)*4,r=t<6;D[n]=r?e.left-a:Math.min(D[n],e.left-a),D[n+1]=r?e.top-o:Math.min(D[n+1],e.top-o),D[n+2]=r?e.right-a:Math.max(D[n+2],e.right-a),D[n+3]=r?e.bottom-o:Math.max(D[n+3],e.bottom-o)})}(r,a)}return{cv:n,el:r,host:i,box:a}}function an(e,t,n){let[r,i,a,o]=m(new DOMRect(t.left-n,t.top-n,t.width+n*2,t.height+n*2),re.of(e),R),s=n+t.width/2,c=n+t.height/2;return{l:r-s,t:i-c,r:a-s,b:o-c}}function on(){A?.lost&&(A.leave(),A=oe());let t=Q(),r=e.value?.getContext(`2d`);if(!t||!r||!A)return;let{cv:i,host:o,box:s}=t,u=an(i,s,y.busy?Math.max(st,en)+Y.extra:st);O.l=Math.floor(u.l+k.hw)-k.hw,O.t=Math.floor(u.t+k.hh)-k.hh,O.w=Math.max(1,Math.ceil(u.r-O.l)),O.h=Math.max(1,Math.ceil(u.b-O.t));let d=v(R,nn.density),f=Math.round(O.w*d),X=Math.round(O.h*d);i.width!==f&&(i.width=f),i.height!==X&&(i.height=X);let m=S(o,R),h=`${s.left-m.left+k.hw+O.l-o.clientLeft}px ${s.top-m.top+k.hh+O.t-o.clientTop}px ${O.w}px ${O.h}px`;if(h!==se){se=h;let[e,t,n,r]=h.split(` `);Object.assign(i.style,{left:e,top:t,width:n,height:r})}let g=c(n),b=y.show(k);if(!b&&!l.value&&!J)return r.clearRect(0,0,f,X);let x=A.draw({ctx:r,w:O.w,h:O.h,density:d,dark:$,look:W,time:U,flash:K,count:b,box:{x:-O.l,y:-O.t,hw:k.hw,hh:k.hh,r:k.r},edge:k.edge,ink:_.value===`dark`?1:-1,drift:[.055*Math.sin(U*.37),.04*Math.sin(U*.29+1.3)],contrast:w(g.intensity??1,0,2)*(g.disabled?.45:1),dish:l.value,neck:2.6+3*y.closed,beads:y.beads,forms:y.forms,calm:D,waves:C});x!==a.value&&(a.value=x)}let sn=()=>!y.busy&&!C.awake&&!p&&G>=1&&!K&&l.value===1;function cn(e){if(F=0,e-L<nn.gap)return ln();let t=w((e-L)/1e3,0,sn()?.1:.034);L=e,function(e){if(V||(U+=e),G<1&&(G=Math.min(1,G+e/.4),W=function(e,t,n){let r=(e,t)=>e.map((e,r)=>T(e,t[r],n));return{up:r(e.up,t.up),low:r(e.low,t.low),bed:r(e.bed,t.bed),sky:T(e.sky,t.sky,n),oil:T(e.oil,t.oil,n)}}(dt,d.value.look,E(0,1,G)),G>.5&&(_.value=d.value.ink)),K&&=Math.max(0,K-e*1.4),p&&C.push(p.x+k.hw,p.y+k.hh,k.edge*.9,-820*e),y.busy){let t=y.step(e,k,e=>C.push(e.x+k.hw,e.y+k.hh,e.r*.8,34+e.r*5));J&&(l.value=Math.max(l.value,E(.25,.75,y.closed))),t&&(J=!1)}tn?l.value=Math.max(0,l.value-e/ct):!J&&l.value<1&&(l.value=Math.min(1,l.value+e/.2)),C.step(e)}(t),on(),i.value&&!y.busy&&!C.awake&&!K&&(i.value=!1),ln()}function ln(){let e=P&&!((V||c(n).disabled)&&sn())&&!!(A?.ok||A?.lost);e&&sn()?(I??=g((e,t)=>F||cn(t),nn.creep),Z=void Z?.()):(I?.(),I=void 0,e?(Z??=te(),F||=requestAnimationFrame(cn)):Z=void Z?.())}function z(){P&&(F||(L=performance.now()),on(),ln())}function un(t){let r=e.value?.parentElement;if(!r)return;let i=t?.color||t?.colors||t?.liquid?t:c(n),a=(i.colors?.length?i.colors:i.color?[i.color]:[]).map(e=>nt(r,e)).filter(e=>!!e);u.value=a[0]?function(e,t){let n=t??e.map(e=>e*.82),r=(B(e.map(ue))+B(n.map(ue)))/2,i=r>.36?`dark`:`light`,a=w(.45-Math.max(...e),0,.4),o=e=>e.map(e=>e+(1-e)*a),s=i===`dark`?w(.34/r,.46,.85):w(.075/Math.max(r,.05),.06,.4);return{look:et(o(e),o(n),s,0,i),ink:i}}(a[0],a[1]):void 0}function dn(e,t){let n=x(e,R);return{x:w(n.x-t.left-k.hw,-k.hw,k.hw),y:w(n.y-t.top-k.hh,-k.hh,k.hh)}}function er(e){let t=c(n),r=ot[e.preset??t.preset??`calm`];return Y.extra=0,en=Math.max(st,e.spread??t.spread??r.spread),{...r,count:e.count??t.count??r.count}}function tr(e={}){p=void 0;let t=P&&Q();if(!t||!A?.ok||V)return l.value=1,z();let n=er(e);C.clear(),l.value=0,J=!0,y.gather(k,n,an(t.cv,t.box,en),H),i.value=!0,z()}function nr(){cancelAnimationFrame(F),F=0,I?.(),I=void 0,Z=void Z?.(),y.busy&&(l.value=1),y.clear(),C.clear(),J=tn=!1,p=void 0,K=0,i.value=!1;let t=e.value;t&&(t.width=t.height=0)}function rr(){q=!0;let e=t();M?.disconnect(),N?.disconnect(),e&&(M?.observe(e),N?.observe(e,{childList:!0,characterData:!0,subtree:!0})),z()}return s(()=>{let t=e.value?.parentElement;if(!t)return;let i=matchMedia(`(prefers-reduced-motion: reduce)`);V=i.matches,A=oe(),r(()=>c(n).seed,e=>{H=function(e){let t=Math.imul(Math.floor(e)^49734321,0x9e3779b1)>>>0;return()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}(e??Math.random()*2**32),U=H()*40},{immediate:!0}),$=rt(t),un(),W=dt=d.value.look,_.value=d.value.ink,r(()=>{let{color:e,colors:t}=c(n);return[e,t?.join()]},()=>un()),r(d,()=>{dt=W,G=0,P&&A?.ok||(W=d.value.look,_.value=d.value.ink,G=1),z()}),r(()=>{let{intensity:e,disabled:t}=c(n);return[e,t]},z),j=new MutationObserver(()=>{$=rt(t),un(),z()}),j.observe(document.documentElement,{attributes:!0,attributeFilter:[`class`,`style`,`data-theme`]}),M=new ResizeObserver(()=>{q=!0,z()}),N=new MutationObserver(()=>{q=!0,z()}),document.fonts?.ready.then(()=>{q=!0,z()}),rr(),ae=new IntersectionObserver(e=>{let t=!!e.at(-1)?.isIntersecting;t!==P&&((P=t)?(V=i.matches,q=!0,re.reset(),rn(),l.value?z():tr()):nr())},{rootMargin:`0px`}),ae.observe(t)}),o(()=>{P=!1,j?.disconnect(),M?.disconnect(),N?.disconnect(),ae?.disconnect(),nr(),A?.leave(),A=void 0}),{trigger:function(e,t={}){p=void 0;let r=P&&Q();if(!r||c(n).disabled||!A?.ok)return;if(V)return K=.5,i.value=!0,z();if(y.busy&&(J||y.time<.25))return;let a=er(t);y.burst(k,a,e?dn(e,r.box):{x:0,y:0},an(r.cv,r.box,en),H),i.value=!0,z()},gather:tr,press:function(e){let t=P&&Q();!t||V||c(n).disabled||y.busy||(p=e?dn(e,t.box):{x:0,y:0},z())},lift:function(){p=void 0},touch:function(e){let t=P&&Q();if(!t||V||c(n).disabled||y.busy||C.awake)return;let r=dn(e,t.box);C.push(r.x+k.hw,r.y+k.hh,k.edge*.8,-75),z()},follow:rr,active:i,drawn:a,shown:l,ink:_,plain:f}}var U=e({__name:`MercuryBeads`,props:{liquid:{default:`mercury`},color:{default:void 0},colors:{default:void 0},preset:{default:`calm`},intensity:{default:1},triggerOn:{default:void 0},press:{type:[Boolean,String],default:!0},appear:{type:Boolean,default:!1},count:{default:void 0},spread:{default:void 0},seed:{default:void 0},target:{default:void 0},disabled:{type:Boolean,default:!1}},emits:[`start`,`end`],setup(e,{expose:t,emit:n}){let a=e,o=n,c=f(`root`),m=X(null);function h(){let e=c.value;if(!e)return null;let t=a.target?e.querySelector(a.target):e.firstElementChild;return t instanceof HTMLElement&&t!==m.value?t:null}let{trigger:g,gather:v,press:y,lift:b,touch:x,follow:ee,active:S,drawn:te,shown:re,ink:w,plain:T}=H(m,h,ne(()=>({liquid:a.liquid,color:a.color,colors:a.colors,preset:a.preset,intensity:a.intensity,appear:a.appear,count:a.count,spread:a.spread,seed:a.seed,disabled:a.disabled}))),E,D=e=>e.target instanceof Node&&!!h()?.contains(e.target);function O(e){!e.button&&D(e)&&(E={x:e.clientX,y:e.clientY,at:performance.now()},a.press&&y(E))}function k(e){let t=e.relatedTarget;e.pointerType!==`mouse`||!D(e)||t instanceof Node&&h()?.contains(t)||x({x:e.clientX,y:e.clientY})}function ie(e){a.press&&a.press!==`dent`&&D(e)&&g(e.detail?{x:e.clientX,y:e.clientY}:void 0)}function A(e,t){let n=E&&performance.now()-E.at<800?E:void 0;g(e??n,t)}let j=null;function M(){let e=h();e!==j&&(j?.removeAttribute(`data-mbd`),e?.setAttribute(`data-mbd`,``),j=e,ee())}return s(M),dt(M),r(()=>a.target,M,{flush:`post`}),r(()=>a.triggerOn,()=>A()),r(S,e=>{o(e?`start`:`end`)}),t({trigger:A,gather:v}),(t,n)=>(i(),d(`span`,{ref_key:`root`,ref:c,class:_([`mbd relative isolate inline-flex`,[$(S)&&`z-10`,$(te)&&`mbd-drawn`,!e.target&&`mbd-first`,e.disabled&&`mbd-off`]]),style:C({"--mbd-plain":$(T),"--mbd-ink":$(w)===`dark`?`#050506`:`#fff`,"--mbd-shown":$(re)}),onPointerdown:O,onPointerup:n[0]||=(...e)=>$(b)&&$(b)(...e),onPointercancel:n[1]||=(...e)=>$(b)&&$(b)(...e),onPointerleave:n[2]||=(...e)=>$(b)&&$(b)(...e),onPointerover:k,onClick:ie},[l(t.$slots,`default`),u(`canvas`,{ref_key:`canvas`,ref:m,width:`0`,height:`0`,"aria-hidden":`true`,class:`pointer-events-none absolute -z-10 max-w-none`},null,512)],38))}}),W={class:`grid h-full place-items-center`},n=e({__name:`Beads`,setup(e,{expose:t}){let n=f(`fx`);return t({play:()=>n.value?.trigger()}),(e,t)=>(i(),d(`div`,W,[y(U,{ref_key:`fx`,ref:n,liquid:`copper`,preset:`grand`,press:!1,seed:7,spread:70},{default:a(()=>[...t[0]||=[u(`div`,{class:`flex h-30 w-56 flex-col justify-between rounded-2xl p-4`},[u(`p`,{class:`text-4xl/none font-semibold tracking-tight`},` €10 `),u(`p`,{class:`text-sm font-medium`},` off your next order `)],-1)]]),_:1},512)]))}});export{n as default};