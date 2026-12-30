import{A as e,G,I as rt,J as r,K as i,N as a,P as o,Q as s,R as c,S as l,T as u,W as d,X as f,c as p,i as m,k,l as g,n as _,o as v,s as y,u as b,x}from"./index-ZbnSUCXA.js";import{t as S}from"./shades-CbhwqUt_.js";var C=`#version 300 es
out vec2 uv;
void main() {
  uv = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 2.;
  gl_Position = vec4(uv * 2. - 1., 0., 1.);
}`,w=`#version 300 es
precision mediump float;
void main() {}`,T=class{cv=document.createElement(`canvas`);gl;users=0;floats=!1;samples=0;programs=new Map;meshes=new Map;constructor(){let e=this.gl=this.cv.getContext(`webgl2`,{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1});if(!e||(this.floats=!!(e.getExtension(`EXT_color_buffer_float`)||e.getExtension(`EXT_color_buffer_half_float`)),!this.floats))return;e.getExtension(`OES_texture_half_float_linear`);let t=e.getInternalformatParameter(e.RENDERBUFFER,e.RGBA16F,e.SAMPLES);this.samples=Math.min(4,t?.[0]??0)}get lost(){return!!this.gl?.isContextLost()}get ok(){return!!this.gl&&this.floats&&!this.lost}use(e,t=C,n){let r=this.gl,i=t+e,a=this.programs.get(i);if(!a){let o=r.createProgram();for(let[n,i]of[[r.VERTEX_SHADER,t],[r.FRAGMENT_SHADER,e]]){let e=r.createShader(n);r.shaderSource(e,i),r.compileShader(e),r.attachShader(o,e)}if(n&&r.transformFeedbackVaryings(o,[n],r.INTERLEAVED_ATTRIBS),r.linkProgram(o),a={id:o,at:{}},r.getProgramParameter(o,r.LINK_STATUS)){let e=r.getProgramParameter(o,r.ACTIVE_UNIFORMS);for(let t=0;t<e;t++){let e=r.getActiveUniform(o,t).name;a.at[e.replace(`[0]`,``)]=r.getUniformLocation(o,e)}}this.programs.set(i,a)}return r.useProgram(a.id),a}mesh(e,t){let n=this.gl,r=`${e},${t}`,i=this.meshes.get(r);if(i)return i;if(this.meshes.size>5){for(let e of this.meshes.values())n.deleteBuffer(e.index),n.deleteBuffer(e.points),n.deleteTransformFeedback(e.feed),n.deleteVertexArray(e.vao);this.meshes.clear()}let a=new Uint16Array(e*t*6);for(let n=0,r=0;n<t;n++)for(let t=0;t<e;t++){let i=n*(e+1)+t,o=i+e+1;a.set(t+n&1?[i,i+1,o,i+1,o+1,o]:[i,i+1,o+1,i,o+1,o],r),r+=6}let o={vao:n.createVertexArray(),index:n.createBuffer(),points:n.createBuffer(),feed:n.createTransformFeedback()};return n.bindVertexArray(o.vao),n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,o.index),n.bufferData(n.ELEMENT_ARRAY_BUFFER,a,n.STATIC_DRAW),n.bindBuffer(n.ARRAY_BUFFER,o.points),n.bufferData(n.ARRAY_BUFFER,(e+1)*(t+1)*8,n.DYNAMIC_COPY),n.enableVertexAttribArray(0),n.vertexAttribPointer(0,2,n.FLOAT,!1,0,0),n.bindVertexArray(null),n.bindBuffer(n.ARRAY_BUFFER,null),n.bindTransformFeedback(n.TRANSFORM_FEEDBACK,o.feed),n.bindBufferBase(n.TRANSFORM_FEEDBACK_BUFFER,0,o.points),n.bindTransformFeedback(n.TRANSFORM_FEEDBACK,null),this.meshes.set(r,o),o}work(e,t,n,r,i){let a=this.gl,{feed:o}=this.mesh(n,r);i(this.use(w,e,t).at),a.enable(a.RASTERIZER_DISCARD),a.bindTransformFeedback(a.TRANSFORM_FEEDBACK,o),a.beginTransformFeedback(a.POINTS),a.drawArrays(a.POINTS,0,(n+1)*(r+1)),a.endTransformFeedback(),a.bindTransformFeedback(a.TRANSFORM_FEEDBACK,null),a.disable(a.RASTERIZER_DISCARD)}sheet(e,t,n){let r=this.gl;r.bindVertexArray(this.mesh(e,t).vao),r.drawElementsInstanced(r.TRIANGLES,e*t*6,r.UNSIGNED_SHORT,0,n),r.bindVertexArray(null)}fill(){this.gl.drawArrays(this.gl.TRIANGLES,0,3)}plate(e,t){let n=this.gl,r=n.createTexture(),i=Math.min(5,Math.floor(Math.log2(Math.max(e,t)))+1);n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,r),n.texStorage2D(n.TEXTURE_2D,i,n.RGBA16F,e,t),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR_MIPMAP_LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE);let a=n.createFramebuffer();n.bindFramebuffer(n.FRAMEBUFFER,a),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,r,0);let o=null,s=null;return this.samples>1&&(s=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,s),n.renderbufferStorageMultisample(n.RENDERBUFFER,this.samples,n.RGBA16F,e,t),o=n.createFramebuffer(),n.bindFramebuffer(n.FRAMEBUFFER,o),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,s)),n.bindFramebuffer(n.FRAMEBUFFER,null),{w:e,h:t,light:r,open:()=>{n.bindFramebuffer(n.FRAMEBUFFER,o??a),n.viewport(0,0,e,t),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT),n.enable(n.BLEND),n.blendFunc(n.ONE,n.ONE)},close:()=>{n.disable(n.BLEND),o&&(n.bindFramebuffer(n.READ_FRAMEBUFFER,o),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,a),n.blitFramebuffer(0,0,e,t,0,0,e,t,n.COLOR_BUFFER_BIT,n.NEAREST),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[n.COLOR_ATTACHMENT0])),n.bindFramebuffer(n.FRAMEBUFFER,null),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,r),n.generateMipmap(n.TEXTURE_2D),this.cv.width<e&&(this.cv.width=e),this.cv.height<t&&(this.cv.height=t),n.viewport(0,0,e,t)},free:()=>{n.deleteTexture(r),n.deleteFramebuffer(a),n.deleteFramebuffer(o),n.deleteRenderbuffer(s)}}}leave(){this.users--,this.users||(this.cv.width=this.cv.height=1)}},E;function D(){return(!E||E.lost)&&(E=new T),E}function O(e,t){let n=document.createElement(`span`);if(n.hidden=!0,n.style.color=t,!n.style.color)return;e.append(n);let r=getComputedStyle(n).color;n.remove();let i=document.createElement(`canvas`);i.width=i.height=1;let a=i.getContext(`2d`,{willReadFrequently:!0});if(!a)return;a.fillStyle=r,a.fillRect(0,0,1,1);let[o,s,c,l]=a.getImageData(0,0,1,1).data;return[o/255,s/255,c/255,l/255]}var h={needs:[`webgl2`,`float-targets`],without:`lighter`,slow:`lighter`},A=7,ee=.9,te=1.6,ne=4,re=42e4,ie=26e4,ae=()=>g(h)===`lighter`,j=(e,t=0,n=1)=>Math.min(n,Math.max(t,e));function oe(e,t,n,r,i){i.fill(0);let a=document.createTreeWalker(e,NodeFilter.SHOW_TEXT),o=document.createRange(),s=0,c=0;for(let e=a.nextNode();e&&s<12;e=a.nextNode())if(e.nodeValue?.trim()){o.selectNodeContents(e);for(let e of o.getClientRects()){if(e.width<4*t||e.height<4*t||s>=12)continue;let a=[e.left/t-n,e.top/t-r,e.width/t,e.height/t],o=s*4;s&&Math.abs(i[o-3]+i[o-1]/2-a[1]-a[3]/2)<6&&a[0]-c<24?i[o-2]=a[0]+a[2]-i[o-4]:(i.set(a,o),s++),c=a[0]+a[2]}}}var M=22,N=Math.PI*2,P=7,t=`
uniform vec4 field;
uniform int columns;
uniform float rows;
vec2 corner() {
  int row = gl_VertexID / columns;
  return field.xy + field.zw * vec2(float(gl_VertexID - row * columns) / float(columns - 1), float(row) / rows);
}`,I=`#version 300 es
precision highp float;
uniform vec4 waves[${M}];
uniform vec4 rings[4];
uniform float hush[4];
uniform int drops;
uniform float depth, reach;
uniform sampler2D swell;
uniform vec2 still;
out vec2 slope;
${t}
const float BACK = .4;
/** Slope of a ring at a distance from its drop */
vec2 ring(vec2 d, int i) {
  float r = length(d) + .001;
  float at = r / reach * float(textureSize(swell, 0).x - 1);
  int n = int(at);
  return d / r * mix(texelFetch(swell, ivec2(n, i), 0).r, texelFetch(swell, ivec2(n + 1, i), 0).r, fract(at));
}
void main() {
  vec2 p = corner();
  slope = vec2(0.);
  for (int i = 0; i < ${M}; i++) slope += waves[i].xy * waves[i].w * cos(dot(waves[i].xy, p) + waves[i].z);
  // A ring smooths the water it runs over, or it would drown in the net; the waves come back behind it
  float rough = 1.;
  for (int i = 0; i < drops; i++) rough *= 1. - hush[i] * (1. - smoothstep(rings[i].z + 25., rings[i].z * 1.3 + 130., distance(p, rings[i].xy)));
  slope *= depth * rough;
  for (int i = 0; i < drops; i++) {
    vec2 c = rings[i].xy;
    // The sides of the water send the ring back, as if it came from a mirrored drop
    slope += rings[i].w * (ring(p - c, i) + BACK * (
      ring(p - vec2(-c.x, c.y), i) + ring(p - vec2(2. * still.x - c.x, c.y), i)
      + ring(p - vec2(c.x, -c.y), i) + ring(p - vec2(c.x, 2. * still.y - c.y), i)));
  }
}`,L=`#version 300 es
precision highp float;
layout(location = 0) in vec2 slope;
uniform vec4 area;
out vec2 from;
out vec3 tone;
${t}
void main() {
  vec2 p = corner();
#ifdef PLAIN
  float bend = 1.;
#else
  float bend = 1. + .035 * float(gl_InstanceID - 1);
#endif
  vec2 at = (p + slope * bend - area.xy) / area.zw;
  from = p;
#ifdef PLAIN
  tone = vec3(1.);
#else
  tone = vec3(gl_InstanceID == 0, gl_InstanceID == 1, gl_InstanceID == 2);
#endif
  gl_Position = vec4(at.x * 2. - 1., 1. - at.y * 2., 0., 1.);
}`,R=L.replace(`#version 300 es`,`#version 300 es
#define PLAIN`),z=`#version 300 es
precision highp float;
in vec2 from;
in vec3 tone;
uniform float density;
out vec4 light;
void main() {
  vec2 a = dFdx(from) * density, b = dFdy(from) * density;
  light = vec4(tone * min(abs(a.x * b.y - a.y * b.x), 18.), 1.);
}`,B=`#version 300 es
precision highp float;
in vec2 uv;
uniform sampler2D light;
uniform vec4 area, box, fades, text[12];
uniform vec2 size;
uniform vec3 glow, tint;
uniform float radius, room, density, level, bright;
uniform bool dark;
out vec4 color;
float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
void main() {
  vec2 px = 1. / vec2(textureSize(light, 0));
  // The sun is a disc, not a point, so its lines have soft sides
  vec3 e = texture(light, uv).rgb * .28;
  for (int i = 0; i < 8; i++) {
    float a = float(i) * .7854;
    e += texture(light, uv + vec2(cos(a), sin(a)) * px * density * (i % 2 == 0 ? .9 : 1.5)).rgb * .09;
  }
  vec3 halo = vec3(0.);
  for (int i = 0; i < 4; i++) halo += textureLod(light, uv + (vec2(i & 1, i >> 1) - .5) * px * 9., 3.2).rgb * .25;

  vec2 p = area.xy + vec2(uv.x, 1. - uv.y) * area.zw;
  vec2 q = abs(p - box.xy - box.zw * .5) - box.zw * .5 + radius;
  float d = length(max(q, 0.)) + min(max(q.x, q.y), 0.) - radius;
  float inside = room > 0. ? 1. - smoothstep(-2., room, d) : clamp(.5 - d * density, 0., 1.);
  vec4 sides = vec4(p, size - p) / max(fades, 1.);
  sides = mix(vec4(1.), smoothstep(0., 1., sides), step(.5, fades));
  float shown = level * inside * sides.x * sides.y * sides.z * sides.w;

  float quiet = 0.;
  for (int i = 0; i < 12; i++) {
    if (text[i].z <= 0.) break;
    vec2 t = max(abs(p - text[i].xy - text[i].zw * .5) - text[i].zw * .5, 0.);
    quiet += exp(-dot(t, t) / 620.);
  }

  quiet = 1. - exp(-quiet * 1.6);

  if (dark) {
    vec3 line = 1. - exp(-max(e - 1., 0.) * mix(.2, .36, bright));
    float peak = max(line.r, max(line.g, line.b));
    vec3 c = line * mix(glow, vec3(1., .985, .94), peak * .85) * mix(.52, .82, bright);
    c += glow * halo * mix(.045, .075, bright);
    // Holds the brightest lines well below light text
    c /= 1. + quiet * 3. * max(c.r, max(c.g, c.b));
    c = min(c * shown, 1.) + (hash(gl_FragCoord.xy) - .5) / 255.;
    float a = clamp(max(c.r, max(c.g, c.b)), 0., 1.);
    color = vec4(clamp(c, 0., a), a);
  }
  else {
    vec3 lit = 1. - exp(-(e * .75 + halo * .25) * mix(.85, .95, bright));
    vec3 through = 1. - (1. - tint) * (1. - lit) * mix(.56, 1., bright) * (1. - quiet * .3);
    through = 1. - (1. - clamp(through, 0., 1.)) * shown + (hash(gl_FragCoord.xy) - .5) / 255.;
    float a = clamp(1. - min(through.r, min(through.g, through.b)), 0., 1.);
    color = vec4(clamp(through - (1. - a), 0., a), a);
  }
}`,V=e=>{let t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)},H=(e,t)=>Math.min(92,Math.max(26,Math.sqrt(e.box.w*e.box.h)/4))*t;function U(e,t,n){let r=function(e){let t=Math.imul(e+1,0x9e3779b1)>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/2**32}}(t),i=new Float32Array(88),a=0;for(let t=0;t<M;t++){let o=(t+r())/M,s=N/(n*Math.exp(.75-1.55*o)),c=t*2.39996+r()*.9,l=Math.exp(-(((o-.45)/.36)**2))*(.75+r()*.5),u=N/P*Math.sqrt(s*n/N);i.set([Math.cos(c)*s,Math.sin(c)*s,(r()*N+e.time*u)%N,l/(s*s)],t*4),a+=l*l/2}let o=1/Math.sqrt(a);for(let e=3;e<i.length;e+=4)i[e]*=o;return i}var W=34e3,F=2e4,K=1,q=420,J=72,Y=125,se=15;function ce(e){if(e<8){let t=e/2,n=t,r=t;for(let e=1;e<24;e++)r+=n*=-t*t/(e*(e+1));return r}let t=e-Math.PI*.75;return Math.sqrt(2/(Math.PI*e))*(Math.cos(t)-.375/e*Math.sin(t))}var X=new Float32Array(q*4),Z=new Map,le=8,ue=new WeakMap,de=760,Q=new Float32Array(16),$=new Float32Array(4),et={color:`#56cfe1`,spread:0,life:5.5,room:(e,t)=>[t,t,t,t],draw({bench:e,water:t,options:n,area:r,density:i,size:a,fades:o,light:s}){let c=e.gl,l=Math.max(1,Math.round(r.w*i)),u=Math.max(1,Math.round(r.h*i));(t.plate?.w!==l||t.plate.h!==u)&&(t.plate?.free(),t.plate=e.plate(l,u));let d=H(t,n.scale),f=d*.7,p=[r.x-t.box.x-f,r.y-t.box.y-f,r.w+f*2,r.h+f*2],m=Math.min(1.3,Math.max(.45,Math.sqrt(t.box.w*t.box.h)/360))*n.scale,k=Math.hypot(t.box.w,t.box.h)*2+f*2,g=Math.max(2.4,d/(s?20:26),Math.sqrt(p[2]*p[3]/(s?F:W))),_=Math.ceil(p[2]/g),v=Math.ceil(p[3]/g),y=e=>{c.uniform4f(e.field,...p),c.uniform1i(e.columns,_+1),c.uniform1f(e.rows,v)};t.rings.length&&(function(e,t){e.activeTexture(e.TEXTURE1);let n=ue.get(e);n||(n=e.createTexture(),ue.set(e,n),e.bindTexture(e.TEXTURE_2D,n),e.texStorage2D(e.TEXTURE_2D,1,e.R32F,q,4),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST)),e.bindTexture(e.TEXTURE_2D,n),e.texSubImage2D(e.TEXTURE_2D,0,0,0,q,4,e.RED,e.FLOAT,t),e.activeTexture(e.TEXTURE0)}(c,function(e,t,n){let r=se*n,i=4.2/r/J,a=`${t} ${n}`,o=Z.get(a);if(!o){o=new Float32Array(J*q);for(let e=0;e<J;e++){let n=(e+.5)*i,a=-n*n*Math.exp(-n*n*r*r/2)*i;for(let r=0;r<q;r++)o[e*q+r]=a*ce(n*r/419*t)}Z.size>=le&&Z.delete(Z.keys().next().value),Z.set(a,o)}return X.fill(0),e.rings.forEach(({age:e},t)=>{let a=r*r*(1+e*Y/40)**.78;for(let s=0;s<J;s++){let c=(s+.5)*i,l=c*r,u=Math.cos(Y*n*c*Math.sqrt(1+.07*l*l)*e)*Math.exp(-.09*l*l*e)*a;for(let e=0;e<q;e++)X[t*q+e]+=o[s*q+e]*u}}),X}(t,k,m)),Q.fill(0),$.fill(0),t.rings.forEach((e,t)=>{let n=Math.max(0,1-e.age/et.life);Q.set([e.x,e.y,e.age*Y*m,de*m*n**1.1*Math.min(1,e.age*6)],t*4),$[t]=.93*V(e.age/.25)*(1-V((e.age-1)/2.6))})),e.work(I,`slope`,_,v,e=>{y(e),c.uniform4fv(e.waves,U(t,n.seed,d)),c.uniform1f(e.depth,K+t.bright*.2),c.uniform1i(e.swell,1),c.uniform1i(e.drops,t.rings.length),t.rings.length&&(c.uniform4fv(e.rings,Q),c.uniform1fv(e.hush,$),c.uniform2f(e.still,t.box.w,t.box.h),c.uniform1f(e.reach,k))}),t.plate.open();let b=e.use(z,s?R:L).at;y(b),c.uniform4f(b.area,r.x-t.box.x,r.y-t.box.y,r.w,r.h),c.uniform1f(b.density,i),e.sheet(_,v,s?1:3),t.plate.close();let x=e.use(B).at;return c.uniform4f(x.area,r.x,r.y,r.w,r.h),c.uniform4f(x.box,t.box.x,t.box.y,t.box.w,t.box.h),c.uniform4f(x.fades,...o),c.uniform4fv(x.text,t.text),c.uniform2f(x.size,a.w,a.h),c.uniform3f(x.glow,...t.glow),c.uniform3f(x.tint,...t.tint),c.uniform1f(x.radius,t.box.r),c.uniform1f(x.room,n.spread),c.uniform1f(x.density,i),c.uniform1f(x.level,t.level*t.level*(3-2*t.level)*n.intensity),c.uniform1f(x.bright,t.bright),c.uniform1i(x.dark,+!!t.dark),e.fill(),{w:l,h:u}},land(e,t){let n=U(e,t.seed,H(e,t.scale));return(e,t)=>{let r=0,i=0;for(let a=0;a<n.length;a+=4){let o=n[a+3]*Math.cos(n[a]*e+n[a+1]*t+n[a+2]);r+=n[a]*o,i+=n[a+1]*o}return[e+r*K,t+i*K,1]}}};function tt(e,t,n={}){return function(e,t,n,r){let i=f(!1),o=[],c={w:0,h:0},l=[0,0,0,0],u=1,d=!1,k,g=1,x=``,C=0,w=0,T=0,E=!0,h=!1,M,N,P,G,I;function L(){o.some(e=>e.rings.length)||(d=ae())}function R(e){e?k??=b():(k?.(),k=void 0)}function z(){let e=s(n);return{color:e.color??r.color,intensity:j(e.intensity??1,0,2),seed:e.seed??1,speed:Math.max(0,e.speed??1),scale:j(e.scale??1,.3,4),spread:Math.max(0,e.spread??r.spread),hold:!!e.hold}}function B(e){let t=p(e.parentElement),n=y(e.parentElement,t),r=`${t.toFixed(3)} ${window.devicePixelRatio} ${n.width} ${n.height}`;for(let e of o){let i=y(e.el,t);r+=` ${e.el.textContent?.length} ${(i.left-n.left).toFixed(1)} ${(i.top-n.top).toFixed(1)} ${i.width.toFixed(1)} ${i.height.toFixed(1)}`}for(let{el:t}of _(e.parentElement))r+=` ${t.clientWidth} ${t.clientHeight}`;return r}function V(t,n){let i=e.value.parentElement,a=r.beside?i.parentElement??i:t.el,o=(O(i,n)??O(i,r.color)).slice(0,3).map(e=>Math.round(e*255)),s=(e,t)=>S(o,e,t).map(e=>e/255);t.dark=function(e){for(let t=e;t;t=t.parentElement){let e=O(t,getComputedStyle(t).backgroundColor);if(e&&e[3]>.5)return .2126*e[0]+.7152*e[1]+.0722*e[2]<.45}let t=O(e,`var(--ui-bg, Canvas)`);return!!t&&.2126*t[0]+.7152*t[1]+.0722*t[2]<.45}(a),t.glow=s(e=>Math.max(e,.8),e=>Math.min(e,.13)),t.tint=s(()=>.8,e=>Math.min(e,.115))}function H(e,t){let n=z(),i=Math.min(220,Math.round(c.w/2)),a=i/c.w,o=Math.max(1,Math.round(c.h*a)),s=new Float32Array(i*o),l=r.land(t,n),u=r.beside?0:40,d=.5/a;for(let e=-u;e<t.box.h+u;e+=d)for(let n=-u;n<t.box.w+u;n+=d){let[r,c,u]=l(n,e),d=(r+t.box.x)*a-.5,f=(c+t.box.y)*a-.5,p=Math.floor(d),m=Math.floor(f);for(let[e,t]of[[0,0],[1,0],[0,1],[1,1]])p+e<0||m+t<0||p+e>=i||m+t>=o||(s[(m+t)*i+p+e]+=.25*u*(e?d-p:1-d+p)*(t?f-m:1-f+m))}let f=document.createElement(`canvas`);f.width=i,f.height=o;let p=f.getContext(`2d`),m=p.createImageData(i,o),k=t.dark?t.glow:t.tint;for(let e=0;e<s.length;e++){let i=1-Math.exp(-s[e]*.8),a=t.dark||r.beside?i*.4:(1-i)*.5;m.data.set([k[0]*255,k[1]*255,k[2]*255,a*n.intensity*255],e*4)}p.putImageData(m,0,0),e.save(),r.beside||(e.beginPath(),e.roundRect(t.box.x,t.box.y,t.box.w,t.box.h,t.box.r),e.clip()),e.imageSmoothingQuality=`high`,e.drawImage(f,0,0,c.w,c.h),e.restore()}function U(e){e.setTransform(1,0,0,1,0,0),e.clearRect(0,0,e.canvas.width,e.canvas.height),e.setTransform(u,0,0,u,0,0);let t=z();for(let n of o){if(n.box.w<1||n.box.h<1)continue;if(!M?.ok){e.globalAlpha=n.level,H(e,n),e.globalAlpha=1;continue}let i=r.room(n.box,t.spread),a=Math.max(0,Math.floor(n.box.x-i[0])),o=Math.max(0,Math.floor(n.box.y-i[1])),s={x:a,y:o,w:Math.min(c.w,Math.ceil(n.box.x+n.box.w+i[2]))-a,h:Math.min(c.h,Math.ceil(n.box.y+n.box.h+i[3]))-o};if(s.w<1||s.h<1)continue;let f=r.draw({bench:M,water:n,options:{...t,intensity:n.power??t.intensity},area:s,density:u,size:c,fades:l,light:d});e.drawImage(M.cv,0,M.cv.height-f.h,f.w,f.h,s.x,s.y,s.w,s.h)}}function W(t){w=0;let n=e.value,i=n?.getContext(`2d`);if(!n?.parentElement||!i)return J();if(M?.lost)return q();let a=o.some(e=>e.rings.length||e.level<1||Math.abs(e.wish-e.bright)>.01);if(R(a),t-T<(a?d?13:10:28))return K();let s=j((t-T)/1e3,0,.05);if(T=t,t-C>300&&(C=t,B(n)!==x||!a&&d!==ae()))return q();let{speed:c}=z();for(let e=o.length-1;e>=0;e--){let t=o[e];t.time+=s*c,t.held||(t.left-=s),t.level=j(t.level+(t.left>0?s/ee:-s/te)),t.bright+=(t.wish-t.bright)*(1-Math.exp(-s*2.4));for(let e of t.rings)e.age+=s;for(;t.rings[0]&&t.rings[0].age>r.life;)t.rings.shift();t.left<=0&&!t.level&&F(e)}if(!o.length)return J();U(i),K()}function F(e){let[t]=o.splice(e,1);t&&(G?.unobserve(t.el),t.plate?.free())}function K(){!w&&E&&!h&&(M?.ok||M?.lost)&&(w=requestAnimationFrame(W))}function q(){let t=e.value,n=t?.getContext(`2d`);if(!t?.parentElement||!n||!o.length)return;if(M&&!M.ok&&M.lost){M=D(),M.users++;for(let e of o)e.plate=void 0;!M.ok&&!o.some(e=>e.held)&&(N=setTimeout(Y,A*1e3))}L(),x=B(t),function(e){let t=e.parentElement;g=p(t);let n=y(t,g),{spread:i}=z(),[a,s,f,k]=[0,0,n.width,n.height];for(let e of o){let t=y(e.el,g),o=getComputedStyle(e.el).borderTopLeftRadius,c=Math.min(t.width,t.height)/2,l=Math.min(c,(parseFloat(o)||0)*(o.endsWith(`%`)?c/50:1));e.box={x:t.left-n.left,y:t.top-n.top,w:t.width,h:t.height,r:l};let u=r.room(e.box,i);a=Math.min(a,e.box.x-u[0]),s=Math.min(s,e.box.y-u[1]),f=Math.max(f,e.box.x+t.width+u[2]),k=Math.max(k,e.box.y+t.height+u[3])}let v=e=>j(e*.6,0,64);l=[0,0,0,0];let b=(e,t)=>{e-n.left>a&&([a,l[0]]=[e-n.left,v(n.left-e)]),t-n.left<f&&([f,l[2]]=[t-n.left,v(t-n.right)])},x=(e,t)=>{e-n.top>s&&([s,l[1]]=[e-n.top,v(n.top-e)]),t-n.top<k&&([k,l[3]]=[t-n.top,v(t-n.bottom)])},S=y(document.documentElement,g);(a<0||f>n.width)&&b(S.left,S.right),(s<0||k>n.height)&&x(S.top,Math.max(S.bottom,innerHeight/g));for(let{el:e,x:n,y:r}of _(t)){let t=y(e,g);n&&b(t.left,t.right),r&&x(t.top,t.bottom)}c.w=Math.max(1,f-a),c.h=Math.max(1,k-s);for(let e of o)e.box.x-=a,e.box.y-=s,r.beside||oe(e.el,g,n.left+a,n.top+s,e.text);let C=d?1.25:1.5;u=Math.min(m(g,C),C,Math.sqrt((d?ie:re)/(c.w*c.h)));let w=Math.max(1,Math.round(c.w*u)),T=Math.max(1,Math.round(c.h*u));e.width!==w&&(e.width=w),e.height!==T&&(e.height=T),Object.assign(e.style,{left:`${a}px`,top:`${s}px`,width:`${c.w}px`,height:`${c.h}px`})}(t);let{color:i}=z();for(let e of o)V(e,e.css??i);r.beside||(t.style.mixBlendMode=o.every(e=>e.dark)?`screen`:`multiply`),U(n),K()}function J(){for(cancelAnimationFrame(w),clearTimeout(N),w=0,R(!1),P?.disconnect(),G?.disconnect(),I?.disconnect(),P=G=I=void 0,E=!0;o.length;)F(o.length-1);M?.leave(),M=void 0,i.value=!1;let t=e.value;t&&(t.width=t.height=0,t.style.width=t.style.height=`0px`)}function Y(){clearTimeout(N);let t=e.value;if(!t)return J();t.animate([{opacity:1},{opacity:0}],{duration:400}).onfinish=()=>o.some(e=>e.held)||J()}return a(J),{trigger:function(n,a={}){let s=e.value,c=a.target??t();if(!s?.parentElement||!c)return;let l=z(),u=a.preset??`calm`;h=matchMedia(`(prefers-reduced-motion: reduce)`).matches,L(),M||(M=D(),M.users++);let d=o.find(e=>e.el===c),f=!d;if(d||(d={el:c,box:{x:0,y:0,w:0,h:0,r:0},dark:!1,glow:[1,1,1],tint:[1,1,1],css:void 0,power:void 0,time:0,level:0,bright:0,wish:0,held:!1,left:0,rings:[],text:new Float32Array(48),plate:void 0},o.push(d),G?.observe(c)),d.css=a.color,d.power=a.intensity===void 0?void 0:j(a.intensity,0,2),d.held=l.hold,u!==`ripple`&&(d.wish=+(u===`bright`)),d.left=Math.max(d.left,u===`ripple`?r.life:A),u===`ripple`&&!h){g=p(s.parentElement);let e=y(c,g),t=n&&v(n,g);d.rings.push({x:t?j(t.x-e.left,0,e.width):e.width*.36,y:t?j(t.y-e.top,0,e.height):e.height*.34,age:0}),d.rings.length>ne&&d.rings.shift()}i.value||(i.value=!0,T=C=performance.now(),function(e){P=new MutationObserver(q),P.observe(document.documentElement,{attributes:!0,attributeFilter:[`class`,`style`,`data-theme`]}),G=new ResizeObserver(q),G.observe(e.parentElement),I=new IntersectionObserver(([e])=>{(E=!!e?.isIntersecting)?(T=performance.now(),K()):o.some(e=>e.held)?(cancelAnimationFrame(w),w=0,R(!1)):J()},{rootMargin:`${r.beside?r.spread:0}px`}),I.observe(e.parentElement)}(s)),(h||!M.ok)&&(d.level=1,d.bright=d.wish,clearTimeout(N),s.getAnimations().forEach(e=>e.cancel()),f&&s.animate([{opacity:0},{opacity:1}],{duration:400}),d.held||(N=setTimeout(Y,A*1e3))),q()},release:function(){for(let e of o)Object.assign(e,{held:!1,left:0});o.length&&(h||!M?.ok?Y():E?K():J())},refresh:q,stop:J,active:i}}(e,t,n,et)}var nt=e({__name:`Caustics`,props:{triggerOn:{default:void 0},preset:{default:`calm`},color:{default:`#56cfe1`},intensity:{default:1},spread:{default:0},seed:{default:1},speed:{default:1},scale:{default:1},hold:{type:Boolean,default:!1},rings:{type:Boolean,default:!0},target:{default:void 0},disabled:{type:Boolean,default:!1}},emits:[`start`,`end`],setup(e,{expose:t,emit:n}){let i=e,a=n,s=d(`root`),p=f(null),{trigger:m,release:k,refresh:g,active:_}=tt(p,function(){let e=s.value;return e?(i.target?e.querySelector(i.target):null)??(e.firstElementChild instanceof HTMLElement?e.firstElementChild:e):null},x(()=>({color:i.color,intensity:i.intensity,spread:i.spread,seed:i.seed,speed:i.speed,scale:i.scale,hold:i.hold}))),v;function y(e){v={x:e.clientX,y:e.clientY,at:performance.now()}}function b(e,t){if(i.disabled)return;let n=v&&performance.now()-v.at<800?v:void 0;m(e??n,{preset:i.preset,...t})}function S(e){if(!i.rings)return;let t={x:e.clientX,y:e.clientY};if(!e.detail&&e.target instanceof Element){let n=e.target.getBoundingClientRect();t={x:n.left+n.width/2,y:n.top+n.height/2}}b(t,{preset:`ripple`})}return o(()=>i.hold&&b()),G(()=>[i.hold,i.disabled],([e,t])=>e&&!t?b():k(),{flush:`post`}),G(()=>i.preset,()=>i.hold&&b()),G(()=>[i.color,i.intensity,i.spread,i.seed,i.scale],g),G(()=>i.triggerOn,()=>b()),G(_,e=>{a(e?`start`:`end`)}),t({trigger:b,release:k}),(e,t)=>(rt(),u(`span`,{ref_key:`root`,ref:s,class:`relative inline-flex`,onPointerdownCapture:y,onKeydownCapture:t[0]||=e=>r(v)?v.value=void 0:v=void 0,onClickCapture:S},[c(e.$slots,`default`),l(`canvas`,{ref_key:`canvas`,ref:p,width:`0`,height:`0`,"aria-hidden":`true`,class:`pointer-events-none absolute z-10 max-w-none`},null,512)],544))}}),n=e({__name:`Pool`,setup(e,{expose:t}){let n=d(`fx`),r=d(`host`);return t({play:function(){let e=r.value.getBoundingClientRect();n.value?.trigger({x:e.left+e.width*(.2+Math.random()*.6),y:e.top+e.height*(.2+Math.random()*.6)},{preset:`ripple`})}}),(e,t)=>(rt(),u(`div`,{ref_key:`host`,ref:r,class:`h-full`},[k(nt,{ref_key:`fx`,ref:n,hold:``,color:`#56cfe1`,spread:0,seed:1,class:`size-full`},{default:i(()=>[...t[0]||=[l(`div`,{class:`flex size-full flex-col justify-end bg-[#e9f8fa] p-6 dark:bg-[#0d1c22]`},[l(`p`,{class:`text-5xl font-semibold tracking-tight text-highlighted`},` 36° `),l(`p`,{class:`mt-1 text-sm text-toned`},` Morning in the thermal pool `)],-1)]]),_:1},512)],512))}});export{n as default};