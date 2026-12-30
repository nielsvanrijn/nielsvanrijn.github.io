import{$,A as e,F,G as r,I as i,K as a,N as o,O as s,P as c,Q as l,R as u,S as d,T as f,W as p,X,a as h,c as g,d as _,et as v,i as ee,k,o as b,r as C,s as S,x,z}from"./index-ZbnSUCXA.js";var T=185,E=1.7,te=class{hw;hh;r;nx;ny;cell;rim;dome;data;turn=0;flat=!0;px;py;near;fill;height;speed;next;force;push;constructor(e,t,n){this.hw=e,this.hh=t,this.r=n;let r=Math.min(e,t);this.cell=Math.max(1.5,Math.min(6,r/12),e/80,t/80),this.nx=Math.ceil(e*2/this.cell)+4,this.ny=Math.ceil(t*2/this.cell)+4,this.rim=Math.min(n,r*.62),this.dome=Math.min(r*.62,21);let{nx:i,ny:a}=this,o=i*a,s=new Float32Array(o),c=new Int32Array(o).fill(-1),l=[];for(let e=0;e<o;e++){let[t,n]=this.place(e);s[e]=this.depth(t,n),s[e]>0&&(c[e]=l.length,l.push(e))}let u=l.length;this.px=Float32Array.from(l,e=>this.place(e)[0]),this.py=Float32Array.from(l,e=>this.place(e)[1]),this.near=new Int32Array(u*4);let d=[-1,1,-i,i];l.forEach((e,t)=>d.forEach((n,r)=>{let i=c[e+n];this.near[t*4+r]=i<0?t:i})),this.height=new Float32Array(u),this.speed=new Float32Array(u),this.force=new Float32Array(u),this.push=new Float32Array(u),this.next=new Float32Array(u),this.fill=new Int32Array(o);for(let e=0;e<o;e++)this.fill[e]=c[e]>=0?c[e]:this.closest(e,c);this.data=new Float32Array(o*2),this.rest(l,c,s)}place(e){let{nx:t,ny:n,cell:r}=this;return[(e%t+.5-t/2)*r,(Math.floor(e/t)+.5-n/2)*r]}depth(e,t){let n=Math.abs(e)-this.hw+this.r,r=Math.abs(t)-this.hh+this.r;return this.r-Math.hypot(Math.max(n,0),Math.max(r,0))-Math.min(Math.max(n,r),0)}closest(e,t){let n=e%this.nx,r=Math.floor(e/this.nx);for(let e=1;;e++){let i=-1,a=1/0;for(let o=Math.max(0,r-e);o<=Math.min(this.ny-1,r+e);o++)for(let s=Math.max(0,n-e);s<=Math.min(this.nx-1,n+e);s++){let e=(s-n)**2+(o-r)**2,c=t[o*this.nx+s];c>=0&&e<a&&([i,a]=[c,e])}if(i>=0)return i}}rest(e,t,n){let{cell:r,nx:i}=this,a=e.length,o=(r/Math.min(Math.min(this.hw,this.hh)*.3,15))**2,s=new Float32Array(a),c=new Float32Array(a),l=new Int32Array(a*4);e.forEach((e,a)=>[-1,1,-i,i].forEach((i,o)=>{l[a*4+o]=t[e+i],t[e+i]<0&&(c[a]+=Math.min(3,-n[e+i]/Math.max(n[e],r*.2)))}));for(let e=0;e<220;e++)for(let e=0;e<a;e++){let t=o;for(let n=e*4;n<e*4+4;n++)l[n]>=0&&(t+=s[l[n]]);s[e]+=1.75*(t/(4+o+c[e])-s[e])}let u=0;for(let e of s)u=Math.max(u,e);let{rim:d}=this,f=[],p=s.map((t,i)=>{let a=n[e[i]];return a<r*1.6&&f.push(i),t/u/(a<d?Math.max(a,r*.5)*(1-Math.max(a,r*.5)/(2*d)):d/2)}),{near:X}=this;for(let e=0;e<30;e++)for(let e of f)p[e]=(p[X[e*4]]+p[X[e*4+1]]+p[X[e*4+2]]+p[X[e*4+3]])/4;for(let e=0;e<this.fill.length;e++)this.data[e*2]=p[this.fill[e]]}touch(e,t,n,r){let{px:i,py:a,speed:o,push:s}=this,c=0;for(let n=0;n<i.length;n++)c+=s[n]=Math.exp(-((i[n]-e)**2+(a[n]-t)**2)/(r*r));let l=c/i.length;this.flat=!1;for(let e=0;e<i.length;e++)o[e]-=(s[e]-l)*n}step(e,t,n){let{px:r,py:i,near:a,height:o,push:s,force:c,cell:l}=this,u=r.length;if(this.turn++,this.flat=!1,s.fill(0),t.depth)for(let e=0;e<u;e++)s[e]=t.depth*34225*Math.exp(-((r[e]-t.x)**2+(i[e]-t.y)**2)/(t.reach*t.reach));let d=Math.max(1,Math.ceil(e*T/l*Math.sqrt(116.8)/1.5)),f=e/d,p=f/(l*l),X=Math.exp(-n*f),h=Math.min(l*l*40,95)*p;for(let e=0;e<d;e++){let{speed:e,next:t}=this;for(let e=0;e<u;e++){let t=e*4,n=o[a[t]]+o[a[t+1]]+o[a[t+2]]+o[a[t+3]]-4*o[e];c[e]=34225*(o[e]-E*n)+s[e]}for(let n=0;n<u;n++){let r=n*4,i=a[r],o=a[r+1],s=a[r+2],l=a[r+3];t[n]=e[n]*X+(c[i]+c[o]+c[s]+c[l]-4*c[n])*p+(e[i]+e[o]+e[s]+e[l]-4*e[n])*h}for(let e=0;e<u;e++)o[e]+=t[e]*f;this.speed=t,this.next=e}let g=0;for(let e=0;e<u;e++)g=Math.max(g,Math.abs(o[e]),Math.abs(this.speed[e])*.02);return g}show(){for(let e=0;e<this.fill.length;e++)this.data[e*2+1]=this.height[this.fill[e]];return this.data}still(){this.height.fill(0),this.speed.fill(0),this.turn++,this.flat=!0}},t=(e,t,n)=>`linear-gradient(170deg, ${e} 12%, ${t} 48%, ${n} 62%, ${t} 92%)`,O=[{name:`mercury`,label:`Mercury`,high:`#eef1f4`,low:`#c3ccd8`,ink:`#0d0f12`,bright:!0,swatch:t(`#fafbfc`,`#b9bfc7`,`#4b5058`)},{name:`gold`,label:`Gold`,high:`#ffdc8a`,low:`#e8a03c`,ink:`#1c1100`,bright:!0,swatch:t(`#fff0c2`,`#e6b450`,`#6e4310`)},{name:`copper`,label:`Copper`,high:`#ffb48c`,low:`#d9683c`,ink:`#1f0a02`,bright:!0,swatch:t(`#ffd9c2`,`#e08a5c`,`#6a2a12`)},{name:`rose`,label:`Rose`,high:`#ffc6cb`,low:`#e58aa4`,ink:`#220a11`,bright:!0,swatch:t(`#ffe6e6`,`#eba6b2`,`#70364a`)},{name:`petrol`,label:`Petrol`,high:`#7fc0c4`,low:`#4f7fa0`,film:1,ink:`#ffffff`,bright:!1,swatch:`linear-gradient(160deg, #d9b45c 8%, #b0508f 32%, #35407e 52%, #1f7f86 74%, #6fae6a 96%)`},{name:`lagoon`,label:`Lagoon`,high:`#7df0e2`,low:`#2f8df0`,ink:`#00161c`,bright:!0,swatch:t(`#c9fff4`,`#45c6dc`,`#0f4a94`)},{name:`violet`,label:`Violet`,high:`#b79bff`,low:`#7a3df0`,ink:`#ffffff`,bright:!1,swatch:t(`#dccfff`,`#7d55e0`,`#2a1064`)},{name:`emerald`,label:`Emerald`,high:`#6fe8ae`,low:`#0f9a72`,ink:`#ffffff`,bright:!1,swatch:t(`#bff7da`,`#1fa876`,`#04382c`)},{name:`ember`,label:`Ember`,high:`#ff9a4d`,low:`#e0241c`,ink:`#ffffff`,bright:!1,swatch:t(`#ffc98f`,`#e2481f`,`#560808`)},{name:`ink`,label:`Ink`,high:`#8b93a6`,low:`#4a5168`,ink:`#ffffff`,bright:!1,swatch:t(`#a9b0bf`,`#2b2f3a`,`#07080b`)}],y=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4,A=([e,t,n])=>.2126*e+.7152*t+.0722*n;function j(e,t){let n=document.createElement(`span`);if(n.hidden=!0,n.style.color=t,!n.style.color)return;e.append(n);let r=getComputedStyle(n).color;n.remove();let i=document.createElement(`canvas`);i.width=i.height=1;let a=i.getContext(`2d`,{willReadFrequently:!0});if(!a)return;a.fillStyle=r,a.fillRect(0,0,1,1);let[o,s,c,l]=a.getImageData(0,0,1,1).data;return l?[y(o/255),y(s/255),y(c/255)]:void 0}var ne=e=>A(e)<.2,M=(e,t,n)=>e+(t-e)*n,re=(e,t,n)=>({high:e.high.map((e,r)=>M(e,t.high[r],n)),low:e.low.map((e,r)=>M(e,t.low[r],n)),film:M(e.film,t.film,n),bright:M(e.bright,t.bright,n)}),ie=`#version 300 es
uniform vec2 uView, uMid;
out vec2 at;
void main() {
  vec2 uv = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 2.;
  at = uv * uView - uMid;
  gl_Position = vec4(uv.x * 2. - 1., 1. - uv.y * 2., 0., 1.);
}`,ae=`#version 300 es
precision highp float;
precision highp sampler2D;
in vec2 at;
out vec4 color;
uniform sampler2D uBead, uKept;
uniform vec3 uBox, uHigh, uLow, uPage;
uniform vec4 uGrid, uText[4];
/** Oil film, brightness of the middle, range of light behind the text */
uniform vec4 uLook;
/** Time of the drift, seed, change of light */
uniform vec3 uTime;
uniform float uPx, uShade;
/** How far the lamps have turned, over and round, and the lights and darks of the liquid */
uniform vec4 uTurn;
uniform vec3 uDeep, uMiddle, uLamp;
/** 0 reads the grid, 1 stores what it reads for a bead at rest, 2 reads that back */
uniform int uMode;

const vec3 LUMA = vec3(.2126, .7152, .0722);

vec4 weight(float t) {
  float s = 1. - t;
  return vec4(s * s * s, 3. * t * t * t - 6. * t * t + 4., 3. * s * s * s - 6. * s * s + 4., t * t * t) / 6.;
}
vec4 slope(float t) {
  float s = 1. - t;
  return vec4(-s * s, 3. * t * t - 4. * t, -3. * s * s + 4. * s, t * t) / 2.;
}

/** Smooth reading of the grid: both values, and how they change per px across and down */
void read(vec2 p, out vec2 v, out vec2 dx, out vec2 dy) {
  vec2 g = p / uGrid.z + uGrid.xy * .5 - .5;
  ivec2 size = ivec2(uGrid.xy), i = ivec2(floor(g));
  vec2 f = g - vec2(i);
  vec4 wx = weight(f.x), wy = weight(f.y), sx = slope(f.x), sy = slope(f.y);
  v = dx = dy = vec2(0.);
  for (int y = 0; y < 4; y++) {
    vec2 row = vec2(0.), lean = vec2(0.);
    for (int x = 0; x < 4; x++) {
      vec2 s = texelFetch(uBead, clamp(i + ivec2(x, y) - 1, ivec2(0), size - 1), 0).rg;
      row += s * wx[x];
      lean += s * sx[x];
    }
    v += row * wy[y];
    dx += lean * wy[y];
    dy += row * sy[y];
  }
  dx /= uGrid.z;
  dy /= uGrid.z;
}

/** Distance to the outline, positive inside, and the way out */
float edge(vec2 p, out vec2 way) {
  vec2 q = abs(p) - uBox.xy + uBox.z, s = vec2(p.x < 0. ? -1. : 1., p.y < 0. ? -1. : 1.);
  vec2 o = max(q, 0.);
  float l = length(o);
  way = s * (l > 0. ? o / l : q.x > q.y ? vec2(1., 0.) : vec2(0., 1.));
  return uBox.z - l - min(max(q.x, q.y), 0.);
}

/** Swell of the liquid at rest: long, low and slow */
vec2 swell(vec2 p) {
  float t = uTime.x, s = uTime.y;
  vec2 a = vec2(.031, .017), b = vec2(-.019, .038), c = vec2(.052, -.026);
  return a * cos(dot(a, p) + t * .43 + s) * 2. + b * cos(dot(b, p) - t * .37 + s * 1.7) * 1.6 + c * cos(dot(c, p) + t * .53 + s * 2.3) * .7;
}

float box(vec2 q, vec2 mid, vec2 size, float soft) {
  vec2 d = abs(q - mid) - size;
  float e = length(max(d, 0.)) + min(max(d.x, d.y), 0.);
  return 1. - smoothstep(-soft, soft, e);
}

/** The room round the bead, seen in direction r (y up, z to the viewer): a dark floor, a bright horizon, lamps */
vec3 room(vec3 r) {
  r = vec3(r.x, r.y * uTurn.x + r.z * uTurn.y, r.z * uTurn.x - r.y * uTurn.y);
  r = vec3(r.x * uTurn.z + r.z * uTurn.w, r.y, r.z * uTurn.z - r.x * uTurn.w);
  float up = asin(clamp(r.y, -1., 1.));

  // Walls: near black above the horizon, a little lighter towards the ceiling; the floor lights up close by
  float wall = mix(.012, .1, smoothstep(.15, 1.5, up));
  float glow = exp(-max(up, 0.) / .085) * smoothstep(-1., 1.2, r.z / max(length(r.xz), .01));
  float ground = .008 + .34 * smoothstep(-.5, -1.45, up);
  vec3 c0 = mix(uDeep * ground, uMiddle * (wall + glow), smoothstep(-.03, .03, up));

  // A wide lamp overhead that falls off towards the viewer, and a narrow one to the side
  vec2 q = r.xy * sqrt(2. / max(1. + r.z, 1e-5));
  float lamp = box(q, vec2(-.08, .81), vec2(.98, .56), .045) * mix(.4, 1.15, smoothstep(.4, 1.15, q.y + .14 * q.x));
  float strip = box(q, vec2(1.5, .35), vec2(.09, .5), .035) * .85;
  c0 += uLamp * (lamp + strip);
  return c0;
}

/** Light an oil film sends back for the way it takes through it */
vec3 film(float way) {
  return .5 - .5 * cos(6.28319 * way / vec3(.63, .53, .45));
}

/** Which way the surface faces */
vec3 facing(vec2 p, vec2 v, vec2 dx, vec2 dy, vec2 lean) {
  vec2 way;
  float d = max(edge(p, way) + v.y * .8, .02);
  float rim = uGrid.w;
  float near = max(1. - d / rim, 0.);
  float ease = d < rim ? d - d * d / (2. * rim) : rim * .5;
  float u = max(v.x * ease, 1e-4);
  vec2 g = vec2(dx.x, dy.x) * ease - v.x * near * way;
  g *= uShade / (2. * sqrt(u));
  g += (vec2(dx.y, dy.y) + lean) * (1. - near * near);
  return normalize(vec3(-g.x, g.y, 1.));
}

vec3 metal(vec2 p, vec3 n, float thick) {
  // The lamps hang close by, so every part of the bead sees them from another side
  vec3 r = normalize(vec3(2. * n.z * n.xy, 2. * n.z * n.z - 1.) + vec3(p.x, -p.y, 0.) / 420.);
  vec3 seen = room(r);
  // The steep rim mirrors the page it lies on, darker where the bead touches it
  float down = smoothstep(-.3, -.95, r.z);
  seen = mix(seen, uPage * mix(uLow, vec3(.6), .2) * .28, down * .85);
  float graze = pow(1. - n.z, 5.);
  seen = mix(seen, vec3(dot(seen, LUMA)), graze * .5);
  if (uLook.x > 0.) {
    vec3 hue = film(2. * thick * sqrt(1. - (1. - n.z * n.z) / 2.2));
    seen = mix(seen, dot(seen, vec3(.33)) * mix(hue, uHigh / max(uHigh.b, .05) * .6, .38) * 2.1, uLook.x * .9);
  }
  return seen;
}

/** How much the surface has to spare the text here; next to the text it lets the dark rim be */
float quiet(vec2 p, float d) {
  float q = 0.;
  for (int i = 0; i < 4; i++) {
    if (uText[i].z <= 0.) break;
    vec2 t = max(abs(p - uText[i].xy) - uText[i].zw - 1.5, 0.);
    q = max(q, 1. - smoothstep(0., 7., length(t * vec2(.3, 1.))));
  }
  return q * mix(smoothstep(3., 15., d), 1., q * q * q);
}

vec3 encode(vec3 c) { return mix(12.92 * c, 1.055 * pow(max(c, 0.), vec3(1. / 2.4)) - .055, step(.0031308, c)); }
float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }

void main() {
  vec2 v = vec2(0.), dx = v, dy = v, way;
  float d = edge(at, way), text = 0.;
  if (uMode == 2) {
    vec4 kept = texelFetch(uKept, ivec2(gl_FragCoord.xy), 0);
    v.x = kept.x;
    dx.x = kept.y;
    dy.x = kept.z;
    text = kept.w;
  }
  else if (d > -2.5 - uPx) {
    read(at, v, dx, dy);
    text = quiet(at, d);
  }
  if (uMode == 1) {
    color = vec4(v.x, dx.x, dy.x, text);
    return;
  }
  float cover = clamp((d + clamp(v.y * .8, -2.5, 2.5)) / uPx + .5, 0., 1.);

  vec3 c = vec3(0.), n = vec3(0.);
  vec2 lean = vec2(0.);
  float thick = 0.;
  if (cover > 0.) {
    lean = swell(at);
    n = facing(at, v, dx, dy, lean);
    if (uLook.x > 0.) {
      vec2 w = at / 90.;
      thick = .62 + .16 * sin(w.x * 1.7 + w.y * 1.1 + uTime.x * .16 + uTime.y) + .1 * sin(w.x * -2.6 + w.y * 2.9 - uTime.x * .11) + v.y * .03;
    }
  }
  // Where the surface is nearly flat, one look shows the same as four
  vec2 bend = fwidth(n.xy);
  if (cover > 0.) {
    if (max(bend.x, bend.y) < .006) c = metal(at, n, thick);
    else {
      for (int i = 0; i < 4; i++) {
        vec2 o = (vec2(float(i & 1), float(i >> 1)) - .5) * mat2(.45, .22, -.22, .45) * uPx;
        c += metal(at + o, facing(at + o, v + dx * o.x + dy * o.y, dx, dy, lean), thick);
      }
      c *= .25;
    }
    c *= 1. + uTime.z * .25;
    // Lamps burn out towards white instead of clipping
    float over = max(max(c.r, max(c.g, c.b)) - .8, 0.);
    c = mix(c, vec3(1.), 1. - exp(-over * .9));
    c = min(c, 1.);
    float l = dot(c, LUMA), lo = uLook.z, hi = uLook.w;
    float lifted = lo + .5 * (l - lo + sqrt((l - lo) * (l - lo) + .004));
    float held = clamp(lo > hi - .3 && hi < .2 || lo <= 0. ? hi * (1. - exp(-l / hi)) : lifted, lo, hi);
    vec3 hue = c / max(l, 1e-3);
    vec3 fit = held < l ? c * held / l : c + (held - l) * mix(uHigh / max(dot(uHigh, LUMA), .05), vec3(1.), .3);
    c = mix(c, fit, text);
  }
  c = encode(clamp(c, 0., 1.)) + (hash(gl_FragCoord.xy) - .5) / 255.;

  // Shadow on the page: tight where it touches, wide and soft below
  float shade = 0.;
  if (cover < 1.) {
    vec2 none;
    float tight = 1. / (1. + exp(-(edge(at - vec2(0., 1.2), none) + .4) / 1.1));
    float wide = 1. / (1. + exp(-(edge(at - vec2(0., 5.), none) - 1.) / 3.6));
    shade = max((tight + wide) * mix(.5, .3, step(.2, uPage.g)) - .004, 0.);
  }
  color = vec4(c, 1.) * cover + vec4(0., 0., 0., shade) * (1. - cover);
}`,N=2e6,P=class{cv=document.createElement(`canvas`);gl=this.cv.getContext(`webgl2`,{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1});at={};frame=null;none=null;sent={turn:0,nx:0,ny:0};users=0;constructor(){let e=this.gl;if(!e)return;let t=e.createProgram();for(let[n,r]of[[e.VERTEX_SHADER,ie],[e.FRAGMENT_SHADER,ae]]){let i=e.createShader(n);e.shaderSource(i,r),e.compileShader(i),!e.getShaderParameter(i,e.COMPILE_STATUS)&&!e.isContextLost()&&console.error(e.getShaderInfoLog(i)),e.attachShader(t,i)}if(e.linkProgram(t),!e.getProgramParameter(t,e.LINK_STATUS)){this.gl=null;return}e.useProgram(t);let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;r++){let{name:n}=e.getActiveUniform(t,r);this.at[n.replace(`[0]`,``)]=e.getUniformLocation(t,n)}e.uniform1i(this.at.uKept,1),(e.getExtension(`EXT_color_buffer_float`)||e.getExtension(`EXT_color_buffer_half_float`))&&(this.frame=e.createFramebuffer()),e.activeTexture(e.TEXTURE1),this.none=this.texture(1,1),e.activeTexture(e.TEXTURE0),this.texture()}texture(e=0,t=0){let n=this.gl,r=n.createTexture();n.bindTexture(n.TEXTURE_2D,r),e&&n.texStorage2D(n.TEXTURE_2D,1,n.RGBA16F,e,t);for(let e of[n.TEXTURE_MIN_FILTER,n.TEXTURE_MAG_FILTER])n.texParameteri(n.TEXTURE_2D,e,n.NEAREST);for(let e of[n.TEXTURE_WRAP_S,n.TEXTURE_WRAP_T])n.texParameteri(n.TEXTURE_2D,e,n.CLAMP_TO_EDGE);return r}send(e){let t=this.gl,{sent:n}=this;if(n.bead===e&&n.turn===e.turn)return;let{nx:r,ny:i}=e;n.nx===r&&n.ny===i?t.texSubImage2D(t.TEXTURE_2D,0,0,0,r,i,t.RG,t.FLOAT,e.show()):t.texImage2D(t.TEXTURE_2D,0,t.RG32F,r,i,0,t.RG,t.FLOAT,e.show()),this.sent={bead:e,turn:e.turn,nx:r,ny:i}}keep(e,t,n,r,i){let a=this.gl;if(!this.frame||!t.flat||r*i>N)return!1;let o=[r,i,n.x,n.y,n.stamp].join();if(e.forge===this&&e.key===o)return!0;if(e.next!==o)return e.next=o,!1;if(a.activeTexture(a.TEXTURE1),e.forge!==this||e.w!==r||e.h!==i){this.drop(e);let t=this.texture(r,i);if(!t)return!1;Object.assign(e,{forge:this,texture:t,w:r,h:i})}a.bindTexture(a.TEXTURE_2D,this.none),a.activeTexture(a.TEXTURE0),this.send(t),a.bindFramebuffer(a.FRAMEBUFFER,this.frame),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,e.texture,0);let s=a.checkFramebufferStatus(a.FRAMEBUFFER)===a.FRAMEBUFFER_COMPLETE;return s&&(a.uniform1i(this.at.uMode,1),a.drawArrays(a.TRIANGLES,0,3),e.key=o),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,null,0),a.bindFramebuffer(a.FRAMEBUFFER,null),s||(this.frame=null,this.drop(e)),s}drop(e){e.forge===this&&e.texture&&this.gl?.deleteTexture(e.texture),Object.assign(e,{forge:void 0,texture:void 0,w:0,h:0,key:``})}get lost(){return!!this.gl?.isContextLost()}get ok(){return!!this.gl&&!this.lost}draw(e,t,n,r){let{ctx:i,w:a,h:o,dpr:s}=t,{gl:c,at:l}=this;if(!c||!this.ok)return!1;let u=i.canvas.width,d=i.canvas.height;this.cv.width<u&&(this.cv.width=u),this.cv.height<d&&(this.cv.height=d),c.viewport(0,0,u,d);let{metal:f}=n;c.uniform2f(l.uView,a,o),c.uniform2f(l.uMid,t.x,t.y),c.uniform3f(l.uBox,e.hw,e.hh,e.r),c.uniform4f(l.uGrid,e.nx,e.ny,e.cell,e.rim),c.uniform1f(l.uShade,e.dome),c.uniform3f(l.uHigh,...f.high),c.uniform3f(l.uLow,...f.low),c.uniform3f(l.uPage,...n.page),c.uniform4f(l.uLook,f.film,f.bright,...n.range),c.uniform3f(l.uTime,n.time,n.seed,n.flash),c.uniform4fv(l.uText,t.text),c.uniform1f(l.uPx,1/s);let p=.05*Math.sin(n.time*.31+n.seed)+n.flash*.22,X=-.42+1.22*f.bright+p,h=.16*Math.sin(n.time*.23+n.seed*2);c.uniform4f(l.uTurn,Math.cos(X),Math.sin(X),Math.cos(h),Math.sin(h));let g=e=>f.low.map((t,n)=>t+(f.high[n]-t)*e);c.uniform3f(l.uDeep,...g(.1)),c.uniform3f(l.uMiddle,...g(.55)),c.uniform3f(l.uLamp,...g(.91));let _=this.keep(r,e,t,u,d);return _?(c.activeTexture(c.TEXTURE1),c.bindTexture(c.TEXTURE_2D,r.texture),c.activeTexture(c.TEXTURE0)):this.send(e),c.uniform1i(l.uMode,_?2:0),c.drawArrays(c.TRIANGLES,0,3),i.setTransform(1,0,0,1,0,0),i.clearRect(0,0,u,d),i.drawImage(this.cv,0,this.cv.height-d,u,d,0,0,u,d),!0}leave(){this.users--,this.users||(this.cv.width=this.cv.height=1)}},V;function oe(){return(!V||!V.ok&&!V.users||V.lost)&&(V=new P),V.users++,V}var se={calm:{depth:9,loss:3.6,sweep:0},light:{depth:5.5,loss:6.5,sweep:0},grand:{depth:12.5,loss:2.4,sweep:1}},I=20,ce=.45,le=.24,ue=.16,de=20,L=(e,t=0,n=1)=>e<t?t:e>n?n:e;function R(e,t,n={}){let i=X(!1),a=new Float32Array(16),s=C(),u={x:0,y:0,depth:0,reach:1},d,f,p,v,k,x,z,T=!1,E=0,$,y={w:0,h:0,key:``,next:``},M=0,ie=``,ae=``,N=0,P=1,V=!1,R=0,w=0,B=se.calm,et=1,F=!1,H=0,tt=-1e4,U=!1,W=0,nt=0,G=[1,1,1],K=G,q,J,Y,m=1,Z=[``,``],rt=()=>e.value?.parentElement;function it(){if(a.fill(0),M++,!p||!f)return;let e=p.getBoundingClientRect(),t=e.left+e.width/2,n=e.top+e.height/2,r=[],i=document.createTreeWalker(p,NodeFilter.SHOW_TEXT),o=document.createRange();for(let e=i.nextNode();e;e=i.nextNode()){if(!e.nodeValue?.trim())continue;let t=e.parentElement?.getBoundingClientRect();t&&t.width<4*P&&t.height<4*P||(o.selectNodeContents(e),r.push(...o.getClientRects()))}for(let e of p.querySelectorAll(`svg, img, .iconify`)){let{x:t,y:n,width:i,height:a}=e.getBoundingClientRect();r.push(new DOMRect(t+i*.07,n+a*.07,i*.86,a*.86))}let s=[];for(let{left:e,top:t,right:n,bottom:i}of r){if(n-e<4*P||i-t<4*P)continue;let r=s.find(r=>Math.abs(r.t+r.b-t-i)<12*P&&e<r.r+24*P&&n>r.l-24*P);r?Object.assign(r,{l:Math.min(r.l,e),t:Math.min(r.t,t),r:Math.max(r.r,n),b:Math.max(r.b,i)}):s.length<4&&s.push({l:e,t,r:n,b:i})}s.forEach(({l:e,t:r,r:i,b:o},s)=>a.set([(e+i)/2-t,(r+o)/2-n,(i-e)/2,(o-r)/2].map(e=>e/P),s*4))}function at(){d?.lost&&(d.leave(),d=oe());let t=e.value,n=rt(),r=t?.getContext(`2d`);if(!t||!n||!p||!r||!d||!f||!Y||!J)return;let i=S(p,P),o=S(n,P),c=new DOMRect(i.left-I,i.top-I,i.width+40,i.height+40),[l,u,X,g]=h(c,s.of(t),P),_=Math.floor(l),v=Math.floor(u),k=Math.max(1,Math.ceil(X)-_),b=Math.max(1,Math.ceil(g)-v),C=ee(P,2.5),x=Math.round(k*C),z=Math.round(b*C);t.width!==x&&(t.width=x),t.height!==z&&(t.height=z);let T=`${c.left-o.left+_}px ${c.top-o.top+v}px ${k}px ${b}px`;if(T!==ie){ie=T;let[e,n,r,i]=T.split(` `);Object.assign(t.style,{left:e,top:n,width:r,height:i})}let E=!!q&&q.bright>.5!=J.bright>.5,te=E&&m<.5?q.bright>.5:J.bright>.5,$=E?1-Math.abs(m*2-1):0,O=d.draw(f,{ctx:r,w:k,h:b,x:I+i.width/2-_,y:I+i.height/2-v,dpr:C,text:a,stamp:M},{metal:Y,page:G,range:te?[le,1+-.76*$]:[ue*$,ue],time:R,seed:w,flash:V?Math.sin(Math.PI*W):nt*Math.sin(Math.PI*W)**2},y)?`drawn`:`plain`;p.dataset.mmt!==O&&(p.dataset.mmt=O);let A=E&&m<.5?Z[0]:Z[1];A!==ae&&n.style.setProperty(`--mmt-ink`,ae=A)}let ot=()=>U||!!W||m<1||G!==K;function st(e){if(E=0,e-N<5)return ct();let t=L((e-N)/1e3,0,ot()?.034:.1);N=e,function(e){if(m<1&&q&&J&&(m=Math.min(1,m+e/ce),Y=re(q,J,m*m*(3-2*m))),G!==K){let t=1-Math.exp(-e*9);G=G.map((e,n)=>e+(K[n]-e)*t),G.every((e,t)=>Math.abs(e-K[t])<.002)&&(G=K)}if(W&&=Math.max(0,W-e/(V?.45:1.3)),!V&&!l(n).disabled&&(R+=e),!U||!f){V&&!W&&(i.value=!1);return}H=Math.max(0,H-e);let t=Math.min(f.hw,f.hh),r=F||H?B.depth*et*Math.min(1,t/32)**1.4:0;u.depth+=(r-u.depth)*(1-Math.exp(-e*(r?42:55))),!r&&u.depth<.02&&(u.depth=0),f.step(e,u,B.loss*Math.max(1,32/t)**3)>.05||u.depth&&!F||H||F||(U=!1,i.value=!1,f.still())}(t),at(),ct()}function ct(){let e=T&&!((V||l(n).disabled||!(d?.ok||d?.lost))&&!U&&!W&&m>=1&&G===K);!e||ot()?($?.(),$=void 0,e&&!E&&(E=requestAnimationFrame(st))):$??=_((e,t)=>E||st(t),de)}function Q(){T&&(E||(N=performance.now()),at(),ct())}function D(){let e=rt();if(!e)return;let t=l(n);K=j(e,t.page||`var(--ui-bg, canvas)`)??K,ne(K)&&(K=K.map(e=>e+.01)),J||(G=K);let{metal:r,ink:i}=function(e,t,n,r){let[i,a]=(r?.length?r:n?[n]:[]).map(t=>j(e,t)).filter(e=>!!e);if(i){let e=a??i.map(e=>e*.6),t=(A(i)+A(e))/2>.3,n=Math.max(1,.3/Math.max(...i));return{metal:{high:i.map(e=>e*n),low:e.map(e=>e*n),film:0,bright:+!!t},ink:t?`#0c0c0e`:`#ffffff`}}let o=O.find(e=>e.name===t)??O[0];return{metal:{high:j(e,o.high),low:j(e,o.low),film:o.film??0,bright:+!!o.bright},ink:o.ink}}(e,t.liquid??`mercury`,t.color,t.colors);if(J&&JSON.stringify(r)===JSON.stringify(J))return;let a=r.bright?r.high.map((e,t)=>(e+r.low[t])*.38):r.low.map(e=>e*.16);e.style.setProperty(`--mmt-plain`,`color(srgb-linear ${a.join(` `)})`),q=Y,Z=[Z[1],i],J=r,m=+!q,Y??=J}function lt(){(function(){let e=t()??void 0;e!==p&&(p&&(delete p.dataset.mmt,x?.unobserve(p)),p=e,k?.disconnect(),p&&(p.dataset.mmt=d?.ok?`drawn`:`plain`,x?.observe(p),k?.observe(p,{childList:!0,subtree:!0,characterData:!0})))})(),function(){if(!p)return;P=g(p);let e=S(p,P),t=e.width/2,n=e.height/2;if(t<4||n<4){f=void 0;return}let r=getComputedStyle(p).borderTopLeftRadius,i=r.endsWith(`%`)?parseFloat(r)/100*e.width:parseFloat(r)||0,a=Math.min(Math.max(i,7),t,n);f&&Math.abs(f.hw-t)<.1&&Math.abs(f.hh-n)<.1&&Math.abs(f.r-a)<.1||(f=new te(t,n,a),M++,u.reach=L(Math.min(t,n)*.44,7,22))}(),it(),Q()}function ut(e){let t=S(p,P),n=b(e,P),r=t.width/2,i=t.height/2;return{x:L(n.x-t.left-r,-r,r),y:L(n.y-t.top-i,-i,i)}}function dt(e,t){let r=l(n);return!T||!p||!f||r.disabled?!1:(B=se[t.preset??r.preset??`calm`],et=L(t.intensity??r.intensity??1,0,2),i.value=!0,V?W=1:(Object.assign(u,e?ut(e):{x:0,y:0}),u.x=L(u.x,-f.hw+u.reach*.7,f.hw-u.reach*.7),u.y=L(u.y,-f.hh+u.reach*.7,f.hh-u.reach*.7),U=!0,B.sweep&&!W&&([W,nt]=[1,B.sweep])),!0)}function en(){cancelAnimationFrame(E),E=0,$?.(),$=void 0,d?.drop(y),F=U=!1,H=W=u.depth=0,m<1&&(m=1,Y=J),f?.still(),i.value=!1;let t=e.value;t&&(t.width=t.height=0)}return c(()=>{let e=rt();if(!e)return;let t=matchMedia(`(prefers-reduced-motion: reduce)`);V=t.matches,d=oe();let i=()=>{w=(l(n).seed??Math.random()*97)*2.39996%97,R=w};i(),D(),k=new MutationObserver(()=>{it(),Q()}),x=new ResizeObserver(lt),x.observe(e),lt(),r(()=>l(n).seed,()=>{i(),Q()}),r(()=>{let{liquid:e,color:t,colors:r,page:i,disabled:a}=l(n);return[e,t,r?.join(),i,a]},()=>{D(),Q()}),v=new MutationObserver(()=>{D(),Q()}),v.observe(document.documentElement,{attributes:!0,attributeFilter:[`class`,`style`,`data-theme`]}),z=new IntersectionObserver(e=>{let n=!!e.at(-1)?.isIntersecting;if(n!==T){if(!(T=n))return en();V=t.matches,s.reset(),D(),lt()}},{rootMargin:`0px`}),z.observe(e)}),o(()=>{T=!1;for(let e of[v,k,x,z])e?.disconnect();en(),p&&delete p.dataset.mmt,d?.leave(),d=void 0}),{trigger:function(e,t){!t&&performance.now()-tt<600||dt(e,t??{})&&(H=.12,Q())},press:function(e){dt(e,{})&&(F=!0,tt=performance.now(),H=.09,Q())},lift:function(){F&&(F=!1,Q())},stir:function(e){let t=l(n);if(!T||!p||!f||V||t.disabled||U)return;let r=ut(e);B=se.light,u.depth=0,f.touch(r.x,r.y,26*L(t.intensity??1,0,2),u.reach),U=!0,Q()},refit:lt,active:i}}var w=e({__name:`MoltenMetal`,props:{liquid:{default:`mercury`},color:{default:void 0},colors:{default:void 0},page:{default:void 0},preset:{default:`calm`},intensity:{default:1},triggerOn:{default:void 0},target:{default:void 0},seed:{default:void 0},disabled:{type:Boolean,default:!1}},emits:[`start`,`end`],setup(e,{expose:t,emit:n}){let a=e,o=n,s=p(`root`),c=X(null);function l(){let e=s.value;if(!e)return null;let t=a.target?e.querySelector(a.target):null,n=e.firstElementChild;return t??(n instanceof HTMLElement&&n!==c.value?n:null)}let{trigger:h,press:g,lift:_,stir:ee,refit:k,active:b}=R(c,l,x(()=>({liquid:a.liquid,color:a.color,colors:a.colors,page:a.page,preset:a.preset,intensity:a.intensity,seed:a.seed,disabled:a.disabled}))),C=e=>!!l()?.contains(e.target);function S(e){!e.button&&C(e)&&g({x:e.clientX,y:e.clientY})}function z(e){let t=e.relatedTarget;e.pointerType===`mouse`&&C(e)&&!l()?.contains(t)&&ee({x:e.clientX,y:e.clientY})}function T(e){e.repeat||e.target!==l()||e.key!==` `&&e.key!==`Enter`||g()}function E(e,t){h(e,t)}return r(()=>a.triggerOn,()=>E()),r(()=>a.target,k,{flush:`post`}),r(b,e=>{o(e?`start`:`end`)}),F(k),t({trigger:E}),(t,n)=>(i(),f(`span`,{ref_key:`root`,ref:s,class:v([`mmt relative isolate inline-flex`,e.disabled&&`mmt-off`]),onPointerdownCapture:S,onPointerup:n[0]||=(...e)=>$(_)&&$(_)(...e),onPointercancel:n[1]||=(...e)=>$(_)&&$(_)(...e),onPointerleave:n[2]||=(...e)=>$(_)&&$(_)(...e),onPointerover:z,onKeydownCapture:T,onKeyup:n[3]||=(...e)=>$(_)&&$(_)(...e),onFocusout:n[4]||=(...e)=>$(_)&&$(_)(...e)},[u(t.$slots,`default`),d(`canvas`,{ref_key:`canvas`,ref:c,width:`0`,height:`0`,"aria-hidden":`true`,class:`pointer-events-none absolute -z-10 max-w-none`},null,512)],34))}}),B={class:`grid h-full place-items-center`},et={class:`flex h-20 w-56 items-center justify-center gap-3 rounded-full text-xl font-semibold`},n=e({__name:`Molten`,setup(e,{expose:t}){let n=[`gold`,`mercury`,`petrol`,`rose`,`lagoon`],r=X(-1),o=p(`fx`);return t({play:function(){r.value++,o.value?.trigger(void 0,{preset:`light`})}}),(e,t)=>{let c=z(`UIcon`);return i(),f(`div`,B,[k(w,{ref_key:`fx`,ref:o,liquid:n[Math.max(0,r.value)%n.length],seed:3},{default:a(()=>[d(`div`,et,[k(c,{name:`i-lucide-coffee`,class:`size-6`}),t[0]||=s(`Brew `,-1)])]),_:1},8,[`liquid`])])}}});export{n as default};