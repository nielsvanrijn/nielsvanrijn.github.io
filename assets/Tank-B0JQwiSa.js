import{$ as y,A as e,F,G,H as i,I as a,K as o,N as s,P as c,Q as l,R as u,S as d,T as f,W,X,a as h,c as g,d as _,i as v,j as t,k,l as D,nt as S,o as ee,r as te,s as C,tt as w,u as T,w as E,x}from"./index-ZbnSUCXA.js";var ne=Math.PI*2,O=(e,t=0,n=1)=>e<t?t:e>n?n:e,b=(e,t,n)=>e+(t-e)*n,A=(e,t,n)=>{let r=O((n-e)/(t-e));return r*r*(3-2*r)};function j(e){let t=Math.imul(Math.floor(e)+977,0x9e3779b1)>>>0;return()=>{t=t+0x9e3779b9|0;let e=Math.imul(t^t>>>16,569420461);return(((e=Math.imul(e^e>>>15,0x735a2d97))^e>>>15)>>>0)/4294967296}}var n=(e,t,n)=>`radial-gradient(circle at 34% 26%, #fff 0 5%, ${e} 20%, ${t} 52%, ${n} 78%, ${t} 100%)`,N=[{name:`mercury`,label:`Mercury`,swatch:n(`#eef0f3`,`#a9adb5`,`#33363c`),ink:`dark`,base:[.82,.84,.88],upper:[.98,1,1.03],lower:[.9,.96,1.1],film:0,gain:1},{name:`gold`,label:`Gold`,swatch:n(`#ffe9a8`,`#dba339`,`#5b3407`),ink:`dark`,base:[1,.68,.23],upper:[1,1,.98],lower:[1.1,.72,.4],film:0,gain:1},{name:`copper`,label:`Copper`,swatch:n(`#ffd2b4`,`#cf7a4d`,`#4a1a0c`),ink:`dark`,base:[.96,.46,.25],upper:[1,1.05,1.08],lower:[1.15,.6,.42],film:0,gain:1},{name:`rose`,label:`Rose`,swatch:n(`#ffe3e3`,`#e39aa2`,`#5e2433`),ink:`dark`,base:[.96,.55,.55],upper:[1,1.04,1.03],lower:[1.12,.62,.78],film:0,gain:1},{name:`petrol`,label:`Petrol`,swatch:`conic-gradient(from 210deg at 45% 45%, #15323b, #1f7f86, #6a4fa0, #b0507a, #a98a3c, #2c7a5c, #15323b)`,ink:`light`,base:[.3,.31,.34],upper:[1,1,1],lower:[.75,.9,1.2],film:1,gain:.62},{name:`lagoon`,label:`Lagoon`,swatch:n(`#c9fff6`,`#25b3c4`,`#0a2f78`),ink:`dark`,base:[.12,.62,.78],upper:[.95,1.18,.98],lower:[.5,.52,1.5],film:0,gain:1},{name:`violet`,label:`Violet`,swatch:n(`#e6d4ff`,`#7c4de0`,`#1d0f5c`),ink:`light`,base:[.36,.16,.86],upper:[1.25,.95,1],lower:[.5,.6,1.2],film:0,gain:.6},{name:`emerald`,label:`Emerald`,swatch:n(`#cdfbd8`,`#16935c`,`#05332f`),ink:`light`,base:[.05,.52,.25],upper:[1.6,1.05,.8],lower:[.5,.75,1.3],film:0,gain:.62},{name:`ember`,label:`Ember`,swatch:n(`#ffd0a0`,`#de4a1c`,`#4d0508`),ink:`light`,base:[.9,.15,.04],upper:[1.1,1.25,.8],lower:[.95,.22,.5],film:0,gain:.6},{name:`ink`,label:`Ink`,swatch:n(`#9aa3b5`,`#23262e`,`#050608`),ink:`light`,base:[.085,.09,.11],upper:[1,1,1],lower:[.7,.85,1.3],film:0,gain:1}],re=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4,ie=e=>e<=.0031308?e*12.92:1.055*e**(1/2.4)-.055,ae=([e,t,n])=>.2126*e+.7152*t+.0722*n;function oe(e,t){let n=document.createElement(`span`);if(n.hidden=!0,n.style.color=t,!n.style.color)return;e.append(n);let r=getComputedStyle(n).color;n.remove();let i=document.createElement(`canvas`);i.width=i.height=1;let a=i.getContext(`2d`,{willReadFrequently:!0});if(!a)return;a.fillStyle=r,a.fillRect(0,0,1,1);let[o,s,c,l]=a.getImageData(0,0,1,1).data;return l?[o/255,s/255,c/255]:void 0}var P=2e6,M=`#version 300 es
void main() {
  gl_Position = vec4(vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4. - 1., 0., 1.);
}`,I=`#version 300 es
precision highp float;
precision highp sampler2D;
uniform sampler2D field, kept;
uniform vec4 view, round_, text[14];
/** Steepness of each swell across and down, and how many half waves they have there */
uniform vec2 swells[5], halves;
uniform vec2 size, grid, body;
/** Turn and height of the lamps */
uniform vec3 base, upper, lower, lamps;
uniform float high, cell, density, film, gain, ink, dark, relief, sway, flash, most;
/** 0 reads the field, 1 stores what a pool at rest needs of it, 2 reads that back */
uniform int mode;
out vec4 color;

// Cubic B-spline in four taps: smooth slopes from a coarse grid
vec2 sheet(vec2 p) {
  vec2 q = p / cell, i = floor(q), f = q - i;
  vec2 g = 1. - f, a = g * g * g / 6., d = f * f * f / 6.;
  vec2 b = (4. - 6. * f * f + 3. * f * f * f) / 6., c = 1. - a - b - d;
  vec2 s0 = a + b, s1 = c + d;
  vec2 t0 = (i - .5 + b / s0) / grid, t1 = (i + 1.5 + d / s1) / grid;
  return s0.y * (s0.x * texture(field, t0).rg + s1.x * texture(field, vec2(t1.x, t0.y)).rg)
    + s1.y * (s0.x * texture(field, vec2(t0.x, t1.y)).rg + s1.x * texture(field, t1).rg);
}

float inset(vec2 p, float least) {
  vec2 c = p - size * .5;
  float r = c.y < 0. ? (c.x < 0. ? round_.x : round_.y) : (c.x < 0. ? round_.w : round_.z);
  r = max(r, least);
  vec2 q = abs(c) - size * .5 + r;
  return r - length(max(q, 0.)) - min(max(q.x, q.y), 0.);
}

float both(float a, float b, float k) {
  float h = max(k - abs(a - b), 0.) / k;
  return min(a, b) - h * h * k * .25;
}

float span(float v, float from, float to, float soft) {
  return smoothstep(from - soft, from + soft, v) * (1. - smoothstep(to - soft, to + soft, v));
}

// The studio: q runs from 0 straight above to 1 at the horizon and 2 straight below; y is up
vec3 studio(vec2 q, vec3 ground) {
  float l = length(q);
  vec2 t = vec2(lamps.x * q.x - lamps.y * q.y, lamps.y * q.x + lamps.x * q.y + lamps.z);
  float side = abs(t.x + .05);
  // A large soft lamp, brightest along its lower side, where it ends in a sharp edge
  float lamp = smoothstep(-.03, .012, t.y) * (.3 + .95 * exp(-pow(max(t.y - .05, 0.) / .2, 2.))) * (1. - .5 * smoothstep(.15, .8, side)) * (1. - smoothstep(.3, .62, t.y));
  float wall = .17 * smoothstep(.02, .5, t.y);
  float strip = span(t.y, .6, .74, .05) * span(t.x, -.95, .7, .16) * 1.5;
  float window_ = span(t.x, .72, .86, .05) * span(t.y, -.45, .5, .14) * .8;
  // Under that edge it is dark, and further down a pale floor
  float floor_ = .03 + .5 * smoothstep(-.1, -.36, t.y) * (1. - smoothstep(-.42, -.7, t.y)) * (1. - .6 * smoothstep(.2, .9, side));
  float low = 1. - smoothstep(-.12, .02, t.y);
  vec3 c = upper * (lamp + strip + window_ + wall * (1. - low)) + lower * (floor_ * low + .04 * lamp);
  return mix(c, ground * (1. - .75 * smoothstep(1.15, 1.8, l)) * (1. + .5 * q.y), smoothstep(.98, 1.2, l));
}

vec3 oil(float path) {
  vec3 c = .5 - .5 * cos(6.28319 * path * vec3(1., 1.17, 1.42));
  return c;
}

float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }

/** Cosine and sine of the sum of two angles */
vec2 add(vec2 a, vec2 b) { return vec2(a.x * b.x - a.y * b.y, a.y * b.x + a.x * b.y); }
vec2 ring(float a) { return vec2(cos(a), sin(a)); }

/** Slope of the slow standing waves, in the order of useLiquidPool */
vec2 swell(vec2 p) {
  vec2 at = 3.14159265 * p / size;
  vec2 x1 = ring(at.x), x = ring(at.x * halves.x), x2 = add(x, x1), x3 = add(x2, x1);
  vec2 y1 = ring(at.y), y = ring(at.y * halves.y), y2 = add(y, y1);
  return vec2(swells[0].x * x.y, swells[1].y * (halves.y > 0. ? y.y : y1.y))
    + swells[2] * vec2(x2.y * y.x, x2.x * y.y)
    + swells[3] * vec2(x.y * y2.x, x.x * y2.y)
    + swells[4] * vec2(x3.y * y1.x, x3.x * y1.y);
}

void main() {
  vec2 p = view.xy + vec2(gl_FragCoord.x, high - gl_FragCoord.y) / density;
  vec2 c = (p - size * .5) / (size * .5);
  c.y = clamp((p.y - body.x) / body.y * 2. - 1., -1.1, 1.);
  // Slope of the surface, and per px at rest: that slope, how far waves reach and how near text is
  vec2 g;
  vec4 held = mode == 2 ? texelFetch(kept, ivec2(gl_FragCoord.xy), 0) : vec4(0., 0., -1., 0.);
  float cover = 1., shade = 0., lift = 0., free = held.z, calm = held.w;
  if (free < -1.5) {
    color = vec4(vec3(0.), held.x);
    return;
  }
  if (free >= 0.) g = held.xy;
  else {
    float wall = inset(p, 0.);
    if (wall < -8.) {
      color = vec4(0., 0., mode == 1 ? -2. : 0., 0.);
      return;
    }
    vec2 s = sheet(p);
    cover = clamp(min(s.x, wall) * density + .5, 0., 1.);

    // How near text is, 1 right under it
    calm = text[0].z > 0. ? .18 : 0.;
    float soft = clamp(size.y * .28, 13., 40.);
    for (int i = 0; i < 14; i++) {
      if (text[i].z <= 0.) break;
      vec2 t = max(abs(p - text[i].xy - text[i].zw * .5) - text[i].zw * .5 - 2., 0.);
      // Overlapping zones flow together, which leaves no seams between lines
      calm += (1. - calm) * (1. - smoothstep(0., 1., length(t * vec2(.45, 1.1)) / soft));
    }

    if (cover < 1.) {
      // Its shadow on the ground, tight where it touches and soft further out
      vec2 q = p - vec2(0., 2.2);
      float off = max(-both(sheet(q).x, inset(q, 0.), 3.), 0.);
      shade = clamp(exp(-off / 2.6) * mix(.26, .6, dark) + exp(-off * off / 49.) * mix(.1, .3, dark), 0., 1.);
      shade *= smoothstep(-most * .96, -most * .55, s.x) * smoothstep(-8., -1., wall) * (wall < 0. ? .6 : 1.) * (1. - .9 * calm);
      if (cover <= 0. || mode == 1) {
        color = mode == 1 ? vec4(shade, 0., cover > 0. ? -1. : -2., 0.) : vec4(vec3(0.), shade);
        return;
      }
    }

    float rim = clamp(size.y * .3, 6., 15.);
    // Rounder further in, so the rim has no mitred corners
    float least = min(rim * 1.25, min(size.x, size.y) * .5), k = rim * .8, e = .7;
    vec2 sx = sheet(p + vec2(e, 0.)), sy = sheet(p + vec2(0., e));
    float d = both(s.x, inset(p, least), k);
    vec2 slope = (vec2(both(sx.x, inset(p + vec2(e, 0.), least), k), both(sy.x, inset(p + vec2(0., e), least), k)) - d) / e;

    // Height falls away steeply at the edge, as surface tension holds it, and very gently further in
    float fall = 1. - clamp(d / rim, 0., 1.);
    g = slope * 1.1 * fall * fall * fall / sqrt(1. - fall * fall + .02);
    g -= relief * .1 * c * c * c * vec2(min(1., 60. / size.x + .4), 1.);
    free = smoothstep(0., rim, d);
    if (mode == 1) {
      color = vec4(g, free, calm);
      return;
    }
    g += vec2(sx.y - s.y, sy.y - s.y) / e * free * relief;
    lift = s.y;
  }
  g -= swell(p) * free * relief;
  vec3 n = normalize(vec3(-g, 1.));

  vec3 r = vec3(2. * n.z * n.xy, 2. * n.z * n.z - 1.);
  float turn = acos(clamp(r.z, -1., 1.)) * .63662;
  vec2 at = r.xy / max(length(r.xy), 1e-4) * turn * vec2(1., -1.);
  // The eye is near, so even a flat mirror shows more than one spot of the room
  at += vec2(c.x * min(.3, size.x / 900.), -c.y * mix(.16, .3, smoothstep(30., 160., size.y)));
  vec3 page = dark > .5 ? vec3(.1) : vec3(.34);
  vec3 lit = studio(at, page) * (1. + flash) * gain;

  vec3 metal = base;
  if (film > 0.) {
    float path = .95 + .55 * at.y + .35 * at.x + .3 * sin(p.x * .013 + sway * .6) * cos(p.y * .017 - sway * .4) + lift * .05;
    vec3 hue = oil(path);
    metal = mix(metal, hue * .75 + .05, film * .85);
  }
  vec3 seen = lit * mix(metal, vec3(1.), pow(1. - n.z, 5.) * .85);
  seen = 1. - exp(-seen * 1.75);

  // Ground under text keeps to the light or the dark half, so the text on it can always be read
  float y = dot(seen, vec3(.2126, .7152, .0722));
  if (ink > .5) {
    float to = y < .66 ? .33 + .33 * y / .66 : y;
    vec3 fill = metal / max(dot(metal, vec3(.2126, .7152, .0722)), .05);
    vec3 up = seen + (to - y) * fill;
    // What a channel cannot hold goes to the others
    vec3 over = max(up - 1., 0.);
    up = min(up, 1.) + dot(over, vec3(.2126, .7152, .0722));
    seen = mix(seen, min(up, 1.), calm);
  }
  else {
    float to = .15 * (1. - exp(-y / .15));
    seen = mix(seen, seen * to / max(y, 1e-4), calm);
  }

  seen = mix(seen * 12.92, 1.055 * pow(max(seen, 0.), vec3(1. / 2.4)) - .055, step(.0031308, seen));
  seen += (hash(gl_FragCoord.xy) - .5) / 255.;
  color = vec4(clamp(seen, 0., 1.) * cover, cover + shade * (1. - cover));
}`,se=class{cv=document.createElement(`canvas`);gl=this.cv.getContext(`webgl2`,{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1});id;at={};frame=null;none=null;users=0;constructor(){let e=this.gl;if(!e)return;let t=e.createProgram();for(let[n,r]of[[e.VERTEX_SHADER,M],[e.FRAGMENT_SHADER,I]]){let i=e.createShader(n);e.shaderSource(i,r),e.compileShader(i),e.attachShader(t,i)}if(e.linkProgram(t),!e.getProgramParameter(t,e.LINK_STATUS))return;let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;r++){let{name:n}=e.getActiveUniform(t,r);this.at[n.replace(`[0]`,``)]=e.getUniformLocation(t,n)}this.id=t,e.useProgram(t),e.pixelStorei(e.UNPACK_ALIGNMENT,1),e.uniform1i(this.at.kept??null,1),(e.getExtension(`EXT_color_buffer_float`)||e.getExtension(`EXT_color_buffer_half_float`))&&(this.frame=e.createFramebuffer()),e.activeTexture(e.TEXTURE1),this.none=this.shape(1,1),e.activeTexture(e.TEXTURE0)}shape(e,t){let n=this.gl,r=n.createTexture();n.bindTexture(n.TEXTURE_2D,r),n.texStorage2D(n.TEXTURE_2D,1,n.RGBA16F,e,t);for(let e of[n.TEXTURE_MIN_FILTER,n.TEXTURE_MAG_FILTER])n.texParameteri(n.TEXTURE_2D,e,n.NEAREST);return r}keep(e,t,n,r){let i=this.gl;if(!this.frame||!t.still||n*r>P)return!1;let a=[n,r,t.x,t.y,t.density,t.relief,t.dark,t.stamp].join();if(e.studio===this&&e.key===a)return!0;if(e.next!==a)return e.next=a,!1;if(i.activeTexture(i.TEXTURE1),e.studio!==this||e.w!==n||e.h!==r){this.forget(e);let t=this.shape(n,r);if(!t)return!1;Object.assign(e,{studio:this,texture:t,w:n,h:r})}i.bindTexture(i.TEXTURE_2D,this.none),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,this.frame),i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,e.texture,0);let o=i.checkFramebufferStatus(i.FRAMEBUFFER)===i.FRAMEBUFFER_COMPLETE;return o&&(i.uniform1i(this.at.mode??null,1),i.drawArrays(i.TRIANGLES,0,3),e.key=a),i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,null,0),i.bindFramebuffer(i.FRAMEBUFFER,null),o||(this.frame=null,this.forget(e)),o}forget(e){e.studio===this&&e.texture&&this.gl?.deleteTexture(e.texture),Object.assign(e,{studio:void 0,texture:void 0,w:0,h:0,key:``})}get lost(){return!!this.gl?.isContextLost()}get ok(){return!!this.id&&!this.lost}sheet(e,t,n){let r=this.gl;if(t&&!n)return t;if(!t){t=r.createTexture(),r.bindTexture(r.TEXTURE_2D,t),r.texStorage2D(r.TEXTURE_2D,1,r.RG16F,e.nx,e.ny);for(let[e,t]of[[r.TEXTURE_MIN_FILTER,r.LINEAR],[r.TEXTURE_MAG_FILTER,r.LINEAR],[r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE],[r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE]])r.texParameteri(r.TEXTURE_2D,e,t)}return r.bindTexture(r.TEXTURE_2D,t),r.texSubImage2D(r.TEXTURE_2D,0,0,0,e.nx,e.ny,r.RG,r.FLOAT,e.field),t}drop(e){e&&this.gl?.deleteTexture(e)}draw(e,t,n){let r=this.gl,{at:i}=this,{width:a,height:o}=e.ctx.canvas;this.cv.width<a&&(this.cv.width=a),this.cv.height<o&&(this.cv.height=o),r.viewport(0,0,a,o),r.enable(r.SCISSOR_TEST),r.scissor(0,0,a,o),r.bindTexture(r.TEXTURE_2D,t);let{pool:s,metal:c}=e,l=(e,t)=>r.uniform1f(i[e]??null,t);r.uniform4f(i.view??null,e.x,e.y,e.w,e.h),r.uniform4f(i.round_??null,...s.basin.r),r.uniform2f(i.size??null,s.basin.w,s.basin.h),r.uniform2f(i.body??null,s.top,Math.max(24,s.basin.h-s.top)),r.uniform2f(i.grid??null,s.nx,s.ny),r.uniform3f(i.base??null,...c.base),r.uniform3f(i.upper??null,...c.upper),r.uniform3f(i.lower??null,...c.lower),r.uniform2fv(i.swells??null,e.swells),r.uniform2f(i.halves??null,...e.halves);let u=-.42+.07*Math.sin(e.sway);r.uniform3f(i.lamps??null,Math.cos(u),Math.sin(u),.035*Math.sin(e.sway*.73+1)),r.uniform4fv(i.text??null,e.text),l(`high`,o),l(`cell`,s.cell),l(`density`,e.density),l(`film`,c.film),l(`gain`,c.gain),l(`ink`,e.ink),l(`dark`,+!!e.dark),l(`relief`,e.relief),l(`sway`,e.sway),l(`flash`,e.flash),l(`most`,s.most);let d=this.keep(n,e,a,o);d&&(r.activeTexture(r.TEXTURE1),r.bindTexture(r.TEXTURE_2D,n.texture),r.activeTexture(r.TEXTURE0)),r.uniform1i(i.mode??null,d?2:0),r.drawArrays(r.TRIANGLES,0,3),e.ctx.setTransform(1,0,0,1,0,0),e.ctx.globalCompositeOperation=`copy`,e.ctx.drawImage(this.cv,0,this.cv.height-o,a,o,0,0,a,o),e.ctx.globalCompositeOperation=`source-over`}leave(){this.users--,this.users||(this.cv.width=this.cv.height=1)}},L;function ce(){return(!L||!L.ok&&!L.users||L.lost)&&(L=new se),L.users++,L}var R=130,le=9e3,ue=4e3,de=1.4;function et({w:e,h:t,r:n},r,i){let a=r-e/2,o=i-t/2,s=n[o<0?a<0?0:1:a<0?3:2],c=Math.abs(a)-e/2+s,l=Math.abs(o)-t/2+s;return s-Math.hypot(Math.max(c,0),Math.max(l,0))-Math.min(Math.max(c,l),0)}var tt=class{basin;cell;nx;ny;field;most;soft;wet;was;lift;speed;far;cells;links;outside;walls;shore;next;springs=[];rnd;goal=`empty`;clock=0;span=1;from=0;hole={x:0,y:0,reach:1};flow={time:.9,puddles:1,waves:1};rise;flux;level=0;owed=0;rate=0;pace=5;mouth=0;have=0;moving=!1;constructor(e,t,n=!1){this.basin=e;let{w:r,h:i}=e;this.rnd=j(t),this.cell=Math.max((i<40?2:2.6)*(n?de:1),Math.sqrt(r*i/(n?ue:le))),this.soft=this.cell*1.3,this.most=this.soft*6;let a=this.nx=Math.ceil(r/this.cell)+1,o=this.ny=Math.ceil(i/this.cell)+1,s=a*o;this.field=new Float32Array(s*2),this.wet=new Float32Array(s),this.was=new Float32Array(s),this.lift=new Float32Array(s),this.speed=new Float32Array(s),this.far=new Float32Array(s),this.shore=new Float32Array((a+2)*(o+2)),this.next=new Int32Array((a+2)*(o+2)*2),this.rise=new Float32Array(a),this.flux=new Float32Array(a+1);let c=new Uint8Array(s),l=[];for(let t=0;t<s;t++)et(e,t%a*this.cell,Math.floor(t/a)*this.cell)<-.35*this.cell||(c[t]=1,l.push(t));this.cells=Int32Array.from(l),this.links=new Int32Array(l.length*4),l.forEach((e,t)=>{let n=e%a;this.links[t*4]=n>0&&c[e-1]?e-1:e,this.links[t*4+1]=n<a-1&&c[e+1]?e+1:e,this.links[t*4+2]=e>=a&&c[e-a]?e-a:e,this.links[t*4+3]=e<s-a&&c[e+a]?e+a:e}),this.walls=Uint8Array.from(l,(e,t)=>[0,1,2,3].filter(n=>this.links[t*4+n]===e).length);let u=[],d=[...l];for(let e=0;e<d.length;e++){let t=d[e],n=t%a;for(let e of[n>0?t-1:-1,n<a-1?t+1:-1,t-a,t+a])e<0||e>=s||c[e]||(c[e]=1,u.push(e,t),d.push(e))}this.outside=Int32Array.from(u),this.write()}reseed(e){this.rnd=j(e)}set(e,t=!1){this.springs.length=0,this.moving=!1,this.lift.fill(0),this.speed.fill(0),this.flux.fill(0),this.goal=t?`level`:e?`full`:`empty`,this.level=e,this.owed=this.rate=0,this.wet.fill(+!!e),t&&(this.rise.fill(this.heightOf(e)),this.surface(0)),this.have=e,this.write()}take(e){this.set(e.goal===`level`?e.level:e.have,e.goal===`level`)}fill(e,t,n){let{w:r,h:i}=this.basin;this.start(`full`,n),this.from=this.have;let a=Math.min(9,3+i*.09);this.springs=[{x:O(e,a,r-a),y:O(t,a,i-a),at:0,size:a}];let o=Math.min(7,Math.round(r*i/1e4*n.puddles+Math.min(1,r/i/4)));for(let e=0;e<o;e++){let t,n=-1;for(let s=0;s<7;s++){let s=Math.min(a*1.8,i/2),c={x:s+this.rnd()*(r-s*2),y:s+this.rnd()*(i-s*2),at:(.1+.3*(e+this.rnd())/o)*this.span,size:a*(.65+.35*this.rnd())},l=Math.min(...this.springs.map(e=>Math.hypot(e.x-c.x,e.y-c.y)));l>n&&([t,n]=[c,l])}t&&n>a*3&&this.springs.push(t)}}drain(e,t,n){let{w:r,h:i}=this.basin;this.start(`empty`,n),this.springs.length=0,this.hole={x:e,y:t,reach:0};let a=Array.from({length:Math.min(4,Math.round(r*i/16e3*n.puddles))},()=>({x:(.1+.8*this.rnd())*r,y:(.15+.7*this.rnd())*i,r:9+this.rnd()*8})),o=this.rnd()*ne;for(let n of this.cells){let r=n%this.nx*this.cell,i=Math.floor(n/this.nx)*this.cell,s=Math.hypot(r-e,i-t),c=Math.atan2(i-t,r-e);s*=1+.07*Math.sin(c*2+o)+.05*Math.sin(c*3-o*2);for(let e of a)s*=1-.34*Math.exp(-((r-e.x)**2+(i-e.y)**2)/(e.r*e.r));this.far[n]=s,this.hole.reach=Math.max(this.hole.reach,s)}}get between(){return this.goal!==`level`&&this.moving&&this.have>.001&&this.have<.999}pourTo(e,t,n){this.goal!==`level`&&(this.level=+(this.have>.5),this.rise.fill(this.heightOf(this.level)),this.flux.fill(0),this.owed=this.rate=0);let r=this.goal===`level`&&this.moving&&this.clock<.12;t===void 0&&this.owed||(this.mouth=t??this.basin.w*(.18+.12*this.rnd())),this.owed+=this.heightOf(e)-this.heightOf(this.level),this.level=e,this.start(`level`,n),this.pace=Math.max(5.5/this.span,r?14:0)}start(e,t){let{w:n,h:r}=this.basin;this.goal=e,this.flow=t,this.clock=0,this.span=t.time*O(Math.sqrt(Math.sqrt(n*r)/200),.5,1.35),this.moving=!0}poke(e,t,n){let r=Math.min(9,this.basin.h*.2),i=!1;for(let a of this.cells){if(this.wet[a]<.5)continue;let o=((a%this.nx*this.cell-e)**2+(Math.floor(a/this.nx)*this.cell-t)**2)/(r*r);o>9||(i=!0,this.speed[a]-=n*95*(1-o*.5)*Math.exp(-o))}i&&(this.moving=!0)}heightOf(e){let{h:t}=this.basin;return e<=0?-this.soft*5:e>=1?t+this.soft*6:e*t}slosh(e){let{rise:t,flux:n,nx:r,cell:i,basin:{w:a}}=this,o=O(a/.75,130,460);this.rate+=e*this.pace*(this.pace*this.owed-2*this.rate);let s=this.rate*e;this.owed-=s;let c=Math.max(18,a*.16),l=0;for(let e=0;e<r;e++)l+=Math.exp(-(((e*i-this.mouth)/c)**2));let u=.3*s*r/l;for(let e=0;e<r;e++)t[e]+=.7*s+u*Math.exp(-(((e*i-this.mouth)/c)**2));let d=Math.exp(-e*2.7);for(let a=1;a<r;a++)n[a]=(n[a]-o*o*e*(t[a]-t[a-1])/i)*d;let f=0;for(let a=0;a<r;a++){let o=-(n[a+1]*+(a<r-1)-n[a])/i;t[a]+=o*e,f=Math.max(f,Math.abs(o))}return Math.abs(this.owed)>.3||Math.abs(this.rate)>1.2||f>1.2}surface(e){let{rise:t,nx:n,cell:r,soft:i,basin:{h:a}}=this,o=e?7*this.flow.waves:0,s=0;for(let e of this.cells){let c=e%n,l=(t[Math.min(n-1,c+1)]-t[Math.max(0,c-1)])/(2*r),u=(Math.floor(e/n)*r-(a-t[c]))/Math.sqrt(1+l*l),d=1/(1+Math.exp(-O(u/i,-30,30)));this.speed[e]-=o*(d-this.wet[e]),this.wet[e]=d,s+=d}this.have=s/this.cells.length}step(e){if(!this.moving)return!1;let{cells:t,links:n,wet:r,was:i,lift:a,speed:o,soft:s,cell:c,flow:l}=this,u=Math.min(270,.62*c*200),d=Math.max(1,Math.ceil(e*200)),f=e/d,W=R*s*s/(c*c),X=Math.ceil(f*(W*4+R)/.8),h=t.length,g=!1;for(let e=0;e<d;e++){if(this.clock+=f,this.goal===`level`)g=this.slosh(f),this.surface(f);else{if(g=this.goal===`full`?this.have<.9995:this.have>8e-4){i.set(r);for(let e=0;e<X;e++)this.creep(f/X,W);let e=9*l.waves,n=0;for(let e=0;e<h;e++)n+=r[t[e]]-i[t[e]];n/=h;for(let a=0;a<h;a++){let s=t[a];o[s]-=e*(r[s]-i[s]-n)*r[s]}}else this.goal===`full`?r.fill(1):(r.fill(0),a.fill(0),o.fill(0));g||(this.have=+(this.goal===`full`))}let e=u*u/(c*c),s=Math.exp(-f*3.1);for(let i=0;i<h;i++){let c=t[i];if(r[c]<.01){o[c]=0;continue}let l=0,u=0;for(let e=i*4;e<i*4+4;e++){let t=n[e],i=r[t];l+=i*(a[t]-a[c]),u+=i*(o[t]-o[c])}o[c]=(o[c]+f*(e*l+26*u-22*a[c]))*s}for(let e=0;e<h;e++){let n=t[e];a[n]=r[n]<.01?0:a[n]+f*o[n]}}let _=0;for(let e=0;e<h;e++)_=Math.max(_,Math.abs(o[t[e]])*.06+Math.abs(a[t[e]]));return this.moving=g||_>.045,this.moving||(a.fill(0),o.fill(0)),this.write(),this.moving}creep(e,t){let{cells:n,links:r,walls:i,wet:a,field:o,far:s,soft:c,cell:l,nx:u,hole:d}=this,f=this.goal===`full`,W=this.clock/this.span,X=f?.55*l/c*O(1.6*(1-W)):.4*l/c,h=0,g=0;f?h=O((this.from+(1.02-this.from)*A(-.12,1,W)-this.have)*14,-.6,.94):g=d.reach*(1-1.12*A(-.15,1,W));let _=0;for(let l=0;l<n.length;l++){let u=n[l],d=a[u],W=l*4,_=a[r[W]]+a[r[W+1]]+a[r[W+2]]+a[r[W+3]]-4*d-i[l]*X*d*(1-d),v=h,y=0;if(!f){let e=g-s[u];v=O(e/(c*3),-.94,.5),e<0&&(y=-Math.min(1,-e/(c*4))*26*d)}o[u*2]=Math.max(0,Math.min(1,d+e*(t*_+R*d*(1-d)*(2*d-1+v)+y)))}if(f)for(let t of this.springs){let n=this.clock-t.at;if(n<0||n>.14)continue;let r=Math.ceil(t.size*2.2/l),i=Math.round(t.x/l),a=Math.round(t.y/l);for(let s=Math.max(0,a-r);s<=Math.min(this.ny-1,a+r);s++)for(let a=Math.max(0,i-r);a<=Math.min(u-1,i+r);a++){let r=s*u+a,i=Math.exp(-((a*l-t.x)**2+(s*l-t.y)**2)/(t.size*t.size));o[r*2]=Math.min(1,o[r*2]+e*90*i*(1-o[r*2])),this.speed[r]+=e*600*i*this.flow.waves*(1-n/.14)}}for(let e=0;e<n.length;e++){let t=n[e];_+=a[t]=o[t*2]}this.have=_/n.length}write(){let{cells:e,outside:t,wet:n,lift:r,field:i,soft:a,most:o}=this;for(let t=0;t<e.length;t++){let s=e[t],c=n[s];i[s*2]=c<1e-4?-o:c>.9999?o:O(a*Math.log(c/(1-c)),-o,o),i[s*2+1]=r[s]}for(let e=0;e<t.length;e+=2)i[t[e]*2]=i[t[e+1]*2],i[t[e]*2+1]=i[t[e+1]*2+1]}get top(){return this.goal===`level`?O(this.basin.h-this.rise.reduce((e,t)=>e+t,0)/this.nx,0,this.basin.h):0}covers(e,t){let n=O(Math.round(t/this.cell),0,this.ny-1)*this.nx+O(Math.round(e/this.cell),0,this.nx-1);return this.field[n*2]>0}outline(e,t){let{nx:n,ny:r,cell:i,field:a,shore:o,next:s}=this,c=n+2,l=r+2;o.fill(-1);for(let e=0;e<r;e++){let t=e*n,i=e?-n:0,s=e<r-1?n:0,l=(e+1)*c+1,u=e=>a[(t+i+e)*2]+4*a[(t+e)*2]+a[(t+s+e)*2],d=u(0),f=d;for(let e=0;e<n;e++){let t=e<n-1?u(e+1):f;o[l+e]=(d+4*f+t)/36||1e-6,d=f,f=t}}s.fill(-1);let u=[];for(let e=0;e<l-1;e++)for(let t=0;t<c-1;t++){let n=e*c+t,r=o[n]>0,i=o[n+1]>0,a=o[n+c+1]>0,l=o[n+c]>0;if(r===i&&i===a&&a===l)continue;let d=n*2,f=n*2+1,W=(n+c)*2,X=(n+1)*2+1;u.push(n*2,n*2+1);let h=[[r,i,d],[i,a,X],[a,l,W],[l,r,f]],g=h.filter(e=>e[0]&&!e[1]),_=h.filter(e=>!e[0]&&e[1]);if(g.length===1)s[g[0][2]]=_[0][2];else{let e=o[n]+o[n+1]+o[n+c]+o[n+c+1]>0;for(let t of g){let n=h.indexOf(t);s[t[2]]=h[(n+(e?1:3))%4][2]}}}let d=``;for(let n of u){if(s[n]<0)continue;let r=n,a=`M`;for(;s[r]>=0;){let n=r>>1,l=r&1,u=o[n],f=u/(u-o[l?n+c:n+1]);d+=`${a}${((n%c-1+(l?0:f))*i+e).toFixed(1)} ${((Math.floor(n/c)-1+(l?f:0))*i+t).toFixed(1)}`,a=`L`;let W=s[r];s[r]=-1,r=W}d+=`Z`}return d}},nt={needs:[`webgl2`],without:`lighter`,slow:`lighter`},rt={calm:{time:.95,puddles:1,waves:1,relief:1,drifts:!0},light:{time:.44,puddles:.4,waves:.6,relief:.85,drifts:!1},grand:{time:1.6,puddles:1.8,waves:1.5,relief:1.2,drifts:!0}},it=9,at=.45,ot={density:2,gap:5,rest:30,small:20},st={density:1.4,gap:12,rest:20,small:15},z,ct=0,lt=e=>{z={x:e.clientX,y:e.clientY,at:performance.now(),el:e.target}},ut=()=>{z=void 0},dt=(e,t)=>[Math.max(1,Math.round(e/150)),Math.round(t/150)];function B({root:e,canvas:t,copy:n,target:r},i={},a){let o=X(!1),u=X(),d=te(),f=new Float32Array(10),W=new Float32Array(56),y,k,S=!0,w,E,x,j,F,P=!1,M=0,I,se=0,L={w:0,h:0,key:``,next:``},R=0,le=``,ue=``,de=``,et=``,B=!1,V=0,H=1,en=!1,tn=0,p=1,nn=0,U=0,K,q,J=1,Y=!0,rn=!1,an=!1,m=ot,on,sn=0,cn=0,ln=()=>rt[l(i).preset??`calm`],un=()=>O(l(i).intensity??1,0,2),Z=()=>{let{level:e,filled:t}=l(i);return e===void 0?+!!t:O(e)},dn=()=>!!F?.matches,Q=()=>Math.max(0,l(i).drift??1),er=()=>({...ln(),waves:ln().waves*un()});function tr(e,t){H=g(e);let n=C(t,H),r=C(e,H);sn=n.left-r.left-e.clientLeft,cn=n.top-r.top-e.clientTop;let a=getComputedStyle(t),o=Math.min(n.width,n.height)/2,s=e=>Math.min(o,(parseFloat(e)||0)*(e.includes(`%`)?n.width/100:1)),c={w:n.width,h:n.height,r:[s(a.borderTopLeftRadius),s(a.borderTopRightRadius),s(a.borderBottomRightRadius),s(a.borderBottomLeftRadius)]},u=w?.basin;if(u&&Math.abs(u.w-c.w)<.5&&Math.abs(u.h-c.h)<.5&&u.r.every((e,t)=>Math.abs(e-c.r[t])<.5)||(w=void 0,c.w<4||c.h<4))return;y?.drop(k),k=void 0;let{seed:d,level:f}=l(i);w=new tt(c,d??Math.random()*2**31,m===st),w.set(Z(),f!==void 0),S=Y=!0}function nr(){if(or())return;let e=D(nt)===`lighter`?st:ot;if(e===m||(m=e,!w))return;let t=w;w=new tt(t.basin,l(i).seed??Math.random()*2**31,m===st),w.take(t),y?.drop(k),k=void 0,S=!0}function rr(){let e=K;if(!q||J>=1)return e;let t=A(0,1,J),n=(e,n)=>e.map((e,r)=>b(e,n[r],t));return{base:n(q.base,e.base),upper:n(q.upper,e.upper),lower:n(q.lower,e.lower),film:b(q.film,e.film,t),gain:b(q.gain,e.gain,t),ink:t<.5?q.ink:e.ink}}function ir(){let t=e.value;if(!t)return;let{liquid:n=`mercury`,color:a,colors:o}=l(i),s=o?.length?o:a?[a]:void 0,c=(s&&function(e,t){let[n,r=n]=t.map(t=>oe(e,t)?.map(re));if(!n||!r)return;let i=n.map((e,t)=>O((e+r[t])/2,.03,1)),a=e=>i.map((t,n)=>O(Math.max(e[n],.02)/t,.15,3)),o=n===r;return{base:i,upper:o?[1.05,1.05,1.05]:a(n),lower:o?i.map(e=>.55+.6*e/Math.max(...i)):a(r),film:0,gain:ae(i)>.24?1:.62,ink:ae(i)>.24?`dark`:`light`}}(t,s))??N.find(e=>e.name===n)??N[0],u=getComputedStyle(r()??t).backgroundColor,d=(/^rgba\(.*, 0(\.\d+)?\)$|\/ 0/.test(u)?void 0:oe(t,u))??oe(t,`var(--ui-bg)`);en=d?ae(d)<.4:matchMedia(`(prefers-color-scheme: dark)`).matches,K&&K.base.join()===c.base.join()&&K.upper.join()===c.upper.join()&&K.lower.join()===c.lower.join()||(q=K&&rr(),K=c,J=q&&!dn()&&P?0:1)}function ar(){let i=t.value,a=n.value,o=e.value;if(nr(),!i||!a||!o||!w||!K)return;if(!w.have&&!w.moving)return function(){let e=t.value;e?.width&&(e.width=e.height=0),y?.forget(L),n.value&&B&&(n.value.style.visibility=`hidden`),B=!1}();Y&&function(){Y=!1,R++,W.fill(0);let e=n.value,t=r();if(!e||!t)return;let i=C(t,H),a=0,o=e=>{a<14&&e.width>1&&e.height>1&&W.set([e.left/H-i.left,e.top/H-i.top,e.width/H,e.height/H],a++*4)},s=document.createTreeWalker(e,NodeFilter.SHOW_TEXT),c=document.createRange();for(;s.nextNode()&&a<14;)if(s.currentNode.nodeValue?.trim()){c.selectNodeContents(s.currentNode);for(let e of c.getClientRects())o(e)}for(let t of e.querySelectorAll(`.iconify, svg`))o(t.getBoundingClientRect())}();let{basin:s}=w,c=rr();c.ink!==ue&&o.style.setProperty(`--lpl-ink`,(ue=c.ink)===`dark`?`#0a0a0a`:`#fff`);let l=`${sn} ${cn}`;if(S||!de||l!==et){let e=w.have>=1?`none`:`path("${w.outline(sn,cn)||`M0 0`}")`;e!==de&&(a.style.clipPath=de=e),et=l}B||(a.style.visibility=`visible`),B=!0,y?.lost&&(y.leave(),y=ce(),k=void 0);let X=y?.ok?i.getContext(`2d`):void 0;if(!y||!X){u.value=function(e,t){let n=(n,r,i=0)=>{let a=e.base.map((e,t)=>O(e*r[t]*n+i,0,1)),o=ae(a),s=t===`dark`?Math.max(o,.26):Math.min(o,.15);return`rgb(${a.map(e=>t===`dark`?e+(s-o):e*s/Math.max(o,1e-4)).map(e=>Math.round(ie(O(e))*255)).join(` `)})`};return`linear-gradient(168deg, ${n(.9,e.upper,.1)}, ${n(.75,e.upper)} 34%, ${n(.3,e.lower)} 52%, ${n(.6,e.upper)} 58%, ${n(.8,e.upper,.06)} 78%, ${n(.35,e.lower)})`}(c,c.ink);for(let[e,t]of[[`x`,sn],[`y`,cn],[`w`,s.w],[`h`,s.h]])a.style.setProperty(`--lpl-${e}`,`${t}px`);a.style.setProperty(`--lpl-r`,s.r.map(e=>`${e}px`).join(` `));return}u.value=void 0;let g=C(r(),H),[_,D,ee,te]=h(new DOMRect(g.left-it,g.top-it,s.w+18,s.h+18),d.of(i),H),T=Math.floor(_)-it,E=Math.floor(D)-it,x=Math.max(1,Math.ceil(ee-_)),b=Math.max(1,Math.ceil(te-D)),A=v(H,m.density),j=Math.round(x*A),F=Math.round(b*A);i.width!==j&&(i.width=j),i.height!==F&&(i.height=F);let N=`${sn+T}px ${cn+E}px ${x}px ${b}px`;if(N!==le){le=N;let[e,t,n,r]=N.split(` `);Object.assign(i.style,{left:e,top:t,width:n,height:r})}(function(e,t,n,r,i){let[a,o]=dt(t,n);[[a,0,.13],[0,Math.max(1,o),.11],[a+1,o,.1],[a,o+1,.08],[a+2,1,.06]].forEach(([a,o,s],c)=>{let l=Math.PI*a/t,u=Math.PI*o/n,d=s/Math.hypot(l,u)*Math.cos(i*ne+c*1.7+r*(.21+c*.05));e.set([l*d,u*d],c*2)})})(f,s.w,s.h,tn,nn),S&&R++,k=y.sheet(w,k,S),S=!1,y.draw({ctx:X,x:T,y:E,w:x,h:b,density:A,pool:w,metal:c,ink:+(c.ink===`dark`),dark:en,relief:ln().relief*un(),sway:tn*.23+nn*6,flash:U,swells:f,halves:dt(s.w,s.h),text:W,still:!w.moving,stamp:R},k,L)}let or=()=>!!w?.moving||J<1||U>0;function sr(e){if(M=0,e-V<m.gap)return cr();let t=O((e-V)/1e3,0,or()?.034:.1);V=e,p+=(Q()-p)*(1-Math.exp(-t*4)),Math.abs(Q()-p)<.01&&(p=Q()),tn+=t*p,J<1&&(J=Math.min(1,J+t/at)),U&&=Math.max(0,U-t*1.6),w?.moving&&(w.step(t),S=!0),an&&!w?.between&&dr(),ar(),ur(),o.value&&!or()&&(o.value=!1),cr()}function cr(){let e=P&&!!w,t=e&&ln().drifts&&un()>0&&(Q()>0||p>0)&&!l(i).disabled&&!dn()&&!!(y?.ok||y?.lost)&&w.have>0,n=Math.max(Q(),p)<=1.5,r=e&&w.basin.h<=100&&n,a=!e||or()||!t?0:r?m.small:n?m.rest:ot.rest;a!==se&&(I?.(),I=a?_((e,t)=>M||sr(t),a):void 0,se=a),e&&or()?(on??=T(),M||=requestAnimationFrame(sr)):on=void on?.()}function $(){let t=e.value,n=r();t&&n&&P&&(nr(),tr(t,n),M||(V=performance.now()),ar(),cr())}function lr(e){let t=C(r(),H),n=ee(e,H),i=n.x-t.left,a=n.y-t.top;return{x:O(i,0,t.width),y:O(a,0,t.height),inside:i>=0&&a>=0&&i<=t.width&&a<=t.height}}function ur(){let e=Z();rn&&w&&l(i).level===void 0&&w.have===e&&(rn=!1,a?.(!!e))}function dr(t){let n=e.value,a=r();if(!n||!a||!F)return;let{level:s,inlet:c}=l(i);if(rn=!0,an=!1,!P)return w?.set(Z(),s!==void 0),S=!0,ur();if(nr(),tr(n,a),!w)return;let{w:u,h:d}=w.basin;if(o.value=!0,dn())return w.set(Z(),s!==void 0),U=.35,S=!0,$(),ur();let f=function(e){if(e)return lr(e);if(z&&performance.now()-z.at<800)return lr(z)}(t);s!==void 0&&w.between?an=!0:s===void 0?Z()?w.fill(f?.inside||t?f.x:u/2,f?.inside||t?f.y:d/2,er()):w.drain(f?.x??u/2,f?.y??d/2,er()):w.pourTo(O(s),c===void 0?f?.inside?f.x:void 0:O(c)*u,er()),$()}function ei(){Y=!0,P&&!M&&$()}function ti(){cancelAnimationFrame(M),M=0,I?.(),I=void 0,se=0,on=void on?.(),y?.forget(L),w?.moving&&w.set(Z(),l(i).level!==void 0),ur(),S=!0,J=1,U=0,p=Q(),o.value=!1,y?.drop(k),k=void 0,t.value&&(t.value.width=t.value.height=0)}return c(()=>{let t=e.value,n=r();t&&n&&(F=matchMedia(`(prefers-reduced-motion: reduce)`),p=Q(),nn=l(i).seed===void 0?Math.random():l(i).seed*.618%1,y=ce(),ct++||(document.addEventListener(`pointerdown`,lt,!0),document.addEventListener(`keydown`,ut,!0)),E=new MutationObserver(()=>{ir(),$()}),E.observe(document.documentElement,{attributes:!0,attributeFilter:[`class`,`style`,`data-theme`]}),x=new ResizeObserver(ei),x.observe(t),x.observe(n),j=new IntersectionObserver(e=>{let t=!!e.at(-1)?.isIntersecting;if(t!==P){if(!(P=t))return ti();d.reset(),Y=!0,ir(),$()}},{rootMargin:`0px`}),j.observe(t),document.fonts?.ready.then(ei))}),G(()=>{let{liquid:e,color:t,colors:n}=l(i);return[e,t,n?.join()]},()=>{ir(),$()}),G(()=>{let{preset:e,intensity:t,drift:n,disabled:r}=l(i);return[e,t,n,r]},$),G(()=>l(i).seed,e=>{nn=(e??0)*.618%1,w&&!w.moving&&(w.reseed(e??0),$())}),s(()=>{P=!1,E?.disconnect(),x?.disconnect(),j?.disconnect(),ti(),w=void 0,y&&!--ct&&(document.removeEventListener(`pointerdown`,lt,!0),document.removeEventListener(`keydown`,ut,!0)),y?.leave(),y=void 0}),{run:dr,poke:function(e,t=1){if(!w||!P||!w.have||l(i).disabled)return;nr();let n=e?lr(e):{x:w.basin.w/2,y:w.basin.h/2};w.covers(n.x,n.y)&&(o.value||=t>=1,dn()?t>=1&&(U=.35):w.poke(n.x,n.y,t*un()*ln().waves),$())},refresh:ei,active:o,fallback:u}}var V=e({__name:`LiquidPool`,props:t({defaultFilled:{type:Boolean,default:!1},level:{default:void 0},inlet:{default:void 0},liquid:{default:`mercury`},color:{default:void 0},colors:{default:void 0},preset:{default:`calm`},intensity:{default:1},drift:{default:1},triggerOn:{default:void 0},target:{default:void 0},seed:{default:void 0},disabled:{type:Boolean,default:!1}},{filled:{type:Boolean,default:void 0},filledModifiers:{}}),emits:t([`start`,`end`,`done`],[`update:filled`]),setup(e,{expose:t,emit:n}){let r=e,o=n,s=i(e,`filled`),c=X(r.defaultFilled),l=x(()=>s.value??c.value),h=W(`root`),g=X(null),_=X(null),v=X({}),{run:k,poke:D,refresh:S,active:ee,fallback:te}=B({root:h,canvas:g,copy:_,target:function(){let e=h.value;return e?(r.target?e.querySelector(r.target):null)??(e.firstElementChild instanceof HTMLElement&&e.firstElementChild!==g.value?e.firstElementChild:e):null}},()=>({filled:l.value,level:r.level,inlet:r.inlet,liquid:r.liquid,color:r.color,colors:r.colors,preset:v.value.preset??r.preset,intensity:v.value.intensity??r.intensity,drift:r.drift,seed:r.seed,disabled:r.disabled}),e=>o(`done`,e)),C;function T(e,t={}){if(r.disabled)return;v.value={preset:t.preset,intensity:t.intensity};let n=t.filled??!l.value;if(r.level!==void 0||n===l.value)return D(e,1.4);C=e,c.value=n,s.value=n}function ne(e){e.button||D({x:e.clientX,y:e.clientY})}function O(e){e.pointerType===`mouse`&&D({x:e.clientX,y:e.clientY},.3)}return G([l,()=>r.level],()=>{k(C),C=void 0},{flush:`post`}),F(S),G(()=>r.triggerOn,()=>T()),G(ee,e=>{if(e)return o(`start`);v.value={},o(`end`)}),t({trigger:T}),(e,t)=>(a(),f(`span`,{ref_key:`root`,ref:h,class:`relative isolate inline-flex`,onPointerdown:ne,onPointerenter:O},[u(e.$slots,`default`,{liquid:!1}),d(`canvas`,{ref_key:`canvas`,ref:g,width:`0`,height:`0`,"aria-hidden":`true`,class:`pointer-events-none absolute z-10 max-w-none`},null,512),d(`span`,{ref_key:`copy`,ref:_,"aria-hidden":`true`,inert:``,class:`lpl-copy pointer-events-none invisible absolute inset-0 z-10 flex select-none`},[y(te)?(a(),f(`span`,{key:0,class:`lpl-plain`,style:w({background:y(te)})},null,4)):E(``,!0),u(e.$slots,`default`,{liquid:!0})],512)],544))}}),H={class:`grid h-full place-items-center`},en={class:`tile flex h-48 w-60 flex-col justify-between p-5`},tn={class:`text-4xl font-semibold tracking-tight text-highlighted tabular-nums`},r=e({__name:`Tank`,setup(e,{expose:t}){let n=[42,74,58,91,26],r=X(0);return t({play:()=>r.value++}),(e,t)=>(a(),f(`div`,H,[k(V,{level:n[r.value%n.length]/100,liquid:`petrol`,seed:3},{default:o(()=>[d(`div`,en,[t[0]||=d(`p`,{class:`text-sm font-medium text-toned`},` Battery `,-1),d(`p`,tn,S(n[r.value%n.length])+`% `,1)])]),_:1},8,[`level`])]))}});export{r as default};