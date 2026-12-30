import{A as e,G,I as K,K as se,N as i,O as a,P as o,Q as s,R as c,S as l,T as u,W as d,X as f,a as p,c as m,i as h,k,l as _,m as v,o as y,r as b,s as w,tt as S,u as C,x,z}from"./index-ZbnSUCXA.js";import{t as E}from"./shades-CbhwqUt_.js";var D={needs:[`webgl2`],without:`lighter`,slow:`lighter`},O=Math.PI*2,g=1.7,A=4.8,j=3,ee=.5,M=.36,te=2.7,N=13e5,P=6e5,F=()=>_(D)===`lighter`,I=(e,t)=>e+Math.random()*(t-e),L=(e,t=0,n=1)=>e<t?t:e>n?n:e,R=(e,t,n)=>{let r=L((n-e)/(t-e));return r*r*(3-2*r)},T=(e,t,n)=>({r:e.r+(t.r-e.r)*n,g:e.g+(t.g-e.g)*n,b:e.b+(t.b-e.b)*n}),B=(e,t)=>`rgba(${e.r|0},${e.g|0},${e.b|0},${L(t).toFixed(3)})`,V={r:255,g:255,b:255};function H(e,t){let n=document.createElement(`span`);if(n.style.color=t,!n.style.color)return;n.style.display=`none`,e.appendChild(n);let r=getComputedStyle(n).color;n.remove();let i=document.createElement(`canvas`).getContext(`2d`,{willReadFrequently:!0});if(!i||!r)return;i.fillStyle=r,i.fillRect(0,0,1,1);let[a,o,s,c]=i.getImageData(0,0,1,1).data;return c?{r:a,g:o,b:s}:void 0}function U(e,t){let n=H(e,`var(--ui-bg)`),r=getComputedStyle(e).getPropertyValue(`--ui-bg`)&&n?.2126*n.r+.7152*n.g+.0722*n.b<128:matchMedia(`(prefers-color-scheme: dark)`).matches,i=H(e,t)??{r:125,g:211,b:252},a=(e,t,n=0)=>{let[r,a,o]=E([i.r,i.g,i.b],e,t,n);return{r,g:a,b:o}};return r?{css:t,dark:r,base:i,deep:a(e=>e*.62,e=>e*1.1,10),core:T(i,V,.88)}:{css:t,dark:r,base:a(e=>e*.83,e=>e*1.25,4),deep:a(e=>e*.58,e=>e*1.2,12),core:V}}var ne=`#version 300 es
in vec2 at;
void main() { gl_Position = vec4(at, 0., 1.); }`,re=class{cv=document.createElement(`canvas`);gl;users=0;floats=!1;programs=new Map;quad=null;constructor(){this.gl=this.cv.getContext(`webgl2`,{alpha:!0,premultipliedAlpha:!0,antialias:!0,depth:!1,stencil:!1}),this.floats=!!this.gl&&!!(this.gl.getExtension(`EXT_color_buffer_float`)||this.gl.getExtension(`EXT_color_buffer_half_float`))}get lost(){return!!this.gl?.isContextLost()}get ok(){return!!this.gl&&!this.lost}program(e,t,n=ne,r=[`at`]){if(this.programs.has(e))return this.programs.get(e);let i=this.gl,a=i.createProgram(),o;for(let[e,r]of[[i.VERTEX_SHADER,n],[i.FRAGMENT_SHADER,t]]){let t=i.createShader(e);i.shaderSource(t,r),i.compileShader(t),i.attachShader(a,t)}if(r.forEach((e,t)=>i.bindAttribLocation(a,t,e)),i.linkProgram(a),i.getProgramParameter(a,i.LINK_STATUS)){o={id:a,at:{}};let e=i.getProgramParameter(a,i.ACTIVE_UNIFORMS);for(let t=0;t<e;t++){let e=i.getActiveUniform(a,t).name.replace(`[0]`,``);o.at[e]=i.getUniformLocation(a,e)}}return this.programs.set(e,o),o}array(e,t,n){let r=this.gl,i=r.createVertexArray();r.bindVertexArray(i);let a=[],o=0,s=(e,t,n)=>{let i=r.createBuffer();a.push(i),r.bindBuffer(r.ARRAY_BUFFER,i),r.bufferData(r.ARRAY_BUFFER,e,r.STATIC_DRAW);let s=t.reduce((e,t)=>e+t,0)*4,c=0;for(let e of t)r.enableVertexAttribArray(o),r.vertexAttribPointer(o,e,r.FLOAT,!1,s,c),r.vertexAttribDivisor(o++,n),c+=e*4};return n&&s(n.data,[n.size],0),s(e,t,+!!n),r.bindVertexArray(null),{vao:i,count:e.length/t.reduce((e,t)=>e+t,0),free:()=>{for(let e of a)r.deleteBuffer(e);r.deleteVertexArray(i)}}}layers(e,t,n){let r=this.gl;if(!this.floats)return;let i=r.createFramebuffer();r.bindFramebuffer(r.FRAMEBUFFER,i);let a={four:[r.RGBA16F,r.RGBA,r.HALF_FLOAT],two:[r.RG16F,r.RG,r.HALF_FLOAT],bytes:[r.RGBA8,r.RGBA,r.UNSIGNED_BYTE]},o=n.map((n,i)=>{let[o,s,c]=a[n],l=r.createTexture();return r.activeTexture(r.TEXTURE0+i),r.bindTexture(r.TEXTURE_2D,l),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,r.NEAREST),r.texImage2D(r.TEXTURE_2D,0,o,e,t,0,s,c,null),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+i,r.TEXTURE_2D,l,0),l});r.drawBuffers(n.map((e,t)=>r.COLOR_ATTACHMENT0+t)),r.activeTexture(r.TEXTURE0),this.floats=r.checkFramebufferStatus(r.FRAMEBUFFER)===r.FRAMEBUFFER_COMPLETE,r.bindFramebuffer(r.FRAMEBUFFER,null);let s=()=>{for(let e of o)r.deleteTexture(e);r.deleteFramebuffer(i)};if(this.floats)return{w:e,h:t,fbo:i,textures:o,free:s};s()}fill(){let e=this.gl;this.quad??=this.array(new Float32Array([-1,-1,3,-1,-1,3]),[2]).vao,e.bindVertexArray(this.quad),e.drawArrays(e.TRIANGLES,0,3)}open(e){let t=this.gl,n=Math.min(e.dpr,2,Math.sqrt((e.light?P:N)/(e.w*e.h))),r=Math.ceil(e.w*n),i=Math.ceil(e.h*n);return this.cv.width<r&&(this.cv.width=r),this.cv.height<i&&(this.cv.height=i),t.viewport(0,0,r,i),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA),{w:r,h:i,dpr:n}}copy(e,t){e.ctx.drawImage(this.cv,0,this.cv.height-t.h,t.w,t.h,0,0,t.w/t.dpr,t.h/t.dpr)}leave(){this.users--,this.users||(this.cv.width=this.cv.height=1)}},W=(e,t,n)=>e.uniform3f(t??null,n.r/255,n.g/255,n.b/255);function ie(e,t){let n=t.cover*(1-t.melt)*t.alpha;for(let[r,i]of[[12,.12],[5,.25],[1.5,.9]])e.ctx.beginPath(),e.ctx.roundRect(t.x-t.w/2,t.y-t.h/2,t.w,t.h,t.r),e.ctx.lineWidth=r,e.ctx.strokeStyle=B(t.ink.base,i*n),e.ctx.stroke()}function ae(e,t,n){let r=n.x-t.x,i=n.y-t.y,a=(r*(t.x+n.x)+i*(t.y+n.y))/2,o=[];for(let t=0;t<e.length;t+=2){let n=(t+2)%e.length,s=e[t],c=e[t+1],l=e[n],u=e[n+1],d=s*r+c*i-a,f=l*r+u*i-a;if(d<=0&&o.push(s,c),d<=0!=f<=0){let e=d/(d-f);o.push(s+(l-s)*e,c+(u-c)*e)}}return o}var oe=(e,t)=>Math.round(L(9+e*t/1900,10,30)),t=`
float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * f * (f * (f * 6. - 15.) + 10.);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y);
}
float fbm(vec2 p) { return noise(p) * .55 + noise(p * 2.1 + 5.) * .28 + noise(p * 4.3 + 9.) * .17; }`,n=`
const vec2 SUN = vec2(.55, .835);
float border(vec2 px) {
  vec4 m = smoothstep(vec4(0.), uFade, vec4(px - uView.xy, uView.zw - px));
  return min(min(m.x, m.y), min(m.z, m.w));
}`,r=`
float pane(vec2 r, vec2 at, vec2 half_, float a, float soft) {
  r -= at;
  r = vec2(r.x * cos(a) + r.y * sin(a), r.y * cos(a) - r.x * sin(a));
  vec2 q = abs(r) - half_;
  return smoothstep(soft, -soft, max(q.x, q.y));
}
float windows(vec3 r, float t) {
  vec2 sway = vec2(sin(t * .5), cos(t * .37)) * .1;
  return pane(r.xy, vec2(-.4, -.55) + sway, vec2(.3, .17), -.5, .07)
    + pane(r.xy, vec2(-.02, -.2) + sway * 2., vec2(.42, .035), -.62, .05) * .32
    + pane(r.xy, vec2(.62, .5) - sway, vec2(.2, .035), -.6, .05) * .8;
}
float heaven(vec3 r) { return smoothstep(.7, -.8, r.y) * .8 + .1; }`,q=`#version 300 es
precision highp float;
precision highp sampler2D;
uniform vec2 uSize, uCentre, uHalf;
uniform float uDpr, uTime, uDark, uAlpha, uRadius, uK, uPower, uCover, uMelt, uCrack;
uniform vec4 uView, uFade;
uniform vec4 uFrom;
uniform vec2 uHit;
uniform vec4 uIcicle[16];
uniform vec4 uDrop[18];
uniform vec4 uSite[30];
uniform int uSites;
uniform vec3 uDeep, uBase, uCore;
${t}
${n}
float box(vec2 p) {
  vec2 q = abs(p) - uHalf + uRadius;
  return length(max(q, 0.)) + min(max(q.x, q.y), 0.) - uRadius;
}
float smin(float a, float b, float k) {
  float h = max(k - abs(a - b), 0.) / k;
  return min(a, b) - h * h * k * .25;
}
float cone(vec2 p, float r1, float r2, float h) {
  p.x = abs(p.x);
  float b = (r1 - r2) / h, a = sqrt(max(1. - b * b, 0.));
  float k = dot(p, vec2(-b, a));
  if (k < 0.) return length(p) - r1;
  if (k > a * h) return length(p - vec2(0., h)) - r2;
  return dot(p, vec2(a, b)) - r1;
}
// How far the ice has come at this place; it spreads from the point that was touched
float grown(vec2 p) {
  float lag = uFrom.z * length(p - uFrom.xy) / (length(uHalf) * 2.);
  return smoothstep(0., .5, uCover * 1.35 - lag * .8);
}
// Two turned layers hide the grid that value noise shows on a glossy surface
float swell(vec2 p) { return noise(p) * .5 + noise(mat2(.8, .6, -.6, .8) * p * 1.13 + 17.) * .5; }
// What stays the same at a place while the ice comes and goes: lumps, the front's grain, waves in the sheet, ripples
vec4 field(vec2 p) {
  return vec4(
    swell(p * .055 / uK) * .7 + swell(p * .13 / uK + 4.) * .3,
    swell(p * .04 / uK) * .75 + swell(p * .11 / uK + 8.) * .25,
    swell(p * .024 / uK + 2.) * 7. + swell(p * .07 / uK + 7.) * 1.7,
    noise(p * .2));
}
// Trapped air: veils, bubbles strung out towards the core, and clouds
vec3 air(vec2 p) {
  float veil = smoothstep(.075, 0., abs(noise(p * vec2(.021, .05) / uK + 31.) - .5 + (noise(p * .11 / uK) - .5) * .16)) * smoothstep(.45, .8, noise(p * .03 / uK + 12.));
  // Bubbles of very different sizes, gathered in swarms
  vec2 cell = p / (5.2 * uK);
  vec2 id = floor(cell);
  vec2 q = (fract(cell) - .5 - (vec2(hash(id), hash(id + 7.)) - .5) * .7) * 5.2 * uK;
  float swarm = smoothstep(.52, .75, swell(p * .035 / uK + 21.));
  float size = (.25 + 1.15 * pow(hash(id + 3.), 3.)) * mix(uK, 1., .3) * step(1. - .75 * swarm, hash(id + 13.));
  float ring = length(q) - size;
  float bubble = size > .1 ? smoothstep(.55, 0., abs(ring)) * (.45 + .55 * clamp(dot(q, SUN) / size, 0., 1.)) : 0.;
  return vec3(veil, bubble, swell(p * .03 / uK + 3.) * .6 + fbm(p * .08 / uK) * .4);
}
float body(vec2 p, float g, float lump) {
  lump = mix(lump, .45, smoothstep(0., .5, uMelt));
  float low = clamp(p.y / uHalf.y, -1., 1.);
  float fat = uK * uPower * (1.4 + 9.5 * lump) * g * (.85 + .3 * low) * (1. - uMelt * 1.15);
  float d = box(p) - fat + uMelt * 1.5;
  if (p.y > uHalf.y - 10. * uK) {
    for (int i = 0; i < 16; i++) {
      vec4 c = uIcicle[i];
      if (c.z < .5 || abs(p.x - c.x) > c.w * 4. + 8.) continue;
      vec2 q = p - c.xy;
      q.x += sin(q.y * .16 / uK + c.x) * .5 * uK;
      d = smin(d, cone(q, c.w, .55 * uK, c.z), 5. * uK);
    }
    for (int i = 0; i < 18; i++) {
      vec4 c = uDrop[i];
      if (c.z <= 0.) continue;
      vec2 q = p - c.xy;
      q.y *= q.y < 0. ? c.w : 1.;
      d = smin(d, length(q) - c.z, 1.7 * c.z);
    }
  }
  return d;
}
float deep() { return min(uHalf.x, uHalf.y); }
// Reach of the sheet over the glass, 1 where it is closed
float sheet(vec2 p, float g, float grain) {
  float in_ = -box(p);
  float front = deep() * 1.6 * (smoothstep(.02, .95, uCover * mix(1., g, .6)) - smoothstep(.12, .95, uMelt) * 1.1) * (.4 + 1.2 * grain) + 2. * uK + deep() * .8 * smoothstep(.7, 1., uCover) * (1. - smoothstep(.0, .4, uMelt));
  return smoothstep(front, front - 20. * uK, in_);
}
float over(vec2 p, float g, float grain) { return mix(sheet(p, g, grain), 1., smoothstep(-2., 1., box(p))); }
float height(vec2 p, vec4 f, float d, float over_) {
  // A thick rounded rim that slopes down to a thin, gently rolling sheet over the glass
  float w = 9. * uK;
  float x = max(-d, 0.) / w;
  float h = w * sqrt(1. - exp(-2.6 * x));
  float under = smoothstep(uHalf.y - 2., uHalf.y + 6., p.y);
  h *= mix(1., .45 + .55 * exp(-max(x - .7, 0.) * .75), 1. - under) * (.3 + .7 * over_);
  h += (f.z * (1. - under) * over_ * (1. - .5 * uMelt) + sin(p.y * 1.15 / uK + f.w * 3.) * .5 * under) * uK * (1. - exp(-x * 2.));
  return h;
}
uniform vec2 uShift;
vec2 place() { vec2 px = (gl_FragCoord.xy + uShift) / uDpr; px.y = uSize.y - px.y; return px; }

// The surface at one place: slope, distance to the outline, closed or not, clouds inside and cracks
#ifdef BAKED
uniform sampler2D uField, uRight, uBelow, uAir;
uniform ivec2 uCorner;
#endif
struct Ice { vec3 n; float d, there, cloudy, milk, line; };
Ice form(vec2 p) {
  float g = grown(p);
  float e = .7;
  vec2 px = p + vec2(e, 0.), py = p + vec2(0., e);
#ifdef BAKED
  ivec2 at = clamp(ivec2(gl_FragCoord.xy) - uCorner, ivec2(0), textureSize(uField, 0) - 1);
  vec4 f = texelFetch(uField, at, 0);
#else
  vec4 f = field(p);
#endif
  Ice ice = Ice(vec3(0, 0, 1), body(p, g, f.x), 0., 0., 0., 0.);
  float d = ice.d;
  if (d >= .55 || uCover <= 0.) return ice;
#ifdef BAKED
  vec4 fx = f + texelFetch(uRight, at, 0), fy = f + texelFetch(uBelow, at, 0);
  vec3 trapped = texelFetch(uAir, at, 0).xyz;
#else
  vec4 fx = field(px), fy = field(py);
  vec3 trapped = air(p);
#endif
  float there = over(p, g, f.y);
  float h = height(p, f, d, there);
  vec3 n = normalize(vec3(h - height(px, fx, body(px, g, fx.x), over(px, g, fx.y)), h - height(py, fy, body(py, g, fy.x), over(py, g, fy.y)), e));
  float crush = 0.;
  if (uCrack > 0.) {
    float reach = uCrack * length(uHalf) * 2.2 - length(p - uHit);
    vec4 own = vec4(0.);
    float best = 1e9;
    for (int i = 0; i < uSites; i++) {
      float q = distance(p, uSite[i].xy);
      if (q < best) { best = q; own = uSite[i]; }
    }
    float edge = 1e9;
    vec2 wob = (vec2(noise(p * .3), noise(p * .3 + 9.)) - .5) * 1.6;
    for (int i = 0; i < uSites; i++) {
      vec2 to = uSite[i].xy - own.xy;
      float l = length(to);
      if (l > .1) edge = min(edge, dot((uSite[i].xy + own.xy) * .5 - p + wob, to / l));
    }
    float open = smoothstep(0., 10., reach);
    ice.line = smoothstep(.95, .1, edge) * open;
    crush = exp(-edge / (3.5 * uK)) * noise(p * .7) * open * .8;
    n = normalize(n + vec3(own.zw * open, 0.));
  }
  ice.n = n;
  ice.there = there;
  ice.milk = trapped.z;
  ice.cloudy = (smoothstep(.45, .85, ice.milk) * .5 + trapped.x * .75 + trapped.y * .7 * smoothstep(.3, .6, uCover)) * there * (1. - smoothstep(0., .4, uMelt)) + crush;
  return ice;
}`,J=`
${r}
vec4 light(Ice ice, vec2 px) {
  vec2 p = px - uCentre;
  float d = ice.d;
  float gone = 1. - smoothstep(.86, 1., uMelt);

  // Cold air sinking off the block
  float out_ = max(d, 0.);
  float fall = clamp(p.y / uHalf.y * .5 + .5, 0., 1.4);
  float breath = exp(-out_ / (5. + 15. * fall * uK)) * smoothstep(0., 2., d) * uCover * (1. - uMelt);
  if (breath > .003) breath *= smoothstep(.36, .8, fbm(vec2(p.x * .03, p.y * .021 - uTime * .32) / mix(uK, 1., .5)));
  vec4 result = vec4(mix(uBase, uCore, .3), 1.) * breath * (uDark > .5 ? .17 : .26);

  float solid = smoothstep(.55, -.55, d);
  if (solid > 0. && uCover > 0.) {
    vec3 n = ice.n;
    float there = ice.there, cloudy = ice.cloudy, milk = ice.milk, line = ice.line;
    float steep = 1. - n.z;
    vec3 r = 2. * n.z * n - vec3(0., 0., 1.);
    float fresnel = .06 + .94 * pow(steep, 2.6);
    float shine = windows(r, uTime);
    // The window mirrored in the flat of the sheet: slanted bands, bent by every bump they cross
    float slant = dot(p, vec2(.8, .6)) / uK + dot(n.xy, vec2(150., 120.)) - sin(uTime * .33) * 26.;
    float band = abs(fract(slant / 210. + .32) - .5) * 210.;
    float glare = (smoothstep(26., 18., band) + smoothstep(3.5, 1., abs(band - 34.)) * .7) * smoothstep(.35, .05, steep) * there * smoothstep(-6. * uK, -14. * uK, d);
    shine += glare * (uDark > .5 ? .3 : .6);
    float sky = heaven(r);
    // Light that entered top left is gathered on the far side
    float far = pow(clamp(dot(n.xy, SUN), 0., 1.), 1.5);
    float near = pow(clamp(-dot(n.xy, SUN), 0., 1.), 1.4);

    // The freezing front itself is bright
    float front = there * (1. - there) * 4. * smoothstep(1., .1, abs(uCover - .5) * 1.4) * (1. - uMelt);

    vec3 c;
    float a;
    if (uDark > .5) {
      vec3 body_ = mix(uDeep * .55, uBase, .25 + .45 * cloudy);
      a = (.13 + .32 * cloudy + .3 * steep) * there;
      c = body_ * a;
      c += uBase * (far * .75 + sky * fresnel * .8 + front * .22) * there;
      c += uCore * (pow(far, 3.) * .9 + shine * (.3 + fresnel) + cloudy * .16) * there;
      c *= 1. - .55 * near * (1. - shine);
      a = max(a, near * .5 * there);
      c += uCore * line * .85;
      a = max(a, max(c.r, max(c.g, c.b)));
    }
    else {
      a = (.2 + .1 * milk + .2 * cloudy + .8 * pow(steep, 1.1) + near * .45 + front * .16) * there;
      c = mix(mix(uBase, vec3(1), .18), uDeep, clamp(near * 1.25 + steep * .5 - far * .5, 0., 1.));
      c = mix(c, vec3(1), clamp(cloudy * .55 + pow(far, 2.) * .55, 0., 1.));
      float gleam = clamp(shine * (.75 + fresnel) + pow(far, 2.) * .8, 0., 1.) * there;
      a = a + gleam * (1. - a) * .9;
      c = mix(c, vec3(1), gleam);
      c = mix(c, uDeep, line * .8);
      a = max(a, line * .85);
      c *= a;
    }
    c = min(c, vec3(1.)); a = clamp(a, 0., 1.);
    vec4 lit = vec4(min(c, vec3(a)), a) * solid * gone;
    result = lit + result * (1. - lit.a);
  }
  result *= border(px) * uAlpha;
  result += (hash(gl_FragCoord.xy) - .5) / 255. * step(.004, result.a);
  return max(result, 0.);
}`,Y=`${q}${J}
out vec4 color;
void main() { vec2 px = place(); color = light(form(px - uCentre), px); }`,ce=`${q}
layout(location = 0) out vec4 here;
layout(location = 1) out vec4 right;
layout(location = 2) out vec4 below;
layout(location = 3) out vec4 inner;
void main() {
  vec2 p = place() - uCentre;
  here = field(p);
  right = field(p + vec2(.7, 0.)) - here;
  below = field(p + vec2(0., .7)) - here;
  inner = vec4(air(p), 1.);
}`,le=e=>e.replace(`#version 300 es`,`#version 300 es
#define BAKED`),ue=`${q}
layout(location = 0) out vec4 shape;
layout(location = 1) out vec4 inner;
void main() {
  Ice ice = form(place() - uCentre);
  shape = vec4(ice.n.xy, ice.d, ice.there);
  inner = vec4(ice.cloudy, ice.milk, 0., 1.);
}`,de=`${q}${J}
uniform sampler2D uShape, uInner;
out vec4 color;
void main() {
  ivec2 at = ivec2(gl_FragCoord.xy);
  vec4 s = texelFetch(uShape, at, 0);
  vec2 i = texelFetch(uInner, at, 0).xy;
  color = light(Ice(vec3(s.xy, sqrt(max(0., 1. - dot(s.xy, s.xy)))), s.z, s.w, i.x, i.y, 0.), place());
}`,et=[4,4,4,4],X=`#version 300 es
precision highp float;
uniform vec2 uSize, uCentre;
uniform float uBurst, uDpr, uTime, uDark, uAlpha, uK;
uniform vec4 uView, uFade;
vec4 place(vec2 p) { vec2 c = (p + uCentre) / uSize * 2. - 1.; return vec4(c.x, -c.y, 0., 1.); }
`,tt=`${X}
in vec4 spot;
in vec4 face;
in vec4 from;
in vec4 spin;
out vec3 vNormal;
out vec3 vAt;
out float vRim;
out float vRnd;
vec3 turn(vec3 v, vec3 ax, float a) { return v * cos(a) + cross(ax, v) * sin(a) + ax * dot(ax, v) * (1. - cos(a)); }
void main() {
  float drag = (1. - exp(-1.9 * uBurst)) / 1.9;
  vec3 ax = vec3(cos(spin.x), sin(spin.x), 0.);
  vec3 q = turn(turn(spot.xyz, vec3(0, 0, 1), spin.z * drag), ax, spin.y * drag);
  vNormal = turn(turn(face.xyz, vec3(0, 0, 1), spin.z * drag), ax, spin.y * drag);
  float s = 1. / (1. - clamp((q.z + spin.w * drag) / 380., -1., .6));
  vAt = vec3(spot.xy + from.xy, spot.z);
  vRim = spot.w;
  vRnd = face.w;
  gl_Position = place(from.xy + from.zw * drag + vec2(0., 330. * uBurst * uBurst) + q.xy * s);
}`,nt=`
uniform vec3 uDeep, uBase, uCore;
out vec4 color;
${n}
float edge() { vec2 px = gl_FragCoord.xy / uDpr; return border(vec2(px.x, uSize.y - px.y)) * uAlpha; }`,rt=`${X}${nt}
in vec3 vNormal;
in vec3 vAt;
in float vRim;
in float vRnd;
${t}
${r}
void main() {
  vec3 n = normalize(vNormal);
  float back = n.z < 0. ? 1. : 0.;
  // Broken ice is never quite flat
  n.xy += (vec2(noise(vAt.xy * .16 + vRnd * 9.), noise(vAt.xy * .16 + 40.)) - .5) * .22;
  n = normalize(n);
  vec3 f = n * (n.z < 0. ? -1. : 1.);
  vec3 r = 2. * f.z * f - vec3(0., 0., 1.);
  float steep = 1. - f.z;
  float fresnel = .07 + .93 * pow(steep, 2.4);
  float shine = windows(r, uTime);
  float sky = heaven(r);
  float far = pow(clamp(dot(f.xy, SUN), 0., 1.), 1.4);
  float near = pow(clamp(-dot(f.xy, SUN), 0., 1.), 1.3);
  float milk = smoothstep(.5, .85, fbm(vAt.xy * .06 / uK + vRnd * 3.));
  float veil = smoothstep(.07, 0., abs(noise(vAt.xy * vec2(.05, .09) + 11.) - .5)) * .5;
  float rim = smoothstep(.55, 1., vRim);
  float leave = 1. - smoothstep(.6 + .3 * vRnd, 1.2 + .4 * vRnd, uBurst);
  vec3 c;
  float a;
  if (uDark > .5) {
    a = .1 + .24 * milk + .2 * steep + near * .28;
    c = mix(uDeep * .5, uBase, .3 + .4 * milk) * a;
    c += uBase * (far * .6 + sky * fresnel * .6 + rim * .14) + uCore * (shine * (.5 + fresnel) + veil * .3 + pow(far, 3.) * .7 + rim * .1);
    c *= mix(1., .5, back);
    a = max(a, max(c.r, max(c.g, c.b)));
  }
  else {
    a = .16 + .16 * milk + steep * .75 + near * .35 + rim * .1;
    c = mix(mix(uBase, vec3(1), .3), uDeep, clamp(near * 1.2 + steep * .5 - far * .4 + rim * .12, 0., 1.));
    c = mix(c, vec3(1), clamp(milk * .4 + veil + pow(far, 2.) * .4, 0., .9));
    float gleam = clamp(shine * (.7 + fresnel), 0., 1.);
    a += gleam * (1. - a);
    c = mix(c, vec3(1), gleam) ;
    a *= mix(1., .6, back);
    c *= a;
  }
  a = clamp(a, 0., 1.);
  color = vec4(min(c, vec3(a)), a) * edge() * leave;
}`,it=`${X}
in vec4 spot;
in vec4 kind;
out float vGlow;
void main() {
  float slow = 2.2 + kind.y * 2.;
  float drag = (1. - exp(-slow * uBurst)) / slow;
  vec2 p = spot.xy + spot.zw * drag + vec2(0., (60. + 190. * kind.z) * uBurst * uBurst);
  vGlow = (1. - smoothstep(.35, .7 + .8 * kind.w, uBurst)) * (.3 + .7 * pow(.5 + .5 * sin(uBurst * (16. + 22. * kind.y) + kind.w * 30.), 4.));
  gl_PointSize = (2. + kind.z * 5.) * uDpr;
  gl_Position = vGlow > .004 ? place(p) : vec4(2., 2., 2., 1.);
}`,at=`${X}${nt}
in float vGlow;
void main() {
  vec2 p = gl_PointCoord * 2. - 1.;
  float r = dot(p, p);
  if (r > 1.) discard;
  float core = exp(-r * 20.);
  float a = clamp((core + exp(-r * 5.) * (1. - r) * .35) * vGlow, 0., 1.) * edge();
  vec3 c = uDark > .5 ? mix(uBase, uCore, core) : mix(uBase, uDeep, core * .6);
  color = vec4(c * a, a);
}`,[ot,st]=[le(Y),le(ue)],[ct,lt]=[26,100],ut=[`spot`,`face`,`from`,`spin`],Z=[`spot`,`kind`],Q,$=(e,t)=>t.len*R(.12+t.delay*.3,1.05,e.cover)*(1-R(.05,.95,e.melt));function dt(e,t,n={}){return function(e,t,n,r){let a=f(!1),o=[],c=0,l=0,u=0,d=!1,k=!1,_,S=!0,x=b(),z=1,E,D,O;function N(e){e?_??=C():(_?.(),_=void 0)}function P(e,t){z=m(t);let n=w(t,z),r=w(e.el,z);return e.x=r.left+r.width/2-n.left,e.y=r.top+r.height/2-n.top,Math.abs(r.width-e.w)<.6&&Math.abs(r.height-e.h)<.6?!1:(e.w=r.width,e.h=r.height,e.r=Math.min(parseFloat(getComputedStyle(e.el).borderTopLeftRadius)||0,e.w/2,e.h/2),e.k=L(Math.sqrt(Math.min(e.w,e.h)/150),.45,1),!0)}function I(e,t,n){let r=o.find(e=>e.el===t),i=e.parentElement??t;return r?r.ink.css!==n&&(r.ink=U(i,n)):(r={el:t,ink:U(i,n),w:0,h:0,r:0,x:0,y:0,k:1,from:void 0,hit:{x:0,y:0},power:1,phase:`rest`,held:!1,age:0,start:0,wait:0,cover:0,melt:0,crack:0,burst:-1,chill:0,alpha:1,reduced:!1},o.push(r),P(r,e),D?.observe(t)),r.reduced=matchMedia(`(prefers-reduced-motion: reduce)`).matches,r}function T(e,t){let n=e.chill?.14+.48*e.chill:0,i=e.cover;if(e.age+=t,e.burst>=0&&(e.burst+=t)>1.7&&(e.burst=-1),e.reduced){let t=e.phase===`freeze`?j:.7,i=e.phase===`rest`?0:R(0,.4,e.age)*(e.held?1:1-R(t,t+.8,e.age));return e.phase!==`rest`&&!e.held&&e.age>t+.8&&(e.phase=`rest`),e.cover||(e.cover=.8,r.grow(e)),e.alpha=Math.max(i,n*1.2),!e.alpha&&e.phase===`rest`&&(e.cover=0),e.phase!==`rest`&&!(e.held&&e.age>.4)}e.alpha=1;let a=e.cover<.001,{phase:o,start:s}=e;if(o!==`thaw`&&(e.melt=Math.max(0,e.melt-t*3)),o!==`shatter`&&(e.crack=0),o===`freeze`){let t=L(e.age/g);e.cover=e.held||e.age<A?s+(1-s)*(1-(1-t)**1.7):1+(n-1)*R(A,6.8,e.age),!e.held&&e.age>6.8&&(e.phase=`rest`)}else if(o===`rest`)e.wait-=t,e.wait<=0&&(e.cover+=L(n-e.cover,-t*.6,t*.5));else{let t=Math.max(s,o===`shatter`?1:.8),n=(t-s)*ee;e.cover=e.age<n?s+(t-s)*(1-(1-e.age/n)**2):t;let i=e.age-n;o===`shatter`&&i>0?(e.crack||r.crack(e),e.crack=L(i/M,.001),i>M&&(r.burst(e),function(e){let{hit:t,k:n}=e,r=-t.x/e.w*3*n,i=-t.y/e.h*3*n,a=e=>({transform:`translate(${(r*e).toFixed(2)}px, ${(i*e+e*1.2*n).toFixed(2)}px) scale(${(1-e*.014).toFixed(4)})`});e.el.animate([a(0),{...a(1),offset:.16},{...a(-.45),offset:.42},{...a(.15),offset:.7},a(0)],{duration:420,easing:`ease-out`,composite:`add`})}(e),Object.assign(e,{phase:`rest`,crack:0,cover:0,burst:0,wait:.9,from:void 0}))):o===`thaw`&&i>0&&(e.melt||r.melt(e),e.melt=L(i/te,.001),i>te&&Object.assign(e,{phase:`rest`,melt:0,cover:0,wait:.5,from:void 0}))}a&&e.cover>0&&r.grow(e);let c=e.age>g&&(e.held||e.age<A);return e.phase!==`rest`&&!c||e.burst>=0||e.cover!==i||e.wait>0&&n>0}function B(t){c=0;let n=e.value,i=n?.getContext(`2d`);if(!n||!i)return H();if(!S)return function(){N(!1);for(let e=500;e&&o.filter(e=>T(e,.04)||e.phase===`freeze`&&!e.held).length;e--);o.some(e=>e.chill||e.held)||H()}();if(d&&(k=F()),t-l<(d?30:k?13:0)){c=requestAnimationFrame(B);return}let a=L((t-l)/1e3,.001,.045);l=t,o.every(e=>e.reduced)||(u+=a);let s=n.offsetWidth,f=n.offsetHeight;z=m(n);let _=h(z,k?1.5:2),v=Math.round(s*_),y=Math.round(f*_);(n.width!==v||n.height!==y)&&(n.width=v,n.height=y);let b=!1;for(let e of o)T(e,a)&&(b=!0);i.setTransform(1,0,0,1,0,0),i.globalAlpha=1,i.globalCompositeOperation=`source-over`,i.clearRect(0,0,v,y),i.setTransform(_,0,0,_,0,0),r.draw({ctx:i,dt:a,time:u,w:s,h:f,dpr:_,view:p(w(n,z),x.of(n),z,s,f),light:k},o)&&(b=!0),d=!b,N(b),b||o.some(e=>!e.reduced&&(e.cover>0||e.chill))?c=requestAnimationFrame(B):o.some(e=>e.chill||e.held)||H()}function V(){if((d||!a.value)&&(k=F()),a.value=!0,d=!1,!E){x.reset(),e.value&&(O=v(e.value,e=>{S=e,e&&V()})),E=new MutationObserver(()=>{let t=e.value?.parentElement;if(t){for(let e of o)e.ink=U(t,e.ink.css);V()}}),E.observe(document.documentElement,{attributes:!0,attributeFilter:[`class`,`style`,`data-theme`]}),D=new ResizeObserver(()=>{let t=e.value;if(t&&a.value){x.reset();for(let e of o)P(e,t)&&e.cover&&r.grow(e);V()}}),e.value&&D.observe(e.value);for(let e of o)D.observe(e.el)}c||=(l=performance.now(),requestAnimationFrame(B))}function H(){c&&cancelAnimationFrame(c),c=0,N(!1),E?.disconnect(),D?.disconnect(),O?.(),E=D=O=void 0,S=!0,o.length=0,r.clear(),a.value=!1,e.value&&(e.value.width=e.value.height=0)}return i(H),{trigger:function(r,i={}){let a=e.value,o=i.target??t();if(!a||!o||typeof window>`u`)return;let c=s(n),l=L(i.intensity??c.intensity??1,0,2);if(!l)return;let u=I(a,o,i.color??c.color??`#7dd3fc`);P(u,a);let d=w(a,z),f=r&&y(r,z),p=f&&{x:L(f.x-d.left-u.x,-u.w/2,u.w/2),y:L(f.y-d.top-u.y,-u.h/2,u.h/2)},m=i.preset??`freeze`;(u.reduced||u.phase!==m||m===`freeze`)&&(u.age=u.reduced&&u.cover&&m!==`freeze`?.4:0,u.phase=m,u.held=m===`freeze`&&!!(i.hold??c.hold),u.power=l,u.start=u.cover,(p||m===`shatter`)&&(u.hit=p??{x:0,y:0}),u.cover||(u.from=p),V())},release:function(e){for(let t of o)!t.held||e&&t.el!==e||(t.held=!1,t.reduced?t.age=j:t.age>g&&(t.age=A));o.length&&V()},setChill:function(r,i={}){let a=e.value,c=i.target??t();if(typeof window<`u`){for(let e of o)e.chill=0;a&&c&&r>0&&(I(a,c,i.color??s(n).color??`#7dd3fc`).chill=L(r)),o.length&&V()}},stop:H,active:a}}(e,t,n,function(){let e,t=new Map;function n(e){e.loose?.mesh.free(),e.loose?.sparks.free(),e.loose=void 0}function r(){return e?.leave(),e=((!Q||Q.lost||!Q.ok&&!Q.users)&&(Q=new re),Q),e.users++,e}function i(e,t,n){let{k:r}=e;for(let i of t.icicles)!e.melt||e.melt>.85?i.swell=Math.max(0,i.swell-n*4):i.next>0?i.next-=n:(i.swell+=n*2.6,i.swell>=1&&t.drops.length<10&&(t.drops.push({x:i.x,y:e.h/2+$(e,i)+2.2*r,vy:12,r:(1.5+.4*i.wide/r)*r*I(.8,1.1)}),i.swell=0,i.next=I(.15,.9)));let i=0;for(let r of t.drops)r.vy+=780*n,r.y+=r.vy*n,r.y<e.h/2+96&&(t.drops[i++]=r);t.drops.length=i;let{icicleData:a,dropData:o}=t;a.fill(0),o.fill(0);let s=0;t.icicles.forEach((t,n)=>{let i=$(e,t);a.set([t.x,e.h/2-r,i,t.wide*R(0,.4,e.cover)*(1-.7*e.melt)],n*4),t.swell>0&&s<18&&o.set([t.x,e.h/2+i+1.4*r*t.swell,(.5+1.5*t.swell)*r,.85],s++*4)}),t.wet=s+t.drops.length>0;for(let n of t.drops)s<18&&o.set([n.x,n.y,n.r*(1-R(e.h/2+60,e.h/2+92,n.y)),L(1-n.vy/700,.45,.9)],s++*4)}function a(e,t,r){let{view:i}=r,a=i.gl,o=i.open(e),[s,c,l,u]=e.view,d=[s>0?t.x-t.w/2-s:99,c>0?t.y-t.h/2-c:99,l<e.w?l-t.x-t.w/2:99,u<e.h?u-t.y-t.h/2:99].map(e=>L(e*.6,4,24)),f=(n,r,f,p)=>{let m=i.program(n,r,f,p);if(!m)return;let{at:h}=m;return a.useProgram(m.id),a.uniform2f(h.uSize??null,e.w,e.h),a.uniform2f(h.uCentre??null,t.x,t.y),a.uniform1f(h.uDpr??null,o.dpr),a.uniform4f(h.uView??null,s,c,l,u),a.uniform4fv(h.uFade??null,d),a.uniform1f(h.uTime??null,e.time%900),a.uniform1f(h.uDark??null,+!!t.ink.dark),a.uniform1f(h.uAlpha??null,t.alpha),a.uniform1f(h.uK??null,t.k),a.uniform1f(h.uBurst??null,t.burst),W(a,h.uDeep,t.ink.deep),W(a,h.uBase,t.ink.base),W(a,h.uCore,t.ink.core),h},p=(e,n,o)=>{let s=f(e,n);s&&(a.uniform2f(s.uShift??null,0,0),a.uniform2f(s.uHalf??null,t.w/2,t.h/2),a.uniform1f(s.uRadius??null,t.r),a.uniform1f(s.uPower??null,.5+.5*t.power),a.uniform1f(s.uCover??null,t.cover),a.uniform1f(s.uMelt??null,t.melt),a.uniform1f(s.uCrack??null,t.crack&&r.shards.length?t.crack:0),a.uniform4f(s.uFrom??null,t.from?.x??0,t.from?.y??0,+!!t.from,0),a.uniform2f(s.uHit??null,t.hit.x,t.hit.y),a.uniform4fv(s.uIcicle??null,r.icicleData),a.uniform4fv(s.uDrop??null,r.dropData),a.uniform4fv(s.uSite??null,r.sites),a.uniform1i(s.uSites??null,r.shards.length),a.uniform1i(s.uShape??null,0),a.uniform1i(s.uInner??null,1),o?.(s),i.fill())},m=e=>e.forEach((e,t)=>{a.activeTexture(a.TEXTURE0+t),a.bindTexture(a.TEXTURE_2D,e)}),h=()=>{let n=ct*Math.max(1,t.power),s=Math.max(0,Math.floor((t.x-t.w/2-n)*o.dpr)),c=Math.min(o.w,Math.ceil((t.x+t.w/2+n)*o.dpr)),l=Math.max(0,Math.floor((e.h-t.y-t.h/2-lt)*o.dpr)),u=Math.min(o.h,Math.ceil((e.h-t.y+t.h/2+n)*o.dpr)),d=[s,c,l,u,t.x,t.y,t.k,o.dpr].join();if(r.fields?.key===d)return!0;let[f,m]=[Math.max(1,c-s),Math.max(1,u-l)];if(r.fields?.w!==f||r.fields.h!==m){r.fields?.free();let e=i.layers(f,m,[`four`,`four`,`four`,`bytes`]);r.fields=e&&{...e,key:d,corner:[s,l]}}return r.fields?(Object.assign(r.fields,{key:d,corner:[s,l]}),a.bindFramebuffer(a.FRAMEBUFFER,r.fields.fbo),a.viewport(0,0,f,m),a.disable(a.BLEND),p(`fields`,ce,e=>a.uniform2f(e.uShift??null,s,l)),a.enable(a.BLEND),a.bindFramebuffer(a.FRAMEBUFFER,null),a.viewport(0,0,o.w,o.h),!0):!1},k=(e,t,n)=>{if(!r.fields)return p(e,t);m(r.fields.textures);let{corner:i}=r.fields;p(`${e} baked`,n,e=>{[`uField`,`uRight`,`uBelow`,`uAir`].forEach((t,n)=>a.uniform1i(e[t]??null,n)),a.uniform2i(e.uCorner??null,...i)})};if(t.cover>0){let n=r.wet||t.melt||t.crack?``:[t.cover,t.power,t.w,t.h,t.r,t.k,t.x,t.y,e.w,o.w,o.h].join(),s=!!n&&n===r.look;s||(r.kept=!1),r.look=n,s&&!r.kept&&((r.layers?.w!==o.w||r.layers.h!==o.h)&&(r.layers?.free(),r.layers=i.layers(o.w,o.h,[`four`,`two`])),r.layers&&(h(),a.bindFramebuffer(a.FRAMEBUFFER,r.layers.fbo),a.disable(a.BLEND),k(`surface`,ue,st),a.enable(a.BLEND),a.bindFramebuffer(a.FRAMEBUFFER,null),r.kept=!0,r.fields?.free(),r.fields=void 0,i.program(`shard`,rt,tt,ut),i.program(`spark`,at,it,Z))),r.kept&&r.layers?(m(r.layers.textures),p(`relight`,de)):(h(),k(`glacier`,Y,ot))}if(r.loose&&t.burst>=0){if(f(`shard`,rt,`#version 300 es
precision highp float;
uniform vec2 uSize, uCentre;
uniform float uBurst, uDpr, uTime, uDark, uAlpha, uK;
uniform vec4 uView, uFade;
vec4 place(vec2 p) { vec2 c = (p + uCentre) / uSize * 2. - 1.; return vec4(c.x, -c.y, 0., 1.); }

in vec4 spot;
in vec4 face;
in vec4 from;
in vec4 spin;
out vec3 vNormal;
out vec3 vAt;
out float vRim;
out float vRnd;
vec3 turn(vec3 v, vec3 ax, float a) { return v * cos(a) + cross(ax, v) * sin(a) + ax * dot(ax, v) * (1. - cos(a)); }
void main() {
  float drag = (1. - exp(-1.9 * uBurst)) / 1.9;
  vec3 ax = vec3(cos(spin.x), sin(spin.x), 0.);
  vec3 q = turn(turn(spot.xyz, vec3(0, 0, 1), spin.z * drag), ax, spin.y * drag);
  vNormal = turn(turn(face.xyz, vec3(0, 0, 1), spin.z * drag), ax, spin.y * drag);
  float s = 1. / (1. - clamp((q.z + spin.w * drag) / 380., -1., .6));
  vAt = vec3(spot.xy + from.xy, spot.z);
  vRim = spot.w;
  vRnd = face.w;
  gl_Position = place(from.xy + from.zw * drag + vec2(0., 330. * uBurst * uBurst) + q.xy * s);
}`,ut)){a.bindVertexArray(r.loose.mesh.vao),a.enable(a.CULL_FACE);for(let e of[a.FRONT,a.BACK])a.cullFace(e),a.drawArrays(a.TRIANGLES,0,r.loose.mesh.count);a.disable(a.CULL_FACE)}f(`spark`,at,`#version 300 es
precision highp float;
uniform vec2 uSize, uCentre;
uniform float uBurst, uDpr, uTime, uDark, uAlpha, uK;
uniform vec4 uView, uFade;
vec4 place(vec2 p) { vec2 c = (p + uCentre) / uSize * 2. - 1.; return vec4(c.x, -c.y, 0., 1.); }

in vec4 spot;
in vec4 kind;
out float vGlow;
void main() {
  float slow = 2.2 + kind.y * 2.;
  float drag = (1. - exp(-slow * uBurst)) / slow;
  vec2 p = spot.xy + spot.zw * drag + vec2(0., (60. + 190. * kind.z) * uBurst * uBurst);
  vGlow = (1. - smoothstep(.35, .7 + .8 * kind.w, uBurst)) * (.3 + .7 * pow(.5 + .5 * sin(uBurst * (16. + 22. * kind.y) + kind.w * 30.), 4.));
  gl_PointSize = (2. + kind.z * 5.) * uDpr;
  gl_Position = vGlow > .004 ? place(p) : vec4(2., 2., 2., 1.);
}`,Z)&&(a.bindVertexArray(r.loose.sparks.vao),a.drawArrays(a.POINTS,0,r.loose.sparks.count))}else r.loose&&n(r);a.bindVertexArray(null),i.copy(e,o)}return{grow:function(n){if((!e||e.lost)&&r(),!e?.ok)return;let{w:i,r:a,k:o}=n,s=i-a*1.1,c=Math.round(L(s/(13*o),3,16)),l=Math.random()*9,u=Array.from({length:c},(e,t)=>{let r=(t+I(.2,.8))/c,i=(6+34*(.5+.5*Math.sin(r*s/(24*o)+l))**1.5*I(.55,1)+I(0,6))*o*(.5+.5*Math.min(1.5,n.power));return{x:(r-.5)*s,len:i,wide:(2.1+.095*i/o+I(0,.9))*o,delay:Math.random(),next:I(0,.5),swell:0}}),d=t.get(n);t.set(n,{shards:[],...d?.view===e?d:void 0,view:e,icicles:u,drops:[],look:``,kept:!1,wet:!1,sites:new Float32Array(120),icicleData:new Float32Array(64),dropData:new Float32Array(72)})},crack:function(e){let n=t.get(e);if(!n)return;let r=11*e.k*e.power;n.shards=function(e,t,n,r,i){let a=[],o=Math.hypot(t/2+Math.abs(r.x),n/2+Math.abs(r.y)),s=I(0,O);for(let e=0;a.length<i&&e<i*14;e++){let c=o*((e%(i*2)+.6)/(i*2))**1.15*I(.85,1.15),l=s+e*2.39996+I(-.3,.3),u=r.x+Math.cos(l)*c,d=r.y+Math.sin(l)*c;Math.abs(u)<t/2&&Math.abs(d)<n/2&&a.push({x:u,y:d})}let c=[];for(let t of a){let n=e;for(let e of a)e!==t&&n.length&&(n=ae(n,t,e));if(n.length<6)continue;let r=0,i=0;for(let e=0;e<n.length;e+=2)r+=n[e]/(n.length/2),i+=n[e+1]/(n.length/2);let o=1/0;for(let e=0;e<n.length;e+=2){let t=(e+2)%n.length,a=n[t]-n[e],s=n[t+1]-n[e+1],c=Math.hypot(a,s);c>.01&&(o=Math.min(o,Math.abs((r-n[e])*s-(i-n[e+1])*a)/c))}c.push({x:r,y:i,site:t,poly:n,inner:Math.max(.5,o)})}return c}(function(e,t,n){let r=[],i=n>1?5:0;for(let a=0;a<4;a++){let o=(a===1||a===0?1:-1)*(e/2-n),s=(a===1||a===2?1:-1)*(t/2-n);for(let e=0;e<=i;e++){let t=-Math.PI/2+(a+(i?e/i:.5))*Math.PI/2,c=i?n:n*Math.SQRT2;r.push(o+Math.cos(t)*c,s+Math.sin(t)*c)}}return r}(e.w+r,e.h+r,e.r+r/2),e.w+r,e.h+r,e.hit,Math.min(30,oe(e.w,e.h)-2)),n.shards.forEach((e,t)=>n.sites.set([e.site.x,e.site.y,I(-.09,.09),I(-.09,.09)],t*4))},burst:function(e){let r=t.get(e);if(!r||!r.view.ok||!r.shards.length)return;n(r);let{mesh:i,sparks:a}=function(e,t,n){let{hit:r,k:i}=e,a=[],o=Math.hypot(e.w,e.h)/2,s=[],c=0,l=(e,t,n)=>{let a=e-r.x,l=t-r.y,u=Math.hypot(a,l)+.01,d=(60+165*Math.exp(-u/o*1.5))*(.55+.45*i)*I(.75,1.3)*n;s=[e,t,a/u*d+I(-22,22),l/u*d*.9-I(20,80),Math.atan2(l,a)+Math.PI/2+I(-.7,.7),I(1.8,5.5)*n*(Math.random()<.8?1:-1),I(-2.6,2.6),I(-50,170)],c=Math.random()},u=(...e)=>{let[t,n,r]=e,i=n[0]-t[0],o=n[1]-t[1],l=n[2]-t[2],u=r[0]-t[0],d=r[1]-t[1],f=r[2]-t[2],p=o*f-l*d,m=l*u-i*f,h=i*d-o*u,k=Math.hypot(p,m,h);if(k<1e-6)return;let _=e.reduce((e,t)=>e+t[0],0),v=e.reduce((e,t)=>e+t[1],0),y=e.reduce((e,t)=>e+t[2],0),b=p*_+m*v+h*y<0?-1:1;p*=b/k,m*=b/k,h*=b/k;for(let t=1;t<e.length-1;t++){let n=b>0?[e[0],e[t+1],e[t]]:[e[0],e[t],e[t+1]];for(let e of n)a.push(e[0],e[1],e[2],e[3],p,m,h,c,...s)}},d=(e,t,n,r,a)=>{let o=e.length/2,s=1-Math.min(.5,3.4*i/r),c=[],l=[],d=[],f=[],p=I(-.12,.12);for(let r=0;r<o;r++){let i=(e[r*2]-t)*.985,o=(e[r*2+1]-n)*.985,u=a/2*(1+p*Math.sign(i));c.push([i*s*I(.94,1.02),o*s*I(.94,1.02),u,.2]),l.push([i,o,u*I(.2,.7),1]),d.push([i*.97,o*.97,-u*I(.3,.7),1]),f.push([i*s,o*s,-u,.2])}u(...c),u(...f);for(let e=0;e<o;e++){let t=(e+1)%o;u(c[e],c[t],l[t],l[e]),u(l[e],l[t],d[t],d[e]),u(d[e],d[t],f[t],f[e])}};for(let e of t)l(e.x,e.y,1),d(e.poly,e.x,e.y,e.inner,Math.min(11*i,4*i+e.inner*.5));for(let t of n){if(t.len<3)continue;let n=e.h/2+t.len*.4;l(t.x,n,.8);let r=[0,t.len*.6,0,1],i=Array.from({length:6},(e,n)=>[Math.cos(n*1.0472)*t.wide,-t.len*.4,Math.sin(n*1.0472)*t.wide,.8]);i.forEach((e,t)=>u(e,i[(t+1)%6],r)),u(...i)}let f=Math.round(L(e.w*e.h/900,12,34)*Math.min(1.4,e.power));for(let e=0;e<f;e++){let e=t[Math.floor(Math.random()*t.length)],n=Math.floor(Math.random()*e.poly.length/2)*2;l(e.poly[n],e.poly[n+1],I(1,1.8));let r=I(1.2,4.4)*(.5+.5*i),a=3+Math.floor(Math.random()*3);d(Array.from({length:a},(e,t)=>[Math.cos(t/a*6.283)*r*I(.6,1.5),Math.sin(t/a*6.283)*r*I(.6,1.5)]).flat(),0,0,r,r*.9)}let p=[],m=Math.round(L(40+e.w*e.h/420,46,170)*Math.min(1.4,e.power));for(let e=0;e<m;e++){let e=t[Math.floor(Math.random()*t.length)],n=Math.floor(Math.random()*e.poly.length/2)*2,a=e.poly[n],o=e.poly[n+1],s=Math.atan2(o-r.y,a-r.x)+I(-.7,.7),c=I(40,290)*(.5+.5*i);p.push(a,o,Math.cos(s)*c,Math.sin(s)*c-35,0,Math.random(),Math.random()**2,Math.random())}return{mesh:new Float32Array(a),sparks:new Float32Array(p)}}(e,r.shards,r.icicles.map(t=>({...t,len:$(e,t)})));r.loose={mesh:r.view.array(i,et),sparks:r.view.array(a,[4,4])},r.shards=[]},melt(e){for(let n of t.get(e)?.icicles??[])n.next=I(0,.7)},draw(n,o){let s=!1;for(let c of o){let o=t.get(c);if(o?.view.lost){let t=e&&!e.lost?e:r();t.ok&&Object.assign(o,{view:t,look:``,kept:!1,layers:void 0,fields:void 0,loose:void 0})}!o||!o.view.ok?ie(n,c):(i(c,o,n.dt),o.drops.length&&(s=!0),(c.cover>0||o.loose)&&a(n,c,o))}return s},clear(){for(let e of t.values())e.view.ok&&(n(e),e.layers?.free(),e.fields?.free());t.clear(),e?.leave(),e=void 0}}}())}var en=e({__name:`Frost`,props:{triggerOn:{default:void 0},preset:{default:`freeze`},color:{default:`#7dd3fc`},intensity:{default:1},spread:{default:84},chill:{default:0},hold:{type:Boolean,default:!1},target:{default:void 0},disabled:{type:Boolean,default:!1}},emits:[`start`,`end`],setup(e,{expose:t,emit:n}){let r=e,a=n,s=d(`root`),p=f(null),{trigger:m,release:h,setChill:k,active:_}=dt(p,function(){let e=s.value;return e?(r.target?e.querySelector(r.target):null)??(e.firstElementChild instanceof HTMLElement?e.firstElementChild:e):null},x(()=>({color:r.color,intensity:r.intensity,hold:r.hold}))),v;function y(e){v={x:e.clientX,y:e.clientY,at:performance.now()}}function b(e,t){if(r.disabled)return;let n=v&&performance.now()-v.at<800?v:void 0;m(e??n,{preset:r.preset,...t})}let w=f(!1),C;return o(()=>{C=new IntersectionObserver(([e])=>{w.value=!!e?.isIntersecting}),s.value&&C.observe(s.value)}),i(()=>C?.disconnect()),G(()=>[r.chill,r.disabled,w.value,r.color],([e,t,n])=>{k(t||!n?0:e)}),G(()=>r.hold,e=>e||h()),G(()=>r.triggerOn,()=>b()),G(_,e=>{a(e?`start`:`end`)}),t({trigger:b,release:h}),(t,n)=>(K(),u(`span`,{ref_key:`root`,ref:s,class:`relative inline-flex`,onPointerdownCapture:y},[c(t.$slots,`default`),l(`canvas`,{ref_key:`canvas`,ref:p,width:`0`,height:`0`,"aria-hidden":`true`,class:`pointer-events-none absolute z-10`,style:S({inset:`-${e.spread}px`,width:`calc(100% + ${e.spread*2}px)`,height:`calc(100% + ${e.spread*2}px)`})},null,4)],544))}}),tn={class:`grid h-full place-items-center`},nn={class:`flex h-36 w-57 flex-col justify-between rounded-2xl bg-linear-150 from-[#ec5a2c] to-[#b9350f] p-4 text-white shadow-xl shadow-black/20`},rn={class:`flex items-center justify-between text-sm font-medium`},an=e({__name:`Ice`,setup(e,{expose:t}){let n=f(!1),r=d(`fx`);return t({play:function(){n.value=!n.value,r.value?.trigger(void 0,{preset:n.value?`freeze`:`shatter`})}}),(e,t)=>{let n=z(`UIcon`);return K(),u(`div`,tn,[k(en,{ref_key:`fx`,ref:r,hold:``},{default:se(()=>[l(`div`,nn,[l(`div`,rn,[t[0]||=a(` Harbour `,-1),k(n,{name:`i-lucide-nfc`,class:`size-5 opacity-80`})]),t[1]||=l(`div`,null,[l(`p`,{class:`font-mono text-sm tracking-wider`},` •••• 4821 `),l(`p`,{class:`mt-1 text-xs opacity-80`},` Mila Jansen `)],-1)])]),_:1},512)])}}});export{an as default};