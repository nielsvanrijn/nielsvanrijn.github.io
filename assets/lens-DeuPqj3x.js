var e=`
uniform vec4 uMap;
vec2 onPane(vec2 p) { return p * uMap.xy + uMap.zw; }`,t=`
uniform vec2 uFoot;
uniform float uDpr;
vec2 here() { return uFoot + vec2(gl_FragCoord.x, -gl_FragCoord.y) / uDpr; }`,n=class{l=1/0;t=1/0;r=-1/0;b=-1/0;reset(){this.l=this.t=1/0,this.r=this.b=-1/0}add(e,t,n){e-n<this.l&&(this.l=e-n),e+n>this.r&&(this.r=e+n),t-n<this.t&&(this.t=t-n),t+n>this.b&&(this.b=t+n)}join(e){this.l=Math.min(this.l,e.l),this.t=Math.min(this.t,e.t),this.r=Math.max(this.r,e.r),this.b=Math.max(this.b,e.b)}};function r(e,t){let[n,r]=[t.pw/t.w,t.ph/t.h],i=Math.max(0,Math.floor(e.l*n)),a=Math.max(0,Math.floor(e.t*r)),o=Math.min(t.pw,Math.ceil(e.r*n))-i,s=Math.min(t.ph,Math.ceil(e.b*r))-a;if(o>0&&s>0)return{x:i,y:a,w:o,h:s,scale:t.scale,map:[2*n/o,-2*r/s,-2*i/o-1,2*(a+s)/s-1],foot:[i/t.scale,t.h-(t.ph-a-s)/t.scale]}}function i(e,{at:t},n){e.uniform4fv(t.uMap??null,n.map),e.uniform2fv(t.uFoot??null,n.foot),e.uniform1f(t.uDpr??null,n.scale)}var a=(e,t,n)=>e>=t?e:t*2>=n?n:Math.min(n,Math.ceil(t*1.5/64)*64),o=16,s=class{area=new n;pane;cells=new Uint8Array;cols=0;rows=0;runs=new Float32Array(64);count=0;vao;buffer;target;reset(e,t){this.area.reset(),this.pane=void 0,this.count=0,this.cols=Math.ceil(e/o),this.rows=Math.ceil(t/o);let n=this.cols*this.rows;this.cells.length<n?this.cells=new Uint8Array(n):this.cells.fill(0,0,n)}mark(e,t,n){let r=Math.max(0,Math.floor((e-n)/o)),i=Math.min(this.cols-1,Math.floor((e+n)/o)),a=Math.max(0,Math.floor((t-n)/o)),s=Math.min(this.rows-1,Math.floor((t+n)/o));if(!(r>i||a>s))for(let e=a;e<=s;e++)for(let t=r;t<=i;t++)this.cells[e*this.cols+t]=1}gather(e,t){let{cells:n,cols:r,rows:i,area:a}=this;for(let e=0;e<i;e++)for(let t=0;t<r;t++){if(!n[e*r+t])continue;let i=t;for(;t<r&&n[e*r+t];)t++;let s=this.count++*4;if(s+4>this.runs.length){let e=new Float32Array(this.runs.length*2);e.set(this.runs),this.runs=e}let c=this.runs[s]=i*o,l=this.runs[s+1]=e*o,u=this.runs[s+2]=t*o,d=this.runs[s+3]=(e+1)*o;c<a.l&&(a.l=c),l<a.t&&(a.t=l),u>a.r&&(a.r=u),d>a.b&&(a.b=d)}if(!this.count)return!1;if(!this.vao){this.vao=e.createVertexArray(),this.buffer=e.createBuffer(),e.bindVertexArray(this.vao);for(let[n,r,i]of[[0,t,2],[1,this.buffer,4]])e.bindBuffer(e.ARRAY_BUFFER,r),e.enableVertexAttribArray(n),e.vertexAttribPointer(n,i,e.FLOAT,!1,0,0),e.vertexAttribDivisor(n,n);e.bindVertexArray(null)}return e.bindBuffer(e.ARRAY_BUFFER,this.buffer),e.bufferData(e.ARRAY_BUFFER,this.runs.subarray(0,this.count*4),e.DYNAMIC_DRAW),!0}},c=`#version 300 es
layout(location=0) in vec2 at;
layout(location=1) in vec4 iRun;
uniform vec4 uPick;
out vec2 vAt;${e}
void main() {
  vec2 p = mix(iRun.xy, iRun.zw, at);
  vAt = p * uPick.xy + uPick.zw;
  gl_Position = vec4(onPane(p), 0., 1.);
}`,l=`#version 300 es
precision highp float;
in vec2 vAt;
uniform sampler2D uSoft;
out vec4 color;
void main() { color = texture(uSoft, vAt); }`,u=28,d=class{gl;program;quad;loose;constructor(e,t,n=u){this.gl=e,this.program=t,this.quad=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this.quad),e.bufferData(e.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),e.STATIC_DRAW),this.blur(n),this.plain()}blur=e=>this.program(`blur-${e}`,c,`#version 300 es
precision highp float;
uniform sampler2D uLoose;
uniform vec2 uTexel;
uniform vec4 uRim;
uniform float uRadius;
out vec4 color;
vec4 tap(vec2 d) { return texture(uLoose, clamp(gl_FragCoord.xy + d * uRadius, uRim.xy, uRim.zw) * uTexel); }
void main() {
  color = (${(e=>Array.from({length:e},(t,n)=>{let r=Math.sqrt((n+.5)/e),i=n*2.399963;return`tap(vec2(${(Math.cos(i)*r).toFixed(6)}, ${(Math.sin(i)*r).toFixed(6)}))`}).join(`
    + `))(e)}) / ${e}.;
}`);plain=()=>this.program(`lay`,c,l);room(e,t,n){if(e&&e.w>=t.w&&e.h>=t.h)return e;let{gl:r}=this,i=a(e?.w??0,t.w,n.pw),o=a(e?.h??0,t.h,n.ph);e&&(r.deleteTexture(e.tex),r.deleteFramebuffer(e.fbo));let s=r.createTexture();r.bindTexture(r.TEXTURE_2D,s),r.texImage2D(r.TEXTURE_2D,0,r.RGBA8,i,o,0,r.RGBA,r.UNSIGNED_BYTE,null);for(let e of[r.TEXTURE_WRAP_S,r.TEXTURE_WRAP_T])r.texParameteri(r.TEXTURE_2D,e,r.CLAMP_TO_EDGE);for(let e of[r.TEXTURE_MIN_FILTER,r.TEXTURE_MAG_FILTER])r.texParameteri(r.TEXTURE_2D,e,r.LINEAR);let c=r.createFramebuffer();return r.bindFramebuffer(r.FRAMEBUFFER,c),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,s,0),{w:i,h:o,fbo:c,tex:s}}open(e,t){let{gl:n}=this;n.bindFramebuffer(n.FRAMEBUFFER,e.fbo),n.viewport(0,0,t.w,t.h),n.clear(n.COLOR_BUFFER_BIT)}runs(e){let{gl:t}=this;t.bindVertexArray(e.vao),t.drawArraysInstanced(t.TRIANGLE_STRIP,0,4,e.count)}prepare(e,t,n,a,o,s,c=u){let{gl:l}=this;if(!e.gather(l,this.quad))return;let d={w:t,h:n,pw:Math.ceil(t*a),ph:Math.ceil(n*a),scale:a},f=r(e.area,d),p=this.blur(c);if(!f||!p)return;this.loose=this.room(this.loose,f,d),e.target=this.room(e.target,f,d),this.open(this.loose,f),s(f),this.open(e.target,f),l.disable(l.BLEND),l.useProgram(p.id),i(l,p,f),l.activeTexture(l.TEXTURE0),l.bindTexture(l.TEXTURE_2D,this.loose.tex),l.uniform1i(p.at.uLoose??null,0),l.uniform2f(p.at.uTexel??null,1/this.loose.w,1/this.loose.h);let m=d.ph-f.y-f.h;l.uniform4f(p.at.uRim??null,.5-f.x,.5-m,d.pw-f.x-.5,d.ph-m-.5),l.uniform1f(p.at.uRadius??null,Math.sqrt(Math.max((o*a)**2-2/3,.25))),this.runs(e),l.enable(l.BLEND),e.pane=f}lay(e,t,n){let{gl:r}=this,a=n??this.plain();if(!e.pane||!a||!e.target)return;let{map:o}=e.pane,[s,c]=[e.pane.w/e.target.w/2,e.pane.h/e.target.h/2];r.useProgram(a.id),i(r,a,t),r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,e.target.tex),r.uniform1i(a.at.uSoft??null,0),r.uniform4f(a.at.uPick??null,o[0]*s,o[1]*c,(o[2]+1)*s,(o[3]+1)*c),this.runs(e)}};export{e as a,r as c,d as i,a as l,t as n,s as o,c as r,i as s,n as t};