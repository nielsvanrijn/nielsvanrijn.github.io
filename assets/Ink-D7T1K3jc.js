import{A as e,G,I as ee,K as te,N as i,P as a,Q as o,R as s,S as c,T as l,W as u,X as d,a as f,c as p,i as _,k as h,l as g,m,o as v,r as y,s as b,tt as x,u as S,x as C,z}from"./index-ZbnSUCXA.js";var T={needs:[`webgl2`,`float-targets`],without:`lighter`,slow:`lighter`},E={density:2,area:16e5,cell:3,cells:26e3,fine:1.5,inks:42e4},D={density:1.25,area:5e5,cell:4,cells:13e3,fine:1,inks:17e4},O={step:.0125,gap:0,rest:0,solves:8},k={step:.028,gap:12.5,rest:28,solves:5},A=96,j=7,M=16,N=.5,P=.8,F=[1];for(let e=1;e<O.solves;e++)F.push(1/(1-.9322**2*F[e-1]/(e>1?4:2)));var I=`#version 300 es
in vec2 corner;
out vec2 uv;
void main() {
  uv = corner * .5 + .5;
  gl_Position = vec4(corner, 0., 1.);
}`,t=`#version 300 es
in vec2 corner;
uniform sampler2D busy;
uniform vec2 tile;
uniform vec4 place;
out vec2 uv;
void main() {
  int cols = textureSize(busy, 0).x;
  ivec2 at = ivec2(gl_InstanceID % cols, gl_InstanceID / cols);
  uv = min((vec2(at) + corner * .5 + .5) * tile, 1.);
  gl_Position = texelFetch(busy, at, 0).r > .5 ? vec4(uv * place.xy + place.zw, 0., 1.) : vec4(2., 2., 0., 1.);
}`,n=`#version 300 es
precision highp float;
precision highp sampler2D;
in vec2 uv;
out vec4 color;
uniform vec2 size;
uniform float cell;
`,r=`
uniform vec4 boxes[3];
uniform vec2 boxInfo[3];
float box(vec2 p, vec4 b, float r) {
  vec2 q = abs(p - b.xy) - b.zw + r;
  return length(max(q, 0.)) + min(max(q.x, q.y), 0.) - r;
}
float solid(vec2 p) {
  float s = 0.;
  for (int i = 0; i < 3; i++) if (boxInfo[i].y > 0.) s = max(s, boxInfo[i].y * step(box(p, boxes[i], boxInfo[i].x), -.35 * cell));
  return s;
}`,ne=`${n}${r}
void main() {
  vec2 p = uv * size * cell;
  color = vec4((solid(p) + 2. * solid(p - vec2(cell, 0)) + 4. * solid(p + vec2(cell, 0)) + 8. * solid(p - vec2(0, cell)) + 16. * solid(p + vec2(0, cell))) / 255.);
}`,R=`
uniform sampler2D walls;
int wall() {
  return int(texelFetch(walls, ivec2(gl_FragCoord.xy), 0).r * 255. + .5);
}
// The pressure around a cell; a wall gives back the cell's own
vec4 around(sampler2D t, float c) {
  vec2 e = 1. / size;
  int w = wall();
  return vec4(
    (w & 2) > 0 ? c : texture(t, uv - vec2(e.x, 0)).r, (w & 4) > 0 ? c : texture(t, uv + vec2(e.x, 0)).r,
    (w & 8) > 0 ? c : texture(t, uv - vec2(0, e.y)).r, (w & 16) > 0 ? c : texture(t, uv + vec2(0, e.y)).r);
}`,re=`
float hash(vec2 p) {
  p = fract(p * vec2(.1031, .1030));
  p += dot(p, p.yx + 33.33);
  return fract((p.x + p.y) * p.x);
}
float slope(vec2 i, vec2 f) {
  float a = hash(i) * 6.2832;
  return dot(vec2(cos(a), sin(a)), f);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p), u = f * f * f * (f * (f * 6. - 15.) + 10.);
  return 1.5 * mix(mix(slope(i, f), slope(i + vec2(1, 0), f - vec2(1, 0)), u.x), mix(slope(i + vec2(0, 1), f - vec2(0, 1)), slope(i + 1., f - 1.), u.x), u.y);
}`,ie=`
vec4 sharp(sampler2D t, vec2 at, vec2 res) {
  vec2 p = at * res, c = floor(p - .5) + .5, f = p - c;
  vec2 w0 = f * (-.5 + f * (1. - .5 * f)), w1 = 1. + f * f * (-2.5 + 1.5 * f);
  vec2 w2 = f * (.5 + f * (2. - 1.5 * f)), w3 = f * f * (-.5 + .5 * f);
  vec2 w12 = w1 + w2, a = (c - 1.) / res, b = (c + w2 / w12) / res, d = (c + 2.) / res;
  vec4 mid = texture(t, b);
  vec4 sum = mid * w12.x * w12.y
    + texture(t, vec2(b.x, a.y)) * w12.x * w0.y + texture(t, vec2(a.x, b.y)) * w0.x * w12.y
    + texture(t, vec2(d.x, b.y)) * w3.x * w12.y + texture(t, vec2(b.x, d.y)) * w12.x * w3.y;
  return sum / (w12.x * w12.y + w12.x * w0.y + w0.x * w12.y + w3.x * w12.y + w12.x * w3.y);
}`,ae=`${n}${R}${re}
uniform sampler2D vel, dye;
uniform float dt, time, rise, swirl, turbulence, damp, scale;
vec2 near(float x, float y) {
  return texture(vel, uv + vec2(x, y) / size).xy;
}
float curl(vec2 l, vec2 r, vec2 t, vec2 b) {
  return (r.y - l.y - b.x + t.x) * .5;
}
void main() {
  vec2 e = 1. / size, p = uv * size * cell;
  if ((wall() & 1) > 0) { color = vec4(0); return; }
  vec2 m = near(0., 0.), v = texture(vel, uv - m * dt * e / cell).xy;
  float ink = min(texture(dye, uv).r, 1.5);
  vec2 l = near(-1., 0.), r = near(1., 0.), t = near(0., -1.), b = near(0., 1.);
  vec2 lt = near(-1., -1.), rt = near(1., -1.), lb = near(-1., 1.), rb = near(1., 1.);
  vec2 g = vec2(
    abs(curl(m, near(2., 0.), rt, rb)) - abs(curl(near(-2., 0.), m, lt, lb)),
    abs(curl(lb, rb, m, near(0., 2.))) - abs(curl(lt, rt, near(0., -2.), m)));
  g /= length(g) + .01;
  v += vec2(g.y, -g.x) * curl(l, r, t, b) * swirl * dt;
  // Curl noise only stirs where there is ink, so the rest of the water stays still
  if (ink > .001) {
    vec2 q = p * scale + vec2(0, time * .35), h = vec2(.35, 0);
    vec2 c = vec2(noise(q + h.yx) - noise(q - h.yx), noise(q - h) - noise(q + h));
    q = p * scale * 2.6 - vec2(time * .5, 0);
    c += .4 * vec2(noise(q + h.yx) - noise(q - h.yx), noise(q - h) - noise(q + h));
    v += (c * turbulence - vec2(0, rise)) * min(ink * 3., 1.) * dt;
  }
  color = vec4(v * exp(-damp * dt), 0, 1);
}`,oe=`${n}
uniform sampler2D vel;
uniform vec4 source;
void main() {
  vec2 e = 1. / size, p = uv * size * cell;
  float d = (texture(vel, uv + vec2(e.x, 0)).x - texture(vel, uv - vec2(e.x, 0)).x + texture(vel, uv + vec2(0, e.y)).y - texture(vel, uv - vec2(0, e.y)).y) * .5;
  vec2 o = (p - source.xy) / max(source.z, 1.);
  color = vec4(d - source.w * exp(-dot(o, o)));
}`,se=`${n}${R}
uniform sampler2D pressure, divergence;
uniform float keep, weight;
void main() {
  vec4 n = around(pressure, texture(pressure, uv).r);
  color = vec4(((n.x + n.y + n.z + n.w) * keep - texture(divergence, uv).r) * .25 * weight);
}`,ce=`${n}${R}
uniform sampler2D vel, pressure;
void main() {
  if ((wall() & 1) > 0) { color = vec4(0); return; }
  vec4 n = around(pressure, texture(pressure, uv).r);
  color = vec4(texture(vel, uv).xy - (n.yw - n.xz) * .5, 0, 1);
}`,le=`${n}
uniform sampler2D dye;
void main() {
  float most = 0.;
  vec2 cells = vec2(textureSize(dye, 0));
  vec2 from = floor(gl_FragCoord.xy) * ${M}. + 1.;
  for (int i = 0; i < 64; i++) most = max(most, texture(dye, (from + 2. * vec2(i % ${M/2}, i / ${M/2})) / cells).r);
  color = vec4(step(.0004, most));
}`,ue=`${n}
uniform sampler2D filled, vel;
uniform vec2 tile, reach;
void main() {
  vec2 at = floor(gl_FragCoord.xy);
  float any = 0.;
  for (int i = 0; i < 9; i++) {
    vec2 o = vec2(i % 3, i / 3), q = (at + o * .5) * tile;
    any += texture(filled, (at + o - .5) / size).r + texture(filled, (q - texture(vel, q).xy * reach) / tile / size).r;
  }
  color = vec4(step(.002, any));
}`,de=`${n}${r}${ie}
uniform sampler2D vel, dye;
uniform float dt, fade, thin;
uniform vec4 source;
void main() {
  vec2 px = size * cell, p = uv * px;
  vec2 at = uv - texture(vel, uv).xy * dt / px, e = 1. / size;
  float top = max(max(texture(dye, at + e * .5).r, texture(dye, at - e * .5).r), max(texture(dye, at + vec2(e.x, -e.y) * .5).r, texture(dye, at + vec2(-e.x, e.y) * .5).r));
  if (top < .00001) { color = vec4(0); return; }
  float d = clamp(sharp(dye, at, size).r, 0., top * 1.02);
  d = max(0., d * exp(-fade * dt) - thin * dt);
  // Water welling up from the source thins the ink it pushes away
  vec2 w = (p - source.xy) / source.z;
  if (source.w > 0.) d *= exp(-source.w * exp(-dot(w, w)) * dt);
  vec2 rim = min(p, px - p);
  d *= 1. - (1. - smoothstep(0., 26., min(rim.x, rim.y))) * min(1., dt * 9.);
  if (solid(p) > .5) d *= exp(-dt * 7.);
  color = vec4(min(d, 3.), 0, 0, 1);
}`,et=`${n}${re}
uniform vec4 veil, look;
uniform vec3 holes[9];
uniform float soft, amount;
void main() {
  vec2 p = uv * size * cell;
  // What is left before and after
  vec2 left = vec2(1);
  for (int i = 0; i < 9; i++) left *= clamp((distance(p, holes[i].xy) - look.xy * holes[i].z) / soft + 1., 0., 1.);
  if (left.x <= left.y) { color = vec4(0); return; }
  vec2 q = abs(p - veil.xy) - veil.zw + look.z;
  float inside = clamp(.5 - (length(max(q, 0.)) + min(max(q.x, q.y), 0.) - look.z), 0., 1.);
  float grain = .6 + .55 * noise(p * .022 + look.w) + .3 * noise(p.yx * .06);
  color = vec4(amount * inside * (left.x - left.y) * max(grain, .1), 0, 0, 0);
}`,tt=`${n}
uniform sampler2D dye;
void main() {
  vec2 px = 1. / (size * cell), c = .75 / size;
  if (texture(dye, uv + c).r + texture(dye, uv - c).r + texture(dye, uv + vec2(c.x, -c.y)).r + texture(dye, uv + vec2(-c.x, c.y)).r < .001) { color = vec4(0); return; }
  vec2 s = vec2(0);
  for (int i = 0; i < 3; i++) {
    float r = i == 0 ? 1.2 : i == 1 ? 3. : 7.;
    vec2 e = px * r;
    s += vec2(texture(dye, uv + vec2(e.x, 0)).r - texture(dye, uv - vec2(e.x, 0)).r, texture(dye, uv + vec2(0, e.y)).r - texture(dye, uv - vec2(0, e.y)).r) * (i == 0 ? .9 : i == 1 ? .8 : .55);
  }
  vec3 n = normalize(vec3(-s * 1.9, 1.));
  vec3 sun = normalize(vec3(-.5, -.72, .62));
  float shade = 0., far = 2.;
  for (int i = 0; i < 7; i++) {
    shade += texture(dye, uv + sun.xy * far * px).r * (far * .055);
    far *= 1.5;
  }
  color = vec4(exp(-shade * .75) * (.35 + .8 * max(0., dot(n, sun))));
}`,nt=`${n}${ie}
uniform sampler2D dye, light, vel;
uniform vec3 deep, base, lit;
uniform float body, gloss, ahead;
uniform vec4 view, fades;
void main() {
  vec2 px = 1. / (size * cell), at = uv;
  // Between two steps the ink is drawn a little further along the flow
  if (ahead > 0.) at -= texture(vel, uv).xy * ahead * px;
  float d = max(0., sharp(dye, at, size).r);
  if (d < .003) { color = vec4(0); return; }
  float l = texture(light, at).r + .16 * (1. - exp(-d * 2.));
  vec3 c = mix(deep, base, smoothstep(.05, .55, l));
  c = mix(c, lit, smoothstep(.5, 1.05, l) * gloss);
  // Fades before the canvas ends, so rising smoke never shows a straight edge
  vec2 q = uv / px;
  vec4 rim = smoothstep(vec4(0), fades, vec4(q - view.xy, view.zw - q));
  color = vec4(c, 1) * (1. - exp(-d * body)) * min(min(rim.x, rim.y), min(rim.z, rim.w));
}`,rt={move:[ae],divergence:[oe],pressure:[se],project:[ce],bake:[ne],filled:[le],near:[ue],carry:[de,t],release:[et],splat:[`#version 300 es
precision highp float;
in vec2 o;
flat in vec3 g;
uniform float carry;
out vec4 color;
void main() {
  float a = exp(-dot(o, o));
  color = carry > .5 ? vec4(g.xy * a, 0, 0) : vec4(g.z * a, 0, 0, 0);
}`,`#version 300 es
in vec2 corner;
in vec4 spot;
in vec3 give;
uniform vec2 px;
out vec2 o;
flat out vec3 g;
void main() {
  o = corner * 2.4;
  g = give;
  gl_Position = vec4((spot.xy + o * spot.z) / px * 2. - 1., 0., 1.);
}`],light:[tt,t],show:[nt,t]},w,B=!1,it=0;function at(){if(w&&!w.gl.isContextLost())return w;if(B)return;let e=document.createElement(`canvas`);e.width=e.height=1;let t=e.getContext(`webgl2`,{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,preserveDrawingBuffer:!0});if(!t||!function(e){if(!e.getExtension(`EXT_color_buffer_float`)&&!e.getExtension(`EXT_color_buffer_half_float`))return!1;let t=e.createTexture(),n=e.createFramebuffer();e.bindTexture(e.TEXTURE_2D,t),e.bindFramebuffer(e.FRAMEBUFFER,n);let r=[[e.R16F,e.RED],[e.RG16F,e.RG]].every(([n,r])=>(e.texImage2D(e.TEXTURE_2D,0,n,4,4,0,r,e.HALF_FLOAT,null),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0),e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE));return e.deleteFramebuffer(n),e.deleteTexture(t),r||e.isContextLost()}(t)){B=!0;return}let n=(e,n)=>{let r=t.createShader(e);return t.shaderSource(r,n),t.compileShader(r),r},r=Object.fromEntries(Object.entries(rt).map(([e,[r,i=I]])=>{let a=t.createProgram();return t.attachShader(a,n(t.VERTEX_SHADER,i)),t.attachShader(a,n(t.FRAGMENT_SHADER,r)),[`corner`,`spot`,`give`].forEach((e,n)=>t.bindAttribLocation(a,n,e)),t.linkProgram(a),[e,{id:a,at:new Map}]})),i=t.createBuffer();t.bindBuffer(t.ARRAY_BUFFER,i),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),t.STATIC_DRAW);let a=t.createVertexArray(),o=t.createVertexArray();for(let e of[a,o])t.bindVertexArray(e),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.FLOAT,!1,0,0);let s=t.createBuffer();return t.bindBuffer(t.ARRAY_BUFFER,s),t.bufferData(t.ARRAY_BUFFER,2688,t.DYNAMIC_DRAW),t.enableVertexAttribArray(1),t.vertexAttribPointer(1,4,t.FLOAT,!1,28,0),t.vertexAttribDivisor(1,1),t.enableVertexAttribArray(2),t.vertexAttribPointer(2,3,t.FLOAT,!1,28,16),t.vertexAttribDivisor(2,1),t.bindVertexArray(null),w={gl:t,canvas:e,quad:a,splats:o,spots:s,programs:r,parallel:t.getExtension(`KHR_parallel_shader_compile`),ready:!1}}function V(){let e=at();if(!e||e.ready)return!0;let{gl:t,parallel:n}=e,r=Object.values(e.programs);return n&&!r.every(e=>t.getProgramParameter(e.id,n.COMPLETION_STATUS_KHR))?!1:(!r.every(e=>t.getProgramParameter(e.id,t.LINK_STATUS))&&!t.isContextLost()&&(B=!0,w=void 0),e.ready=!0)}var H=class e{s;w;h;grade;vel;dye;pressure;divergence;walls;light;filled;busy;baked=new Float32Array(18);spots=new Float32Array(672);count=0;gw;gh;cell;fine;static open(t,n,r,i){let a=V()?at():void 0;if(!a?.ready)return;let o=new e(a,t,n,r);return i?.s===a&&o.adopt(i),o}constructor(e,t,n,r){this.s=e,this.w=t,this.h=n,this.grade=r,it++,this.cell=Math.max(r.cell,Math.sqrt(t*n/r.cells)),this.gw=Math.ceil(t/this.cell),this.gh=Math.ceil(n/this.cell),this.fine=Math.min(r.fine,Math.sqrt(r.inks/(t*n)));let{gl:i}=e,a=()=>this.target(this.gw,this.gh,i.RG16F,i.RG),o=()=>this.target(this.gw,this.gh,i.R16F,i.RED),s=()=>this.target(Math.ceil(t*this.fine),Math.ceil(n*this.fine),i.R16F,i.RED);this.vel=[a(),a()],this.dye=[s(),s()],this.pressure=[o(),o()],this.divergence=o(),this.walls=this.target(this.gw,this.gh,i.R8,i.RED,i.UNSIGNED_BYTE);let[{w:c,h:l}]=this.dye;this.light=this.target(Math.ceil(c*N),Math.ceil(l*N),i.R16F,i.RED);let u=()=>this.target(Math.ceil(c/M),Math.ceil(l/M),i.R8,i.RED,i.UNSIGNED_BYTE);this.filled=u(),this.busy=u()}get lost(){return this.s.gl.isContextLost()}target(e,t,n,r,i=this.s.gl.HALF_FLOAT){let{gl:a}=this.s,o=a.createTexture();a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,o),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),a.texImage2D(a.TEXTURE_2D,0,n,e,t,0,r,i,null);let s=a.createFramebuffer();return a.bindFramebuffer(a.FRAMEBUFFER,s),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,o,0),a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT),{tex:o,fbo:s,w:e,h:t}}adopt(e){let{gl:t}=this.s,n=e.gw*e.cell/(this.gw*this.cell),r=e.gh*e.cell/(this.gh*this.cell);for(let[i,a]of[[e.vel[0],this.vel[0]],[e.dye[0],this.dye[0]]])t.bindFramebuffer(t.READ_FRAMEBUFFER,i.fbo),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,a.fbo),t.blitFramebuffer(0,0,i.w,i.h,0,0,Math.round(a.w*n),Math.round(a.h*r),t.COLOR_BUFFER_BIT,t.LINEAR)}splat(e,t,n,r,i,a){if(this.count>=A)return;let o=this.count++*j,{spots:s}=this;s[o]=e,s[o+1]=t,s[o+2]=n,s[o+4]=r,s[o+5]=i,s[o+6]=a}loc(e,t){let n=e.at.get(t);return n===void 0&&e.at.set(t,n=this.s.gl.getUniformLocation(e.id,t)),n}use(e,t=[]){let{gl:n,programs:r}=this.s,i=r[e];return n.useProgram(i.id),t.forEach(([e,t],r)=>{n.activeTexture(n.TEXTURE0+r),n.bindTexture(n.TEXTURE_2D,t.tex),n.uniform1i(this.loc(i,e),r)}),i}aim(e,t,n){let{gl:r}=this.s;r.uniform2f(this.loc(e,`size`),t.w,t.h),r.uniform1f(this.loc(e,`cell`),n),r.bindFramebuffer(r.FRAMEBUFFER,t.fbo),r.viewport(0,0,t.w,t.h)}pass(e,t,n=this.cell,r=!1){let{gl:i}=this.s;this.aim(e,t,n),r||i.invalidateFramebuffer(i.FRAMEBUFFER,[i.COLOR_ATTACHMENT0]),i.drawArrays(i.TRIANGLE_STRIP,0,4)}tiles(e,t){let{gl:n}=this.s;n.uniform4fv(this.loc(e,`place`),t),n.uniform2f(this.loc(e,`tile`),M/this.dye[0].w,M/this.dye[0].h),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,this.busy.w*this.busy.h)}solids(e,t){let{gl:n}=this.s;n.uniform4fv(this.loc(e,`boxes`),t.boxes),n.uniform2fv(this.loc(e,`boxInfo`),t.boxInfo)}bake(e){let{baked:t}=this,n=e.boxes.length;if(e.boxes.every((e,n)=>e===t[n])&&e.boxInfo.every((e,r)=>e===t[n+r]))return;t.set(e.boxes),t.set(e.boxInfo,n);let r=this.use(`bake`);this.solids(r,e),this.pass(r,this.walls)}step(e){let{s:t,vel:n,dye:r,pressure:i,busy:a,cell:o}=this,{gl:s}=t;if(s.disable(s.BLEND),this.count){let e=this.use(`splat`);s.bindVertexArray(t.splats),s.bindBuffer(s.ARRAY_BUFFER,t.spots),s.bufferSubData(s.ARRAY_BUFFER,0,this.spots,0,this.count*j),s.uniform2f(this.loc(e,`px`),this.gw*o,this.gh*o),s.enable(s.BLEND),s.blendFunc(s.ONE,s.ONE);for(let[t,i]of[[n[0],1],[r[0],0]])s.uniform1f(this.loc(e,`carry`),i),s.bindFramebuffer(s.FRAMEBUFFER,t.fbo),s.viewport(0,0,t.w,t.h),s.drawArraysInstanced(s.TRIANGLE_STRIP,0,4,this.count);s.disable(s.BLEND),this.count=0}s.bindVertexArray(t.quad),this.bake(e),this.pass(this.use(`filled`,[[`dye`,r[0]]]),this.filled);let c=this.use(`move`,[[`vel`,n[0]],[`dye`,r[0]],[`walls`,this.walls]]);s.uniform1f(this.loc(c,`dt`),e.dt),s.uniform1f(this.loc(c,`time`),e.time),s.uniform1f(this.loc(c,`rise`),e.rise),s.uniform1f(this.loc(c,`swirl`),e.curl),s.uniform1f(this.loc(c,`turbulence`),e.turbulence),s.uniform1f(this.loc(c,`scale`),e.scale),s.uniform1f(this.loc(c,`damp`),.9),this.pass(c,n[1]),n.reverse(),c=this.use(`divergence`,[[`vel`,n[0]]]),s.uniform4fv(this.loc(c,`source`),e.source),this.pass(c,this.divergence),s.blendEquation(s.FUNC_SUBTRACT),s.blendFunc(s.ONE,s.CONSTANT_COLOR);for(let t=0;t<e.solves;t++){c=this.use(`pressure`,[[`pressure`,i[0]],[`divergence`,this.divergence],[`walls`,this.walls]]),s.uniform1f(this.loc(c,`keep`),t?1:P),s.uniform1f(this.loc(c,`weight`),F[t]),t===1&&s.enable(s.BLEND);let e=(F[t]-1)*(t===1?P:1);s.blendColor(e,e,e,e),this.pass(c,i[1],o,t>0),i.reverse()}s.disable(s.BLEND),s.blendEquation(s.FUNC_ADD),c=this.use(`project`,[[`vel`,n[0]],[`pressure`,i[0]],[`walls`,this.walls]]),this.pass(c,n[1]),n.reverse();let[l,u]=r,d=this.gw*o/u.w;if(c=this.use(`near`,[[`filled`,this.filled],[`vel`,n[0]]]),s.uniform2f(this.loc(c,`tile`),M/u.w,M/u.h),s.uniform2f(this.loc(c,`reach`),e.dt/(this.gw*o),e.dt/(this.gh*o)),this.pass(c,a),c=this.use(`carry`,[[`vel`,n[0]],[`dye`,l],[`busy`,a]]),this.solids(c,e),s.uniform1f(this.loc(c,`dt`),e.dt),s.uniform1f(this.loc(c,`fade`),e.fade),s.uniform1f(this.loc(c,`thin`),e.thin),s.uniform4f(this.loc(c,`source`),e.source[0],e.source[1],e.source[2]||1,e.source[3]/o),this.aim(c,u,d),this.tiles(c,[2,2,-1,-1]),e.releases.length){c=this.use(`release`),s.enable(s.BLEND),s.blendFunc(s.ONE,s.ONE),s.enable(s.SCISSOR_TEST);for(let{box:t,look:n,holes:r,soft:i,amount:a}of e.releases)this.crop(t,d),s.uniform4fv(this.loc(c,`veil`),t),s.uniform4fv(this.loc(c,`look`),n),s.uniform3fv(this.loc(c,`holes`),r),s.uniform1f(this.loc(c,`soft`),i),s.uniform1f(this.loc(c,`amount`),a),this.pass(c,u,d,!0);s.disable(s.BLEND),s.bindFramebuffer(s.FRAMEBUFFER,a.fbo),s.clearColor(1,1,1,1);for(let{box:t}of e.releases)this.crop(t,d*M),s.clear(s.COLOR_BUFFER_BIT);s.disable(s.SCISSOR_TEST)}r.reverse(),c=this.use(`light`,[[`dye`,u],[`busy`,a]]),this.aim(c,this.light,this.gw*o/this.light.w),this.tiles(c,[2,2,-1,-1])}crop([e,t,n,r],i){this.s.gl.scissor(Math.floor((e-n)/i)-1,Math.floor((t-r)/i)-1,Math.ceil(2*n/i)+3,Math.ceil(2*r/i)+3)}show({ctx:e,view:t},n,r){let{gl:i,canvas:a,quad:o}=this.s,{width:s,height:c}=e.canvas;(a.width<s||a.height<c)&&(a.width=Math.max(a.width,s),a.height=Math.max(a.height,c));let l=this.use(`show`,[[`dye`,this.dye[0]],[`light`,this.light],[`vel`,this.vel[0]],[`busy`,this.busy]]),u=(e,t)=>i.uniform3f(this.loc(l,e),t.r/255,t.g/255,t.b/255);u(`deep`,n.deep),u(`base`,n.base),u(`lit`,n.lit),i.uniform1f(this.loc(l,`body`),n.body),i.uniform1f(this.loc(l,`gloss`),n.gloss),i.uniform4fv(this.loc(l,`view`),t),i.uniform4fv(this.loc(l,`fades`),n.fades),i.uniform1f(this.loc(l,`ahead`),r),i.uniform2f(this.loc(l,`size`),this.dye[0].w,this.dye[0].h),i.uniform1f(this.loc(l,`cell`),this.gw*this.cell/this.dye[0].w),i.bindVertexArray(o),i.bindFramebuffer(i.FRAMEBUFFER,null),i.viewport(0,a.height-c,s,c),i.disable(i.BLEND),this.tiles(l,[2*this.gw*this.cell/this.w,-2*this.gh*this.cell/this.h,-1,1]),e.setTransform(1,0,0,1,0,0),e.drawImage(a,0,0,s,c,0,0,s,c)}free(){let{gl:e,canvas:t}=this.s;for(let t of[...this.vel,...this.dye,...this.pressure,this.divergence,this.walls,this.light,this.filled,this.busy])e.deleteTexture(t.tex),e.deleteFramebuffer(t.fbo);--it||(t.width=t.height=1)}},U=Math.PI*2,ot=.6,W=(e,t)=>e+Math.random()*(t-e),L=(e,t=0,n=1)=>e<t?t:e>n?n:e,K=(e,t,n)=>{let r=L((n-e)/(t-e));return r*r*(3-2*r)},q=(e,t,n)=>({r:e.r+(t.r-e.r)*n,g:e.g+(t.g-e.g)*n,b:e.b+(t.b-e.b)*n}),J=(e,t)=>`rgba(${e.r|0},${e.g|0},${e.b|0},${L(t).toFixed(3)})`;function Y(e,t,n){let{w:r,h:i,r:a}=e,o=Math.PI/2*a,s=r-2*a,c=i-2*a,l=e.perimeter/2;t=(t%e.perimeter+e.perimeter)%e.perimeter;let u=t>=l?-1:1;u<0&&(t-=l);let d=r/2,f=-i/2,p=0,_=-1;if(t<=s)d=t-s/2;else if(t>s+o&&t<=s+o+c)f=t-s-o-c/2,p=1,_=0;else{let e=t<=s+o,n=(e?-Math.PI/2:0)+(a?(t-s-(e?0:o+c))/a:0);p=Math.cos(n),_=Math.sin(n),d=s/2+p*a,f=(e?-c/2:c/2)+_*a}n.x=e.x+r/2+d*u,n.y=e.y+i/2+f*u,n.nx=p*u,n.ny=_*u}var X={x:0,y:0,nx:0,ny:0};function st(e,t){let n=document.createElement(`span`);n.style.color=t,n.style.display=`none`,e.appendChild(n);let r=getComputedStyle(n).color;n.remove();let i=document.createElement(`canvas`).getContext(`2d`,{willReadFrequently:!0});if(!i||!r)return;i.fillStyle=r,i.fillRect(0,0,1,1);let[a,o,s,c]=i.getImageData(0,0,1,1).data;return c?{r:a,g:o,b:s}:void 0}function ct(e,t){CSS.supports(`mask-image`,`none`)||(e.style.webkitMaskImage=t,e.style.webkitMaskComposite=t&&`source-in`)}var lt=320,ut=10;function dt({holes:e,soft:t},n,r,i){let a=1;for(let o=0;o<e.length;o+=3)a*=L((Math.hypot(n-e[o],r-e[o+1])-i*e[o+2])/t+1);return a}var en=class{w;h;lost=!1;puffs=[];due=0;sprite;tint=``;constructor(e,t){this.w=e,this.h=t}add(e,t,n,r,i,a){this.puffs.length<lt&&this.puffs.push({x:e,y:t,vx:n,vy:r,r:i,age:0,life:a,spin:W(-1,1)})}splat(e,t,n,r,i,a){this.due+=a*n*n/ut;let o=Math.hypot(r,i);for(;this.due>1;)if(this.due--,o)this.add(e+W(-2,2),t+W(-2,2),r/o*W(25,70),i/o*W(25,70),n*W(1.6,2.8),W(1,2.1));else{let r=Math.round(W(0,6))*U/7+W(-.3,.3),i=W(20,150);this.add(e,t,Math.cos(r)*i,Math.sin(r)*i,n*W(1.2,2.4),W(1.2,2.6))}}step({dt:e,time:t,rise:n,releases:r}){for(let e of r){let[t,n,r,i]=e.box,a=L(r*i/45,12,170);for(let o=0;o<a;o++){let a=t+W(-r,r),o=n+W(-i,i);Math.random()<dt(e,a,o,e.look[0])-dt(e,a,o,e.look[1])&&this.add(a,o,W(-14,14),W(-14,4),W(.8,1.6)*Math.min(20,i),W(1.1,2.3))}}let i=Math.exp(-e*1.7);for(let r of this.puffs){r.age+=e;let a=Math.sin(r.x*.031+t*.7+r.spin)+Math.sin(r.y*.043-t*.9);r.vx=r.vx*i+Math.sin(a*2.2)*90*e,r.vy=r.vy*i+(Math.cos(a*2.2)*60-n*.32)*e,r.x+=r.vx*e,r.y+=r.vy*e,r.r+=(9+r.r*.5)*e}this.puffs=this.puffs.filter(e=>e.age<e.life)}paint({deep:e,base:t,lit:n}){let r=document.createElement(`canvas`);r.width=r.height=64;let i=r.getContext(`2d`),a=i.createRadialGradient(32,32,0,32,32,32);for(let e=0;e<=8;e++)a.addColorStop(e/8,J(t,(1-e/8)**1.6));i.fillStyle=a,i.fillRect(0,0,64,64),i.globalCompositeOperation=`source-atop`;let o=i.createLinearGradient(12,8,50,56);return o.addColorStop(0,J(n,.75)),o.addColorStop(.5,J(t,0)),o.addColorStop(1,J(e,.6)),i.fillStyle=o,i.fillRect(0,0,64,64),r}show({ctx:e,view:t},n,r){let i=JSON.stringify([n.deep,n.lit]);this.sprite&&i===this.tint||(this.sprite=this.paint(n)),this.tint=i;let[a,o,s,c]=t;for(let t of this.puffs){let i=t.x+t.vx*r,l=t.y+t.vy*r,u=[i-a,l-o,s-i,c-l].map((e,r)=>K(t.r*.5,t.r*.5+n.fades[r],e));e.globalAlpha=.17*K(0,.12,t.age)*(1-K(t.life*.35,t.life,t.age))*Math.min(...u),e.drawImage(this.sprite,i-t.r,l-t.r,t.r*2,t.r*2)}e.globalAlpha=1}free(){this.puffs=[]}},Z={drop:.5,swirl:1.15,vanish:1.25},Q={drop:3.4,swirl:3.8,vanish:4},tn=46,nn={r:255,g:255,b:255},rn={r:0,g:0,b:0},$={x:0,y:0,nx:0,ny:0},an=(e,t)=>Math.sin(e*1.7+t)*.6+Math.sin(e*2.9+t*2.3)*.4,on=new WeakMap;function sn(e){let t=on.get(e);if(t)return t;t=new Float32Array(27);let n=0;for(let[t,r]of[[0,0],[e.w,0],[0,e.h],[e.w,e.h]])n=Math.max(n,Math.hypot(t-e.x,r-e.y));t.set([e.x,e.y,n+tn]);for(let r=1;r<9;r++){let i=Math.sin(e.seed*7.3+r*91.7)*43758.5,a=Math.sin(e.seed*3.1+r*47.3)*24634.6;t.set([(i-Math.floor(i))*e.w,(a-Math.floor(a))*e.h,n*(.34+r%4*.05)],r*3)}return on.set(e,t),t}var cn=e=>e*(.55+.45*e);function ln(e,t,n={}){let r,a=[],s,c=0,l=0,u=E,h=O,x,C={dt:0,time:0,solves:O.solves,rise:0,turbulence:0,scale:0,curl:0,fade:0,thin:0,source:new Float32Array(4),boxes:new Float32Array(12),boxInfo:new Float32Array(6),releases:[]};function z(e,t){let n=r,{s:i,age:a}=e,o=.55+.45*e.power;if(e.preset===`drop`){let r=1-K(.12,Z.drop,a);C.source.set([e.x,e.y,9,265*r*o]),n.splat(e.x,e.y,7,0,0,240*(1-K(0,.2,a))*t);for(let i=0;i<7;i++){let s=e.seed+i*U/7+.35*Math.sin(e.seed*9+i*5),c=(.35+.65*Math.abs(Math.sin(e.seed*5+i*2.3)))*3800*r*o*t,l=9+a*60;n.splat(e.x+Math.cos(s)*l,e.y+Math.sin(s)*l,6,Math.cos(s)*c,Math.sin(s)*c,0)}}else if(e.preset===`swirl`){let r=L(a/Z.swirl),s=L(i.perimeter/Z.swirl*.8,150,620),c=Math.sin(Math.PI*Math.min(1,r*.92+.08));for(let l=0;l<2;l++)for(let u=0;u<4;u++){Y(i,e.from+l*i.perimeter/2+(a-t*u/4)*s,$);let d=3+13*r*r+1.5*Math.sin(a*9+l*2),f=c*o/4,p=(90+s*.4)*f*t*18,_=30*f*t*18;n.splat($.x+$.nx*d,$.y+$.ny*d,3.8,-$.ny*p+$.nx*_,$.nx*p+$.ny*_-12*r,30*f*t)}}else if(i.veil){let t=cn(i.veil.p);i.veil.dir>0&&C.releases.push({box:[i.x+i.w/2,i.y+i.h/2,i.w/2,i.h/2],look:[e.grown,t,i.r,e.seed],holes:sn(i.veil).map((e,t)=>t%3?t%3==1?e+i.y:e:e+i.x),soft:tn,amount:.8*o}),e.grown=t}}function A(e,t,n){let i=e.w-2*e.r,a=i+Math.PI*e.r+(e.h-2*e.r);for(let o=0;o<4;o++){Y(e,o<2?i*(o?.72:.3)+an(n*.11,o*4)*i*.16:o===2?a-e.r:e.perimeter/2+i+e.r*.6,$);let s=.7+.5*an(n*.5,o*3),c=(.35+.65*e.drift)*Math.min(1,e.drift*5)*Math.max(.15,s);r.splat($.x+$.nx*4,$.y+$.ny*4,2.6+2*e.drift,an(n*.6,o)*180*t,-520*t*(.6+.4*e.drift),c*7*t)}}let j={dissolve:1.2,ready:V,tune(){let e=g(T)===`lighter`;return h=e?k:O,r&&a.length||(u=e?D:E),{grade:u,gap:a.length?h.gap:h.rest,veil:h.rest}},mask(e){let t=sn(e),n=cn(e.p),r=``;for(let e=0;e<9;e++){let i=n*t[e*3+2];r+=`${e?`,`:``}radial-gradient(circle at ${t[e*3].toFixed(1)}px ${t[e*3+1].toFixed(1)}px,transparent ${(i-tn).toFixed(1)}px,#000 ${i.toFixed(1)}px)`}return r},begin(e,t){let n=a.filter(e=>e.preset!==`vanish`);t.preset!==`vanish`&&n.length>5&&a.splice(a.indexOf(n[0]),1),a.push({...t,s:e,age:0,from:function(e,t,n){let r=0,i=1/0;for(let a=0;a<128;a++){let o=a/128*e.perimeter;Y(e,o,X);let s=(X.x-t)**2+(X.y-n)**2;s<i&&(i=s,r=o)}return r}(e,t.x,t.y),grown:0}),s=e,c=Math.max(c,Q[t.preset])},draw(e,t){let n=t.filter(e=>!e.reduced),i=n.some(e=>e.drift>0);if(i&&(c=Math.max(c,2.5)),c<=0)return j.clear(),!1;if(c-=e.dt,x??=S(),r&&(Math.abs(r.w-e.w)>.5||Math.abs(r.h-e.h)>.5||r.lost)&&(r.free(),r=void 0),r instanceof H&&r.grade!==u){let t=r;r=H.open(e.w,e.h,u,t),t.free()}l+=e.dt,(!r||l>=h.step)&&(r??=H.open(e.w,e.h,u)??new en(e.w,e.h),function(e,t,n,i){C.source.fill(0),C.releases.length=0,C.boxInfo.fill(0);let o=a.some(e=>e.preset===`drop`);e.filter(e=>!e.veil).slice(0,3).forEach((e,t)=>{C.boxes.set([e.x+e.w/2,e.y+e.h/2,e.w/2,e.h/2],t*4),C.boxInfo.set([e.r,+!o],t*2)});for(let e of a)e.age<Z[e.preset]&&z(e,n),e.age+=n;a=a.filter(e=>e.age<Q[e.preset]);for(let t of e)t.drift>0&&A(t,n,i);let s=a.some(e=>e.preset===`vanish`),c=a.length>0;C.dt=n,C.time=i,C.solves=h.solves,C.rise=o?-30:s?380:c?190:210,C.turbulence=s?620:o||c?260:150,C.scale=s?.011:.022,C.curl=s?3:4,C.fade=o?.7:s?.75:c?.5:.32;let l=c?Math.min(...a.map(e=>e.age/Q[e.preset])):0;C.thin=(t&&!c?.035:.03)+.5*K(.45,1,l)+(t||c?0:.6),r.step(C)}(n,i,l,e.time),l=0);let o=s&&t.includes(s)?s:n[0];if(o){let t=(e,t)=>e?L(Math.min(...n.map(t)),10,34):34,[i,a,s,c]=e.view,u=[t(i,e=>e.x-i),t(a,e=>e.y-a),t(e.w-s,e=>s-e.x-e.w),t(e.h-c,e=>c-e.y-e.h)];r.show(e,{fades:u,...o.dark?{deep:q(o.ink,rn,.72),base:q(o.ink,rn,.2),lit:q(o.ink,nn,.7),body:1.5,gloss:1}:{deep:q(o.ink,rn,.25),base:q(o.ink,nn,.16),lit:q(o.ink,nn,.62),body:1.9,gloss:.85}},l)}return!0},clear(){x?.(),x=void 0,r?.free(),r=void 0,a=[],s=void 0,c=0,l=0}};return function(e,t,n,r){let a=d(!1),s=[],c=new Map,l,u=0,h=0,g=W(0,100),x=y(),S=1,C,z,T,E=!0;function D(e,t){let n=b(e.el,S);e.x=n.left-t.left,e.y=n.top-t.top,(e.w!==n.width||e.h!==n.height)&&(e.w=n.width,e.h=n.height,e.r=Math.min(parseFloat(getComputedStyle(e.el).borderTopLeftRadius)||0,e.w/2,e.h/2),e.perimeter=2*(e.w+e.h-4*e.r)+U*e.r)}function O(e,t){e.dark=function(e){let t=getComputedStyle(e).getPropertyValue(`--ui-bg`).trim()?st(e,`var(--ui-bg)`):void 0;return t?.2126*t.r+.7152*t.g+.0722*t.b<128:matchMedia(`(prefers-color-scheme: dark)`).matches}(t),e.ink=st(t,e.css)??(e.dark?{r:237,g:237,b:237}:{r:10,g:10,b:10})}function k(e,t,n){let r=s.find(e=>e.el===t&&e.css===n);return r||(r={el:t,css:n,ink:{r:0,g:0,b:0},dark:!1,x:0,y:0,w:0,h:0,r:0,perimeter:0,drift:0,driftGoal:0,calm:0,reduced:!1},O(r,e.parentElement??t),s.push(r)),r.reduced=matchMedia(`(prefers-reduced-motion: reduce)`).matches,r.veil=c.get(t),S=p(e),D(r,b(e,S)),r}function A(e,t,n,i=0){let a=t.p;return t.p=L(t.p+t.dir*n/(e.reduced?.3:t.dir>0?r.dissolve:ot)),t.dir<0&&t.p===0?(t.anim?.cancel(),c.delete(e.el),e.veil=void 0,!1):(t.p!==a&&(t.p===1||!i||h-(t.at??0)>=i)&&(t.at=h,function(e,t){let n,i=``;t.p>=1?n={opacity:0,visibility:`hidden`}:t.dir<0||e.reduced?n={opacity:1-t.p,filter:e.reduced?`none`:`blur(${(t.p*7).toFixed(2)}px)`}:(i=r.mask(t),n={maskImage:i,maskComposite:`intersect`}),ct(e.el,i);let{anim:a}=t;t.anim=e.el.animate([n,n],{duration:1,fill:`both`}),t.anim.pause(),a?.cancel()}(e,t)),t.p<1)}function j(e,t,n){e.globalCompositeOperation=`source-over`;for(let[r,i]of[[26,.03],[18,.04],[11,.06],[5,.1],[1.5,.35]])e.beginPath(),e.roundRect(t.x,t.y,t.w,t.h,t.r),e.lineWidth=r,e.strokeStyle=J(t.ink,i*n),e.stroke()}function M(t){u=0;let n=e.value,i=n?.getContext(`2d`);if(!n||!i)return F();if(!E)return N();if(s.some(e=>!e.reduced)&&!r.ready()){h=t,u=requestAnimationFrame(M);return}let{grade:a,gap:o,veil:c}=r.tune();if(o&&t-h<o){u=requestAnimationFrame(M);return}let l=Math.min(.05,Math.max(.001,(t-h)/1e3));h=t,g+=l,S=p(n);let d=b(n,S),m=s.some(e=>e.reduced)?_(S):Math.min(_(S),a.density,Math.sqrt(a.area/(d.width*d.height||1))),v=Math.round(d.width*m),y=Math.round(d.height*m);(n.width!==v||n.height!==y)&&(n.width=v,n.height=y);let C=!1,z=!1;for(let e of s){D(e,d),e.veil&&A(e,e.veil,l,c)&&(C=!0);let t=e.veil&&e.veil.dir>0?0:e.driftGoal;e.drift+=(t-e.drift)*(1-Math.exp(-l*3)),Math.abs(t-e.drift)<.004&&(e.drift=t),e.calm=Math.max(0,e.calm-l/.8),e.drift&&e.reduced&&(z=!0),(e.calm||e.drift!==t||e.drift&&!e.reduced)&&(C=!0)}i.setTransform(1,0,0,1,0,0),i.globalAlpha=1,i.globalCompositeOperation=`source-over`,i.clearRect(0,0,v,y),i.setTransform(m,0,0,m,0,0);for(let e of s)e.reduced&&j(i,e,Math.max(K(0,1,e.calm),e.drift*.7));r.draw({ctx:i,dt:l,time:g,w:d.width,h:d.height,view:f(d,x.of(n),S)},s)&&(C=!0),C?u=requestAnimationFrame(M):z||F()}function N(){for(let e of s)e.veil&&A(e,e.veil,1/0),e.drift=e.veil?0:e.driftGoal,e.calm=0;r.clear(),s.some(e=>e.drift)||F()}function P(){a.value=!0,C||(x.reset(),C=new MutationObserver(()=>{let t=e.value?.parentElement;if(t){for(let e of s)O(e,t);P()}}),C.observe(document.documentElement,{attributes:!0,attributeFilter:[`class`,`style`,`data-theme`]}),z=new ResizeObserver(()=>a.value&&P()),e.value&&(z.observe(e.value),T=m(e.value,e=>{E=e,e&&P()}))),u||=(h=performance.now(),requestAnimationFrame(M))}function F(){u&&cancelAnimationFrame(u),u=0,C?.disconnect(),z?.disconnect(),T?.(),C=z=T=void 0,E=!0,s.length=0,r.clear(),a.value=!1,e.value&&(e.value.width=e.value.height=0)}function I(){let t=e.value;for(let e of s)e.driftGoal=0;t&&l?.level&&c.get(l.el)?.dir!==1&&(k(t,l.el,l.css).driftGoal=l.level),s.length&&P()}function G(r=t()){let i=r&&c.get(r),a=e.value;return!i||!a||i.dir<0?!1:(i.dir=-1,k(a,r,o(n).color??`currentcolor`),I(),P(),!0)}return i(()=>{F(),r.dispose?.();for(let[e,t]of c)t.anim?.cancel(),ct(e,``);c.clear()}),{trigger:function(i,a={}){let s=e.value,l=a.target??t();if(typeof window>`u`||!s||!l)return;let u=o(n),d=L(a.intensity??u.intensity??1,0,2),f=a.preset??`drop`,p=c.get(l);if(p&&p.dir>0&&p.p<1&&f===`vanish`)return;let _=G(l),h=k(s,l,a.color??u.color??`currentcolor`),g=b(s,S),m=i&&v(i,S),y={preset:f,x:L(m?m.x-g.left:1/0,h.x,h.x+h.w),y:L(m?m.y-g.top:1/0,h.y,h.y+h.h),power:d,seed:Math.random()*100};i||(y.x=h.x+h.w/2,y.y=h.y+h.h/2),_&&f===`vanish`&&(f=y.preset=`swirl`,y.power*=.4),f===`vanish`?(h.veil={x:y.x-h.x,y:y.y-h.y,w:h.w,h:h.h,seed:y.seed,p:0,dir:1},c.get(l)?.anim?.cancel(),c.set(l,h.veil)):h.reduced&&(h.calm=1),!h.reduced&&d&&r.begin(h,y),P()},setDrift:function(e,r={}){let i=r.target??t();typeof window<`u`&&i&&(l={el:i,css:r.color??o(n).color??`currentcolor`,level:L(e)},I())},end:G,stop:N,active:a}}(e,t,n,j)}var un=e({__name:`InkSmoke`,props:{triggerOn:{default:void 0},preset:{default:`drop`},color:{default:`currentcolor`},intensity:{default:1},spread:{default:88},drift:{default:0},target:{default:void 0},disabled:{type:Boolean,default:!1}},emits:[`start`,`end`],setup(e,{expose:t,emit:n}){let r=e,o=n,f=u(`root`),p=d(null),{trigger:_,setDrift:h,end:g,stop:m,active:v}=ln(p,function(){let e=f.value;return e?(r.target?e.querySelector(r.target):null)??(e.firstElementChild instanceof HTMLElement?e.firstElementChild:e):null},C(()=>({color:r.color,intensity:r.intensity}))),y;function b(e){y={x:e.clientX,y:e.clientY,at:performance.now()},S()}function S(){!r.disabled&&!matchMedia(`(prefers-reduced-motion: reduce)`).matches&&V()}function z(e,t){if(r.disabled)return;let n=y&&performance.now()-y.at<800?y:void 0;_(e??n,{preset:r.preset,...t})}let T=d(!1),E;return a(()=>{E=new IntersectionObserver(([e])=>{T.value=!!e?.isIntersecting}),f.value&&E.observe(f.value)}),i(()=>E?.disconnect()),G(()=>[r.drift,r.disabled,T.value,r.color],([e,t,n])=>{h(t||!n?0:e)}),G(()=>r.triggerOn,()=>z()),G(v,e=>{o(e?`start`:`end`)}),t({trigger:z,end:function(e){g(e instanceof HTMLElement?e:void 0)},stop:m,warm:S}),(t,n)=>(ee(),l(`span`,{ref_key:`root`,ref:f,class:`relative inline-flex`,onPointerenter:S,onFocusin:S,onPointerdownCapture:b},[s(t.$slots,`default`),c(`canvas`,{ref_key:`canvas`,ref:p,width:`0`,height:`0`,"aria-hidden":`true`,class:`pointer-events-none absolute z-10`,style:x({inset:`-${e.spread}px`,width:`calc(100% + ${e.spread*2}px)`,height:`calc(100% + ${e.spread*2}px)`})},null,4)],544))}}),dn={class:`grid h-full place-items-center pt-6`},er={class:`grid size-20 place-items-center rounded-full bg-inverted text-inverted`},tr=e({__name:`Ink`,setup(e,{expose:t}){let n=u(`fx`);return t({play:()=>n.value?.trigger()}),(e,t)=>{let r=z(`UIcon`);return ee(),l(`div`,dn,[h(un,{ref_key:`fx`,ref:n,preset:`swirl`,intensity:1.6,spread:100,drift:.35},{default:te(()=>[c(`div`,er,[h(r,{name:`i-lucide-mic`,class:`size-7`})])]),_:1},512)])}}});export{tr as default};