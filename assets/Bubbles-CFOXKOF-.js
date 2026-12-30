import{$,A as e,C as n,G as r,I as i,K as a,N as o,O as s,P as c,Q as l,R as u,S as d,T as f,U as p,W as m,X,a as g,c as _,d as v,et as y,i as b,k as x,l as S,nt as C,o as ee,r as w,s as T,tt as E,u as te,w as D,x as O,z}from"./index-ZbnSUCXA.js";function A(e,t){let n=document.createElement(`span`);if(n.hidden=!0,n.style.color=t,!n.style.color)return;e.append(n);let r=getComputedStyle(n).color;n.remove();let i=document.createElement(`canvas`);i.width=i.height=1;let a=i.getContext(`2d`,{willReadFrequently:!0});if(!a)return;a.fillStyle=r,a.fillRect(0,0,1,1);let[o,s,c,l]=a.getImageData(0,0,1,1).data;return l?[o/255,s/255,c/255]:void 0}function ne(e){if(!getComputedStyle(e).getPropertyValue(`--ui-bg`).trim())return matchMedia(`(prefers-color-scheme: dark)`).matches;let t=A(e,`var(--ui-bg)`);return!!t&&.2126*t[0]+.7152*t[1]+.0722*t[2]<.5}function re(e,t,n){return(t?.length?t:n?[n]:[]).map(t=>A(e,t)).filter(e=>!!e)}var ie=(e={})=>({x:0,y:0,hw:20,hh:20,bulge:0,oval:0,ovalAt:0,tri:0,triAt:0,stem:void 0,dent:[0,0,0,1],hole:[0,0,1,0],torn:1,thick:470,drain:0,flow:0,seed:0,power:1,alpha:1,tint:void 0,...e}),j=32,M=`#version 300 es
uniform vec2 uView, uAt, uReach;
out vec2 p;
void main() {
  p = (vec2(gl_VertexID & 1, gl_VertexID >> 1) * 2. - 1.) * uReach;
  vec2 c = (uAt + p) / uView * 2. - 1.;
  gl_Position = vec4(c.x, -c.y, 0., 1.);
}`,N=`#version 300 es
precision highp float;
precision highp sampler3D;
in vec2 p;
out vec4 color;
uniform sampler3D uNoise;
uniform vec4 uBody, uWave, uStem, uFrom, uDent, uHole, uFilm, uTint;
uniform vec3 uLook;
uniform float uDark, uRound;

// How hard a finger presses here
float poke = 0.;

// Smooth noise from a small tiling block of random numbers
float noise(vec3 q) {
  vec3 i = floor(q), f = q - i;
  f = f * f * (3. - 2. * f);
  return texture(uNoise, (i + f + .5) / ${j}.).r;
}

// Light left over by the two faces of the film, averaged over what each cone of the eye sees
vec3 interference(float path) {
  vec3 wave = vec3(608., 545., 458.);
  vec3 blur = 3.14159 * path * vec3(30., 28., 24.) / (wave * wave);
  return .5 - .5 * exp(-2. * blur * blur) * cos(6.28319 * path / wave);
}

// Thin at the top, thicker below, stirred in slow bands
float thickness(vec3 q) {
  float t = uFilm.z, s = uFilm.w;
  if (uBody.x > uBody.y * 1.2) q.x *= .5;
  vec3 a = q * vec3(1.1, 1.5, 1.1) + vec3(s, t * .11, t * .07);
  float w = noise(a) - .5;
  float v = noise(a * 1.9 + vec3(w * 2.2, 7.3, -t * .09)) - .5;
  float band = noise(vec3(q.x * .9 + w * 2.6 + s, q.y * 2.6 + v * 1.9 - t * .06, q.z * .9 + t * .05)) - .5;
  float fall = smoothstep(-1.25, 1.35, q.y);
  float d = uFilm.x * (.42 + .95 * fall + (.85 * band + .3 * v) * (.35 + .65 * fall));
  d *= 1. - .62 * poke;
  float line = mix(-1.6, 1.7, uFilm.y);
  return max(d, 0.) * smoothstep(line - .55, line + .75, q.y + w * .5);
}

vec3 film(vec3 q, float nz) {
  float inside = sqrt(1. - (1. - nz * nz) / 1.769);
  vec3 c = interference(2.66 * thickness(q) * inside);
  if (uDark > .5) c = pow(c, vec3(.72));
  if (uTint.a > 0.) {
    float l = dot(c, vec3(.3, .5, .2));
    c = mix(c, uTint.rgb * (.35 + 1.1 * l), uTint.a);
  }
  return c;
}

float sky(vec3 r) {
  return .3 + .7 * smoothstep(-.5, .95, -r.y) + .22 * smoothstep(.55, 1., r.y);
}

// A tall window, seen in the direction r
float window(vec3 r, float size) {
  const vec3 w = vec3(-.6799, -.6999, .2187), a = vec3(.3062, 0., .9520), b = vec3(-.6663, .7142, .2143);
  float k = dot(r, w);
  if (k <= .05) return 0.;
  vec2 q = abs(vec2(dot(r, a), dot(r, b)) / k / size) - vec2(.27, .33);
  float d = length(max(q, 0.)) + min(max(q.x, q.y), 0.) - .1;
  return 1. - smoothstep(-.09, .07, d);
}

void main() {
  float hw = uBody.x, hh = uBody.y, straight = max(hw - hh, 0.);
  vec2 u = p / hh;
  if (straight > .5) {
    float e = abs(p.x) - straight;
    float k = uBody.z * straight;
    float out_ = max(e, 0.) / hh;
    if (k > .5) {
      float none = k * log(1. + exp(-straight / k));
      out_ = (k * log(1. + exp(e / k)) - none) / (k * log(1. + exp(hh / k)) - none);
    }
    u.x = sign(p.x) * out_;
  }
  float th = atan(u.y, u.x);
  u /= 1. + uWave.x * cos(2. * (th - uWave.y)) + uWave.z * cos(3. * (th - uWave.w));
  float t = length(u);
  float cover;
  vec2 n = u;

  if (uStem.w > 0.) {
    // Under the ball a tube flares onto the edge
    float along = p.y, side = p.x;
    float up = uStem.x - along;
    float flare = uStem.z * .55;
    float grow = (uStem.z - uStem.y) * exp(-max(up, 0.) / flare);
    float open = uStem.y + grow, slope = grow / flare;
    float tube = (abs(side) - open) / sqrt(1. + slope * slope);
    tube = max(tube, -along);
    float ball = (t - 1.) * hh;
    float k = 1.5 + uStem.y;
    float h = clamp(.5 + .5 * (tube - ball) / k, 0., 1.);
    float d = mix(tube, ball, h) - k * h * (1. - h);
    float x = clamp(side / open, -1., 1.);
    vec2 nt = vec2(x, -slope) / sqrt(1. + slope * slope);
    n = mix(nt, u, h);
    float to = mix(length(n), 1., smoothstep(-min(k, open) * .7, 0., d));
    n *= to / max(length(n), 1e-3);
    t = to;
    // It ends on the outline of what it is blown from, which may curve away from under it
    if (up < 0.) d = max(d, max(abs(side) - open, p.y - uFrom.y));
    vec2 g = abs(p - uFrom.xy) - uFrom.zw + uRound;
    float off = length(max(g, 0.)) + min(max(g.x, g.y), 0.) - uRound;
    cover = clamp(.5 - d / uLook.z, 0., 1.) * clamp(off / uLook.z + .5, 0., 1.);
  }
  else cover = clamp((1. - t) / max(fwidth(t), 1e-4) + .5, 0., 1.);
  if (cover <= 0.) discard;
  n *= min(1., .9995 / max(length(n), 1e-4));
  if (uDent.z != 0.) {
    vec2 q = (p - uDent.xy) / uDent.w;
    // The film is squeezed thin under it, which shows as rings of colour
    poke = uDent.z * exp(-dot(q, q) * .7);
    n -= q * uDent.z * .9 * exp(-dot(q, q)) * (1. - t * t * t * t);
  }

  float nz = sqrt(max(1. - dot(n, n), 0.));

  vec3 front = vec3(p / hh, nz), back = vec3(p / hh, -nz);
  float f1 = 1., f2 = 1., lip = 0.;
  if (uHole.w > 0.) {
    vec3 ball = vec3(p.x / hw, p.y / hh, nz);
    float rag = (noise(front * 7. + uFilm.w) - .5) * uLook.x * .22;
    float a1 = acos(clamp(dot(normalize(ball), uHole.xyz), -1., 1.)) + rag - uHole.w;
    float a2 = acos(clamp(dot(normalize(ball * vec3(1., 1., -1.)), uHole.xyz), -1., 1.)) + rag - uHole.w;
    float soft = 1.4 * uLook.z / hh + .02;
    f1 = smoothstep(-soft, soft, a1);
    f2 = smoothstep(-soft, soft, a2);
    float wide = .035 + 1.4 / hh;
    lip = f1 * exp(-a1 * a1 / (wide * wide)) + .5 * f2 * exp(-a2 * a2 / (wide * wide));
  }

  float graze = 1. - nz;
  float mirror = .08 + .25 * graze + .75 * graze * graze * graze + .2 * max(poke, 0.);
  vec3 r1 = vec3(2. * nz * n, 2. * nz * nz - 1.);
  vec3 r2 = vec3(-r1.xy, r1.z);
  vec3 c1 = film(front, nz) * f1, c2 = film(back, nz) * f2;
  float s1 = sky(r1), s2 = sky(r2);
  // Film drained this far mirrors nothing: it only shows as a hairline at the rim
  vec3 shine = (c1 * s1 + .62 * c2 * s2) * mirror;
  float rest = (f1 + .62 * f2) / 1.62;
  float w1 = window(r1, 1.) * f1, w2 = window(r2, .62) * f2;
  vec3 lamp = w1 * mix(vec3(.62), c1 * 1.25, .42) + w2 * .42 * mix(vec3(.5), c2 * 1.3, .6);
  // A hairline that also holds up on the smallest bubbles
  float edge = (.75 * pow(graze, 5.) + .5 * smoothstep(3. * uLook.z + .7, 0., (1. - t) * hh)) * .5 * (f1 + f2);

  float power = uLook.y;
  vec3 light;
  float a;
  if (uDark > .5) {
    light = shine * 1.25 + lamp * .95 + edge * vec3(.2, .23, .27) + lip * vec3(.5, .54, .6);
    a = clamp(max(light.r, max(light.g, light.b)) * .75, 0., 1.);
  }
  else {
    // On a light page the film takes light away: its colours lie over the page as a stain
    vec3 stain = (c1 * s1 + .62 * c2 * s2) / 1.62;
    float level = max(stain.r, max(stain.g, stain.b));
    vec3 hue = stain / max(level, .05);
    hue = mix(vec3(dot(hue, vec3(.3, .55, .15))), hue, 1.35);
    a = clamp(mirror * (.2 * rest + 1.4 * level) * .9 + edge * .45 + lip * .45, 0., 1.);
    light = clamp(hue * mix(.86, .62, graze), 0., 1.);
    light = mix(light, vec3(.36, .42, .52), clamp(lip * .5 + edge * .55, 0., .8)) * a;
    float l = w1 * .55 + w2 * .3;
    light = light * (1. - l) + l;
    a = a * (1. - l) + l;
  }
  color = vec4(light * power, min(1., a * power)) * cover * uBody.w;
}`,P=`#version 300 es
layout(location = 0) in vec4 drop;
uniform vec2 uView;
uniform float uDpr;
out float a;
out float size;
void main() {
  size = drop.z * uDpr * 2.;
  a = drop.w * min(1., size * size / 5.);
  size = max(size, 2.2);
  gl_PointSize = size + 1.5;
  vec2 c = drop.xy / uView * 2. - 1.;
  gl_Position = vec4(c.x, -c.y, 0., 1.);
}`,F=`#version 300 es
precision highp float;
in float a;
in float size;
uniform vec3 uInk;
uniform float uDark;
out vec4 color;
void main() {
  vec2 q = (gl_PointCoord * 2. - 1.) * (size + 1.5) / size;
  float d = length(q);
  float body = smoothstep(1.25, .45, d);
  float glint = smoothstep(.75, 0., length(q + vec2(.25, .3)));
  float k = body * a;
  color = uDark > .5 ? vec4(uInk * k * (.6 + .6 * glint), k * .5) : vec4(uInk * (1. - glint * .25), 1.) * k;
}`,I=class{cv=document.createElement(`canvas`);gl=this.cv.getContext(`webgl2`,{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1});programs=new Map;drops;stirred=!1;users=0;get lost(){return!!this.gl?.isContextLost()}get ok(){return!!this.gl&&!this.lost}use(e,t){let n=this.gl,r=this.programs.get(t);if(!r){let i=n.createProgram();for(let[r,a]of[[n.VERTEX_SHADER,e],[n.FRAGMENT_SHADER,t]]){let e=n.createShader(r);n.shaderSource(e,a),n.compileShader(e),n.attachShader(i,e)}if(n.linkProgram(i),r={id:i,at:{}},n.getProgramParameter(i,n.LINK_STATUS)){let e=n.getProgramParameter(i,n.ACTIVE_UNIFORMS);for(let t=0;t<e;t++){let{name:e}=n.getActiveUniform(i,t);r.at[e]=n.getUniformLocation(i,e)}}this.programs.set(t,r)}if(n.useProgram(r.id),!this.stirred){this.stirred=!0,n.bindTexture(n.TEXTURE_3D,n.createTexture()),n.texStorage3D(n.TEXTURE_3D,1,n.R8,j,j,j),n.texSubImage3D(n.TEXTURE_3D,0,0,0,0,j,j,j,n.RED,n.UNSIGNED_BYTE,function(){let e=new Uint8Array(j**3),t=e=>e-Math.floor(e);for(let n=0;n<e.length;n++){let r=[n%j,Math.floor(n/j)%j,Math.floor(n/j/j)].map(e=>e<j/2?e:e-j),i=t(r[0]*.1031),a=t(r[1]*.103),o=t(r[2]*.0973),s=i*(a+33.33)+a*(i+33.33)+o*(o+33.33);i+=s,a+=s,o+=s,e[n]=Math.round(t((i+a)*o)*255)}return e}());for(let e of[n.TEXTURE_MIN_FILTER,n.TEXTURE_MAG_FILTER])n.texParameteri(n.TEXTURE_3D,e,n.LINEAR)}return r.at}draw(e,t,n){let{ctx:r,w:i,h:a,dpr:o,dark:s}=e;if(!this.ok)return k(e,t,n);let c=this.gl,l=r.canvas.width,u=r.canvas.height;this.cv.width<l&&(this.cv.width=l),this.cv.height<u&&(this.cv.height=u),c.viewport(0,0,l,u),c.enable(c.SCISSOR_TEST),c.scissor(0,0,l,u),c.clearColor(0,0,0,0),c.clear(c.COLOR_BUFFER_BIT),c.enable(c.BLEND),c.blendFunc(c.ONE,c.ONE_MINUS_SRC_ALPHA);let d=this.use(M,N),f=e=>d[e]??null;c.uniform2f(f(`uView`),i,a),c.uniform1f(f(`uDark`),+!!s);for(let e of t){if(e.alpha<=0||e.hh<.5||e.hole[3]>=Math.PI)continue;let t=1.03+Math.abs(e.oval)+Math.abs(e.tri),n=e.stem?Math.max(e.stem.far+e.stem.foot,e.stem.foot)+2:0;if(c.uniform2f(f(`uAt`),e.x,e.y),c.uniform2f(f(`uReach`),Math.max(e.hw*t+2,n),Math.max(e.hh*t+2,n)),c.uniform4f(f(`uBody`),e.hw,e.hh,e.bulge,e.alpha),c.uniform4f(f(`uWave`),e.oval,e.ovalAt,e.tri,e.triAt),c.uniform4f(f(`uStem`),e.stem?.far??1,e.stem?.waist??0,e.stem?.foot??0,+!!e.stem),e.stem){let{x:t,y:n,hw:r,hh:i,r:a}=e.stem.from;c.uniform4f(f(`uFrom`),t-e.x,n-e.y,r,i),c.uniform1f(f(`uRound`),a)}c.uniform4f(f(`uDent`),...e.dent),c.uniform4f(f(`uHole`),...e.hole),c.uniform4f(f(`uFilm`),e.thick,e.drain,e.flow,e.seed),c.uniform4f(f(`uTint`),...e.tint??[0,0,0],e.tint?.72:0),c.uniform3f(f(`uLook`),e.torn,e.power,1/o),c.drawArrays(c.TRIANGLE_STRIP,0,4)}if(n?.count){let e=this.use(P,F);if(c.uniform2f(e.uView??null,i,a),c.uniform1f(e.uDpr??null,o),c.uniform1f(e.uDark??null,+!!s),c.uniform3f(e.uInk??null,...R(s)),!this.drops){let e=c.createVertexArray(),t=c.createBuffer();c.bindVertexArray(e),c.bindBuffer(c.ARRAY_BUFFER,t),c.enableVertexAttribArray(0),c.vertexAttribPointer(0,4,c.FLOAT,!1,0,0),this.drops={vao:e,buffer:t,room:0}}c.bindVertexArray(this.drops.vao),c.bindBuffer(c.ARRAY_BUFFER,this.drops.buffer),this.drops.room<n.shown.length&&(this.drops.room=n.shown.length,c.bufferData(c.ARRAY_BUFFER,n.shown.byteLength,c.DYNAMIC_DRAW)),c.bufferSubData(c.ARRAY_BUFFER,0,n.shown,0,n.count*4),c.drawArrays(c.POINTS,0,n.count),c.bindVertexArray(null)}r.setTransform(1,0,0,1,0,0),r.clearRect(0,0,l,u),r.drawImage(this.cv,0,this.cv.height-u,l,u,0,0,l,u)}leave(){this.users--,this.users||(this.cv.width=this.cv.height=1)}},L;function ae(){return(!L||!L.ok&&!L.users||L.lost)&&(L=new I),L.users++,L}var R=e=>e?[.86,.92,1]:[.5,.56,.68];function k({ctx:e,w:t,h:n,dpr:r,dark:i},a,o){e.setTransform(r,0,0,r,0,0),e.clearRect(0,0,t,n);for(let t of a){let n=1-t.hole[3]/Math.PI;if(t.alpha<=0||n<=0||t.hh<1)continue;e.save(),e.translate(t.x,t.y),t.stem&&(e.beginPath(),e.rect(-1e3,-1e3,2e3,1e3+t.stem.far),e.clip()),e.beginPath(),e.roundRect(-t.hw,-t.hh,t.hw*2,t.hh*2,t.hh),e.clip();let r=e.createLinearGradient(-t.hw*.6,-t.hh,t.hw*.6,t.hh);(t.tint?[.75,1,.8,1].map(e=>t.tint.map(t=>t*255*e)):[[214,180,96],[206,92,168],[84,150,214],[84,190,150]]).forEach((e,t)=>r.addColorStop(t/3,`rgb(${e.join(` `)} / ${i?.75:.6})`)),e.strokeStyle=r;for(let[r,i]of[[t.hh*.5,.1],[t.hh*.24,.2],[2,.8]])e.lineWidth=r,e.globalAlpha=t.alpha*n*i,e.beginPath(),e.roundRect(-t.hw,-t.hh,t.hw*2,t.hh*2,t.hh),e.stroke();e.globalAlpha=t.alpha*n*.7,e.fillStyle=`#fff`,e.beginPath(),e.ellipse(-t.hw+t.hh*.62,-t.hh*.45,t.hh*.17,t.hh*.1,-.7,0,Math.PI*2),e.fill(),e.restore()}if(o){e.fillStyle=`rgb(${R(i).map(e=>e*255).join(` `)})`;for(let t=0;t<o.count*4;t+=4)e.globalAlpha=Math.min(1,o.shown[t+3]),e.beginPath(),e.arc(o.shown[t],o.shown[t+1],o.shown[t+2],0,Math.PI*2),e.fill();e.globalAlpha=1}}var oe=Math.PI*2,B=(e,t=0,n=1)=>e<t?t:e>n?n:e,se=(e,t,n)=>e+(t-e)*n,V=(e,t,n)=>{let r=B((n-e)/(t-e));return r*r*(3-2*r)},H=(e,t,n)=>t+e()*(n-t);function ce(e){let t=Math.imul(Math.floor(e)^0x51ed270b,0x85ebca6b)>>>0;return()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}var U=e=>B(.035+e*6e-4,.045,.085),W=9,le=class{room;shown;count=0;coarse=1;data;live=0;constructor(e=1100){this.room=e,this.data=new Float32Array(e*W),this.shown=new Float32Array(e*4)}get busy(){return this.live>0}burst(e,t,n=1){let r=Math.sqrt(e.hw*e.hh),i=Math.round(B(34+r*4.4,40,380)*n),[a,o,s]=e.hole,c=U(e.hh);for(let n=0;n<i&&this.live<this.room;n++){let n=H(t,-1,1)*.9,i=t()*oe,l=Math.sqrt(1-n*n),u=l*Math.cos(i),d=l*Math.sin(i),f=B(u*a+d*o+n*s,-1,1),p=Math.acos(f),m=1/Math.max(.15,Math.sin(p)),X=(u*f-a)*m,g=(d*f-o)*m,_=H(t,30,150)*(.6+r/90),v=this.live++*W,y=this.data,b=Math.max(0,e.hw-e.hh);y[v]=e.x+u*e.hh+(b?(u*.35+H(t,-.65,.65))*b:0),y[v+1]=e.y+d*e.hh,y[v+2]=X*_+u*H(t,-10,34),y[v+3]=g*_+d*H(t,-10,34);let x=t()**3;y[v+4]=.26+x*(.5+r*.005),y[v+5]=-p/Math.PI*c,y[v+6]=H(t,.35,.8)+x*.35,y[v+7]=14+x*95,y[v+8]=H(t,.4,1)}}step(e,t=0){let n=this.data,r=Math.exp(-e*8.5);for(let i=this.live-1;i>=0;i--){let a=i*W,o=n[a+5]+=e;o>n[a+6]?(this.live--,n.copyWithin(a,this.live*W,(this.live+1)*W)):o<0||(n[a+2]=t+(n[a+2]-t)*r,n[a+3]=n[a+7]+(n[a+3]-n[a+7])*r,n[a]+=n[a+2]*e,n[a+1]+=n[a+3]*e)}}show(e=0,t=0){let n=this.data;this.count=0;for(let r=0;r<this.live;r++){let i=r*W,a=n[i+5];if(a<0)continue;let o=this.count++*4,s=1-a/n[i+6];this.shown[o]=n[i]+e,this.shown[o+1]=n[i+1]+t,this.shown[o+2]=n[i+4]*(.75+.25*s)*this.coarse,this.shown[o+3]=n[i+8]*V(0,.75,s)}}clear(){this.live=this.count=0}},G={needs:[`webgl2`],without:`lighter`,slow:`lighter`},ue={density:2,gap:0,mist:1,drop:1,count:1},de={density:1.5,gap:12.5,mist:.5,drop:1.4,count:.75},et=()=>S(G)===`lighter`?de:ue,K={soft:{mist:1,gone:.34,grow:.62,young:0},light:{mist:.55,gone:.12,grow:.42,young:0},grand:{mist:1.7,gone:.5,grow:.7,young:3}},tt=20;function nt(e,t={},n){let i=X(!1),a=X(!1),s=ie({bulge:.12}),u=new le(700),d=[],f=w(),p={l:0,t:0,w:0,h:0},m,y,x,S,C=!1,E=0,D,O,z=ue,A=``,j=0,M=1,N=!1,P=!1,F=Math.random,I=0,L=0,R=0,k=`whole`,W=0,G=K.soft,de,nt=1,rt=0,it=0,q=0,J=0,Y=0,h={x:0,y:0},at=0,ot=0,Z=0,$=()=>e.value?.parentElement;function st(){let e=P?0:Math.sin(R*1.15);if(s.hw=I/2+.5*e-.5,s.hh=L/2-.4*e-.5,s.hole[3]=0,s.alpha=1,s.drain=0,k===`torn`)s.hole[3]=Math.PI*W/U(s.hh);else if(k===`gone`)s.alpha=0;else if(k===`growing`){let e=B(W/G.grow),t=1-(1-B(e/.72))**3,n=V(.12,1,e);s.hh*=se(.08,1,t),s.hw=se(s.hh,s.hw,n),s.alpha=V(0,.16,e),s.drain=.35*(1-e)}s.hh*=1-.055*q,s.hw*=1+.012*q,s.oval=at*Math.cos(ot),s.dent=[h.x,h.y,q,L*.36],s.power=nt*(1+.3*rt)*(1-.6*Z),s.tint=de}function ct(){m?.lost&&(m.leave(),m=ae());let n=e.value,r=$(),i=n?.getContext(`2d`);if(!n||!r||!i||!m)return;let o=function(e,n){M=_(n);let r=T(n,M);I=r.width,L=r.height;let i=u.busy||d.length||k===`torn`,a=i?Math.max(8,l(t).spread??56):6,o=i&&d.length?a*1.5:a,[s,c,m,X]=g(new DOMRect(r.left-a,r.top-o,I+a*2,L+o+a),f.of(e),M);p.l=Math.floor(s)-a,p.t=Math.floor(c)-o,p.w=Math.max(1,Math.ceil(m-s)),p.h=Math.max(1,Math.ceil(X-c));let v=b(M,z.density),y=Math.round(p.w*v),x=Math.round(p.h*v);e.width!==y&&(e.width=y),e.height!==x&&(e.height=x);let S=`${p.l-n.clientLeft}px ${p.t-n.clientTop}px ${p.w}px ${p.h}px`;if(S!==A){A=S;let[t,n,r,i]=S.split(` `);Object.assign(e.style,{left:t,top:n,width:r,height:i})}return v}(n,r);st(),s.x=I/2-p.l,s.y=L/2-p.t;let c=[s,...d.filter(e=>e.wait<=0).map(({film:e})=>({...e,x:e.x-p.l,y:e.y-p.t}))];u.show(-p.l,-p.t),m.draw({ctx:i,w:p.w,h:p.h,dpr:o,dark:N},c,u),a.value=!0}function lt(e){if(E=0,e-j<Math.max(5,z.gap))return dt();let t=B((e-j)/1e3,0,.05);j=e,Z&&=Math.max(0,Z-t*2.4),P||function(e){W+=e,R+=e,rt+=(it-rt)*(1-Math.exp(-e*5)),s.flow+=e*(.55+1.9*rt+2.5*Math.abs(J)*.04);for(let t=e;t>0;t-=.004){let e=Math.min(t,.004);J+=((Y-q)*1500-J*44)*e,q+=J*e}at*=Math.exp(-e*9),ot+=e*oe*7.5,k===`torn`&&W>U(s.hh)?[k,W]=[`gone`,0]:k===`gone`&&W>G.gone?(k=`growing`,W=0,s.seed=F()*90,en()):k===`growing`&&W>G.grow&&(k=`whole`,W=0,at=.022,ot=0),u.step(e);for(let t=d.length-1;t>=0;t--){let n=d[t],{film:r}=n;if((n.wait-=e)>0)continue;if(r.flow+=e,r.hole[3]){r.hole[3]+=Math.PI*e/U(r.hh),r.hole[3]>Math.PI&&d.splice(t,1);continue}r.alpha=Math.min(1,r.alpha+e*9),n.left-=e;let i=1-Math.exp(-e*3);n.vx+=(Math.sin(R*1.7+n.phase)*12-n.vx)*i,n.vy+=(-46-n.vy)*i,r.x+=n.vx*e,r.y+=n.vy*e,r.drain=.9*V(.5,0,n.left),(n.left<0||r.y-r.hh<p.t+4)&&(r.hole=[0,-.8,.6,.01],u.burst(r,F,z.mist))}}(t),ct();let n=k!==`whole`||!!Z;i.value&&!n&&(i.value=!1),dt()}function ut(){z=et(),u.coarse=z.drop}function dt(){let e=C&&!((P||l(t).disabled)&&k===`whole`&&!u.busy&&!d.length&&!Z),n=e&&k===`whole`&&!Z&&!u.busy&&!d.length&&Math.abs(q-Y)<.01&&Math.abs(J)<.2&&at<.002;e&&!n?O??=te():(O?.(),O=void 0),n?(ut(),D??=v((e,t)=>E||lt(t),tt)):(D?.(),D=void 0,e&&!E&&(E=requestAnimationFrame(lt)))}function Q(){C&&(E||(j=performance.now()),ct(),dt())}function en(e={}){let n=$();if(!n)return;let r=l(t);N=ne(n),[de]=re(n,void 0,e.color??r.color),nt=B(e.intensity??r.intensity??1,0,2)*(r.disabled?.4:1)}function tn(e){let t=T($(),M),n=ee(e,M);return{x:B(n.x-t.left-I/2,-I/2,I/2),y:B(n.y-t.top-L/2,-L/2,L/2)}}function nn(){cancelAnimationFrame(E),E=0,O?.(),O=void 0,D?.(),D=void 0,u.clear(),d.length=0,k=`whole`,Y=q=J=at=Z=0,i.value=!1;let t=e.value;t&&(t.width=t.height=0)}return c(()=>{let e=$();if(!e)return;let n=matchMedia(`(prefers-reduced-motion: reduce)`);P=n.matches;let i=()=>{F=ce(l(t).seed??Math.random()*2**32),s.seed=F()*90,s.flow=F()*60,R=F()*9,s.thick=H(F,430,520)};i(),m=ae(),r(()=>l(t).seed,()=>{i(),Q()}),r(()=>{let{color:e,intensity:n,disabled:r}=l(t);return[e,n,r]},()=>{en(),Q()}),y=new MutationObserver(()=>{en(),Q()}),y.observe(document.documentElement,{attributes:!0,attributeFilter:[`class`,`style`,`data-theme`]}),x=new ResizeObserver(Q),x.observe(e),S=new IntersectionObserver(e=>{let t=!!e.at(-1)?.isIntersecting;t!==C&&((C=t)?(P=n.matches,f.reset(),ut(),en(),Q()):nn())},{rootMargin:`0px`}),S.observe(e)}),o(()=>{C=!1,y?.disconnect(),x?.disconnect(),S?.disconnect(),nn(),m?.leave(),m=void 0}),{trigger:function(e,r={}){if(Y=0,!C||!$()||l(t).disabled)return;if(P)return Z=1,i.value=!0,n?.(),Q();if(k===`torn`||k===`gone`)return;G=K[r.preset??l(t).preset??`soft`],(r.color||r.intensity!==void 0)&&en(r),st();let a=e?tn(e):h,o=B(a.x/s.hw,-.95,.95),c=B(a.y/s.hh,-.95,.95),f=Math.hypot(o,c);f>.95&&([o,c]=[o/f*.95,c/f*.95]),s.hole=[o,c,Math.sqrt(1-o*o-c*c),.01],s.x=I/2,s.y=L/2,u.burst(s,F,G.mist*z.mist);for(let e=0;e<G.young;e++){let t=H(F,.09,.17)*L;d.push({film:ie({x:I/2+(e-1+H(F,-.3,.3))*I*.26,y:H(F,.15,.4)*L,hw:t,hh:t,seed:F()*90,tint:de,power:nt,alpha:0}),vx:H(F,-30,30),vy:H(F,-90,-50),wait:.05+e*.03,left:H(F,.7,1.5),phase:F()*oe})}q=J=0,k=`torn`,W=0,i.value=!0,n?.(),Q()},press:function(e){!C||P||l(t).disabled||(h=e?tn(e):{x:0,y:-L*.08},h={x:h.x*.85,y:h.y*.6},Y=1,Q())},lift:function(){Y=0,Q()},enliven:function(e){it=+!!e,P&&(rt=it),Q()},active:i,drawn:a}}var rt=[`type`,`disabled`],it={class:`sbb-label inline-flex items-center gap-[0.5em]`},q=e({__name:`BubbleButton`,props:{label:{default:void 0},icon:{default:void 0},size:{default:52},triggerOn:{default:void 0},preset:{default:`soft`},color:{default:void 0},intensity:{default:1},seed:{default:void 0},spread:{default:56},type:{default:`button`},disabled:{type:Boolean,default:!1}},emits:[`start`,`end`,`pop`],setup(e,{expose:t,emit:a}){let o=e,c=a,l=p(),g=m(`root`),_=X(null),v=O(()=>!o.label&&!l.default),{trigger:b,press:x,lift:S,enliven:ee,active:w,drawn:T}=nt(_,O(()=>({preset:o.preset,color:o.color,intensity:o.intensity,seed:o.seed,spread:o.spread,disabled:o.disabled})),()=>c(`pop`)),te=!1,A=!1;function ne(e){te=e.over??te,A=e.focused??A,ee(te||A)}function re(e){e.button||x({x:e.clientX,y:e.clientY})}function ie(e){e.key===` `&&!e.repeat&&x()}function j(e){b(e.detail?{x:e.clientX,y:e.clientY}:void 0)}function M(e,t){b(e,t)}return r(()=>o.triggerOn,()=>M()),r(w,e=>{c(e?`start`:`end`)}),t({trigger:M,pop:()=>M(),focus:()=>g.value?.focus()}),(t,r)=>{let a=z(`UIcon`);return i(),f(`button`,{ref_key:`root`,ref:g,type:e.type,disabled:e.disabled,class:y([`sbb relative isolate inline-flex shrink-0 cursor-pointer touch-manipulation items-center justify-center rounded-full font-medium whitespace-nowrap text-highlighted outline-offset-4 outline-inverted select-none focus-visible:outline-2 disabled:cursor-not-allowed disabled:text-dimmed`,!$(T)&&`ring ring-inset ring-accented`]),style:E({height:`${e.size}px`,width:v.value?`${e.size}px`:void 0,padding:v.value?0:`0 ${e.size*.52}px`,fontSize:`${Math.min(18,Math.max(13,e.size*.29))}px`}),onClick:j,onPointerdown:re,onPointerup:r[0]||=(...e)=>$(S)&&$(S)(...e),onPointercancel:r[1]||=(...e)=>$(S)&&$(S)(...e),onPointerenter:r[2]||=e=>e.pointerType===`mouse`&&ne({over:!0}),onPointerleave:r[3]||=e=>($(S)(),ne({over:!1})),onKeydown:ie,onKeyup:r[4]||=(...e)=>$(S)&&$(S)(...e),onFocus:r[5]||=e=>ne({focused:!!g.value?.matches(`:focus-visible`)}),onBlur:r[6]||=e=>($(S)(),ne({focused:!1}))},[d(`canvas`,{ref_key:`canvas`,ref:_,width:`0`,height:`0`,"aria-hidden":`true`,class:`pointer-events-none absolute -z-10 max-w-none`},null,512),d(`span`,it,[u(t.$slots,`icon`,{},()=>[e.icon?(i(),n(a,{key:0,name:e.icon,class:`shrink-0`,style:E({fontSize:`${v.value?e.size*.38:e.size*.35}px`})},null,8,[`name`,`style`])):D(``,!0)]),u(t.$slots,`default`,{},()=>[s(C(e.label),1)])])],46,rt)}}}),J={soft:{count:6,size:46,life:[1.7,4]},light:{count:3,size:24,life:[1.1,2.2]},grand:{count:12,size:70,life:[2.4,5.6]}},Y=1/120,h=16;function at(e,t,n={},r){let i=X(!1),a=[],s=[],c=new le,u=w(),d={l:0,t:0,r:0,b:0},f,p=ue,m,g,v,y=0,x=0,S=0,C=1,E=!1,D=Math.random,O,z=-1;function A(e){let t=e.parentElement;C=_(t);let r=T(t,C),i=T(document.documentElement,C),a=Math.max(60,l(n).spread??280),o=Math.min(110,a),c=Math.max(r.left-o,0),f=Math.min(r.right+o,document.documentElement.clientWidth/C),m=Math.max(r.top-a,i.top),X=Math.min(r.bottom+30,Math.max(i.bottom,innerHeight/C));for(let{el:t,x:n,y:r}of u.of(e)){let e=T(t,C);n&&([c,f]=[Math.max(c,e.left),Math.min(f,e.right)]),r&&([m,X]=[Math.max(m,e.top),Math.min(X,e.bottom)])}let g=Math.max(1,Math.round(f-c)),v=Math.max(1,Math.round(X-m)),y=Math.round(c-r.left),x=Math.round(m-r.top);Object.assign(d,{l:y,t:x,r:y+g,b:x+v});let S=b(C,p.density),ee=Math.round(g*S),w=Math.round(v*S);e.width!==ee&&(e.width=ee),e.height!==w&&(e.height=w);let E={left:`${y}px`,top:`${x}px`,width:`${g}px`,height:`${v}px`};for(let[t,n]of Object.entries(E))e.style[t]!==n&&(e.style[t]=n);for(let e of s)j(e,r);return S}function j(e,t){let n=T(e.el,C);if(e.x=n.left-t.left,e.y=n.top-t.top,n.width===e.w&&n.height===e.h)return;e.w=n.width,e.h=n.height;let r=getComputedStyle(e.el).borderTopLeftRadius,i=Math.min(e.w,e.h)/2;e.r=Math.min(i,(parseFloat(r)||0)*(r.endsWith(`%`)?i/50:1))}function M(e,t){let n=Math.max(0,e.r-Math.min(t,e.w-t));return e.r-Math.sqrt(Math.max(0,e.r*e.r-n*n))}let N=(e,t)=>Math.min(t*.62+e.r*.7,e.w/2);function P(e,t,n,r,i,o,s){let c=a.filter(e=>e.state!==`torn`);c.length>=h&&R(c.find(e=>e.state===`free`)??c[0]);let l=function(e,t,n){let r=N(e,t),i=B(n,r,e.w-r),o=-1/0,s=Math.max(e.w*.4,26);for(let c=0;c<9;c++){let l=B(n+H(D,-1,1)*s*(.5+c/9),r,e.w-r),u=-Math.abs(l-n)*.12;for(let n of a)n.edge===e&&(n.state===`wait`||n.state===`blow`)&&(u=Math.min(u,Math.abs(n.ex-l)-n.r-t));u>o&&([i,o]=[l,u])}return i}(e,t,n);a.push({film:ie({seed:D()*90,flow:D()*40,thick:H(D,400,540),power:o,tint:s}),edge:e,ex:l,ey:M(e,l),r:t,state:`wait`,t:-r,span:i,vx:0,vy:0,rise:H(D,34,58)*(.8+7/(t+12)),drift:[D()*oe,H(D,.5,.9),H(D,9,19)],shake:0,beat:0,power:o})}let F=e=>({x:e.x+e.w/2,y:e.y+e.h/2,hw:e.w/2,hh:e.h/2,r:e.r}),I=e=>.3+e*.011;function L(e){let{film:t,r:n,edge:r}=e,i=B(e.t/I(n)),a=N(r,n);e.ex=B(e.ex,a,r.w-a),e.ey=M(r,e.ex);let o=n*.62,s;if(i<.6){let e=1.785*n*V(-.15,1.05,i/.6);t.hw=t.hh=(o*o+e*e)/(2*e||1),s=e-t.hh,t.stem={far:s,waist:.5,foot:o+1.5,from:F(r)}}else{let e=(i-.6)/.4,a=e*e;t.hw=t.hh=n,s=n*se(.785,1.5,a),t.stem={far:s,waist:Math.max(.25,o*.75*(1-e)**1.6),foot:se(o+1.5,n*.3,a),from:F(r)}}if(t.x=r.x+e.ex,t.y=r.y+e.ey-s,t.alpha=V(0,.14,i),i<1)return;t.stem=void 0,e.state=`free`,e.t=0;let c=Math.min(80,.715*n/(.2*I(n)));e.vx=0,e.vy=-c,t.ovalAt=t.triAt=-Math.PI/2,e.shake=.13,e.beat=0}function R(e,t){if(e.state===`torn`)return;if(e.state===`wait`)return void a.splice(a.indexOf(e),1);let{film:n}=e;n.stem=void 0;let i=t?(t.x-n.x)/n.hw:H(D,-.45,.45),o=t?(t.y-n.y)/n.hh:-.8,s=Math.hypot(i,o);s>.95&&([i,o]=[i/s*.95,o/s*.95]),n.hole=[i,o,Math.sqrt(1-i*i-o*o),.01],c.burst(n,D,p.mist),e.state=`torn`,e.t=0,r?.()}function k(e){O&&(O.left-=e,O.left<=0&&(O.left=H(D,.35,.8)/p.count,O.make()));for(let t=a.length-1;t>=0;t--){let n=a[t],{film:r}=n;if(n.t+=e,r.flow+=e*(n.state===`blow`?2.4:1),n.state===`wait`&&n.t>=0&&(n.state=`blow`,n.t=0),n.state===`blow`)L(n);else if(n.state===`free`){let[t,i,a]=n.drift,o=1-Math.exp(-e*2.2);n.vx+=(Math.sin(n.t*i*2+t)*a+Math.sin(n.t*i*.83+t*2)*a*.6-n.vx)*o,n.vy+=(-n.rise*(1+.22*Math.sin(n.t*i*1.7+t*3))-n.vy)*o,r.x+=n.vx*e,r.y+=n.vy*e,n.beat+=e*oe*B(120/r.hh,5,13),n.shake*=Math.exp(-e*B(170/r.hh,6,14)),r.oval=n.shake*Math.cos(n.beat),r.tri=n.shake*.35*Math.cos(n.beat*1.9),r.drain=.9*V(n.span-.9,n.span,n.t),(n.t>n.span||r.y-r.hh<d.t+6||r.x-r.hw<d.l+3||r.x+r.hw>d.r-3)&&R(n)}else n.state===`torn`&&(r.hole[3]=Math.PI*n.t/U(r.hh),r.hole[3]>=Math.PI&&a.splice(t,1))}W(),c.step(e)}function W(){for(let e=0;e<a.length;e++){let t=a[e];if(t.state===`free`||t.state===`blow`)for(let n=e+1;n<a.length;n++){let e=a[n];if(e.state!==`free`&&e.state!==`blow`)continue;let r=e.film.x-t.film.x,i=e.film.y-t.film.y,o=Math.hypot(r,i)||1,s=t.film.hh+e.film.hh-o;if(s<=0)continue;let c=t.state===`free`?e.state===`free`?e.r**2/(t.r**2+e.r**2):1:0,[l,u]=[r/o,i/o];for(let[n,r]of[[t,-c],[e,1-c]])n.state===`free`&&(n.film.x+=l*s*r*.12,n.film.y+=u*s*r*.12,n.vx+=l*s*r*1.6,n.vy+=u*s*r*1.6,n.shake<.02&&(n.shake=.035,n.beat=Math.PI,n.film.ovalAt=n.film.triAt=Math.atan2(u,l)))}}}function G(t){y=0;let n=e.value;if(!n?.parentElement)return K();if(p.gap&&t-x<p.gap){y=requestAnimationFrame(G);return}let r=B((t-x)/1e3,0,.05);x=t;let i=A(n);if(z>=0){z+=r;let e=Math.min(V(0,.4,z),1-V(2,2.6,z));for(let t of a)t.film.alpha=e;if(z>2.6)return K()}else{for(S+=r;S>=Y;)k(Y),S-=Y;if(!a.length&&!c.busy&&!O)return K()}(function(e,t){f?.lost&&(f.leave(),f=ae());let n=e.getContext(`2d`);if(!n||!f)return;let r=a.filter(e=>e.state!==`wait`).map(({film:e,vx:t,vy:n})=>({...e,x:e.x-d.l+t*S,y:e.y-d.t+n*S,stem:e.stem&&{...e.stem,from:{...e.stem.from,x:e.stem.from.x-d.l,y:e.stem.from.y-d.t}}}));c.show(-d.l,-d.t),f.draw({ctx:n,w:d.r-d.l,h:d.b-d.t,dpr:t,dark:E},r,c)})(n,i),y=requestAnimationFrame(G)}function de(t){let n=e.value?.parentElement;if(!n||z>=0)return;let r=T(n,C),i=ee({x:t.clientX,y:t.clientY},C),o={x:i.x-r.left,y:i.y-r.top},s=a.findLast(e=>e.state===`free`&&Math.hypot(o.x-e.film.x,o.y-e.film.y)<e.film.hh+4);s&&R(s,o)}function K(){cancelAnimationFrame(y),y=0,z=-1,O=void 0,g?.disconnect(),v?.disconnect(),g=v=void 0,typeof window<`u`&&window.removeEventListener(`pointerdown`,de,!0),a.length=s.length=0,c.clear(),u.reset(),m?.(),m=void 0,f?.leave(),f=void 0,i.value=!1;let t=e.value;t&&(t.width=t.height=0,t.style.width=t.style.height=`0px`)}function tt(){O=void 0}return o(K),{trigger:function(r,o={}){let u=e.value,X=u?.parentElement,_=o.target??t();if(!u||!X||!_)return;i.value||(p=et(),c.coarse=p.drop);let b=l(n),w=J[o.preset??`soft`],ie=B(o.intensity??b.intensity??1,0,2),j=B(Math.round(o.count??b.count??Math.ceil(w.count*p.count)),0,h);if(!ie||!j)return;let M=matchMedia(`(prefers-reduced-motion: reduce)`).matches;M&&K(),D=ce(o.seed??b.seed??Math.random()*2**32);let N=s.find(e=>e.el===_);N||s.push(N={el:_,x:0,y:0,w:0,h:0,r:0}),A(u);let F=T(X,C),I=r?B(ee(r,C).x-F.left-N.x,0,N.w):N.w/2,L=o.colors||o.color?o:b,R=re(X,L.colors,L.color),k=Math.max(6,o.size??b.size??w.size)/2,[oe,V]=w.life,U=N,le=e=>Math.min(k*(e===1?1:se(.36,.82,D()**1.4)),Math.max(8,U.w*.4)),ue=0;for(let e=0;e<j;e++)P(U,le(e),I,ue,se(oe,V,(e+D())/j),ie,R.length?R[e%R.length]:void 0),ue+=H(D,.12,.32);let tt=j;O=!M&&(o.hold??b.hold)?{left:ue+.4,make:()=>P(U,le(tt++%5),I,0,H(D,oe,V),ie,R.length?R[tt%R.length]:void 0)}:void 0,M&&function(){z=0;for(let[e,t]of a.entries())t.state=`free`,t.film.hw=t.film.hh=t.r,t.film.x=t.edge.x+B(t.ex,0,t.edge.w),t.film.y=Math.max(d.t+t.r+4,t.edge.y-t.r-14-e*11),t.film.alpha=0;for(let e=0;e<80;e++)W()}(),i.value||(i.value=!0,E=ne(X),f=ae(),M||(m=te()),g=new MutationObserver(()=>E=ne(X)),g.observe(document.documentElement,{attributes:!0,attributeFilter:[`class`,`style`,`data-theme`]}),v=new IntersectionObserver(e=>{e.at(-1)?.isIntersecting||K()}),v.observe(u),window.addEventListener(`pointerdown`,de,!0),x=performance.now(),S=0,y=requestAnimationFrame(G))},release:tt,pop:function(){if(tt(),z>=0)return K();let e=0;for(let t of[...a])t.state===`wait`?R(t):t.state===`blow`?t.span=0:t.state===`free`&&(t.span=t.t+e,e+=H(D,.03,.13))},stop:K,active:i}}var ot=e({__name:`SoapBubbles`,props:{triggerOn:{default:void 0},preset:{default:`soft`},color:{default:void 0},colors:{default:void 0},intensity:{default:1},count:{default:void 0},size:{default:void 0},seed:{default:void 0},spread:{default:280},hold:{type:Boolean,default:!1},target:{default:void 0},disabled:{type:Boolean,default:!1}},emits:[`start`,`end`,`pop`],setup(e,{expose:t,emit:n}){let a=e,o=n,s=m(`root`),c=X(null),{trigger:l,release:p,pop:g,active:_}=at(c,function(){let e=s.value;return e?(a.target?e.querySelector(a.target):null)??(e.firstElementChild instanceof HTMLElement?e.firstElementChild:e):null},O(()=>({color:a.color,colors:a.colors,intensity:a.intensity,count:a.count,size:a.size,seed:a.seed,spread:a.spread,hold:a.hold})),()=>o(`pop`)),v;function y(e){v={x:e.clientX,y:e.clientY,at:performance.now()}}function b(e,t){if(a.disabled)return;let n=v&&performance.now()-v.at<800?v:void 0;l(e??n,{preset:a.preset,...t})}return r(()=>a.triggerOn,()=>b()),r(()=>a.hold,e=>e||p()),r(_,e=>{o(e?`start`:`end`)}),t({trigger:b,release:p,pop:g}),(e,t)=>(i(),f(`span`,{ref_key:`root`,ref:s,class:`relative inline-flex`,onPointerdownCapture:y},[u(e.$slots,`default`),d(`canvas`,{ref_key:`canvas`,ref:c,width:`0`,height:`0`,"aria-hidden":`true`,class:`pointer-events-none absolute z-10 max-w-none`},null,512)],544))}}),Z={class:`grid h-full place-items-end justify-center pb-10`},t=e({__name:`Bubbles`,setup(e,{expose:t}){let n=m(`fx`);return t({play:()=>n.value?.trigger()}),(e,t)=>(i(),f(`div`,Z,[x(ot,{ref_key:`fx`,ref:n,preset:`grand`,spread:210,seed:4},{default:a(()=>[x(q,{icon:`i-lucide-wind`,"aria-label":`Blow bubbles`,size:72,seed:4})]),_:1},512)]))}});export{t as default};