import{F as e,I as t,M as n,P as r}from"./styles-BPR4ONC3.js";var i=`
mat2 rot(float a) { float c = cos(a), s = sin(a); return mat2(c, s, -s, c); }
float sq(float x) { return x * x; }
float hash1(float n) { return fract(sin(n * 12.9898) * 43758.5453); }
float hash3(vec3 p) { p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
float noise3(vec3 p) {
  vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  vec2 e = vec2(1, 0);
  return mix(mix(mix(hash3(i), hash3(i + e.xyy), f.x), mix(hash3(i + e.yxy), hash3(i + e.xxy), f.x), f.y),
             mix(mix(hash3(i + e.yyx), hash3(i + e.xyx), f.x), mix(hash3(i + e.yxx), hash3(i + e.xxx), f.x), f.y), f.z);
}
float fbm3(vec3 p) { return .55 * noise3(p) + .28 * noise3(p * 2.03 + 7.) + .17 * noise3(p * 4.1 + 3.); }
float smin(float a, float b, float k) { float h = max(k - abs(a - b), 0.) / k; return min(a, b) - h * h * k * .25; }
float smax(float a, float b, float k) { return -smin(-a, -b, k); }
float ball(vec3 p, float r) { return length(p) - r; }
float egg(vec3 p, vec3 r) { float a = length(p / r), b = length(p / (r * r)); return a * (a - 1.) / max(b, 1e-4); }
float rod(vec3 p, vec3 a, vec3 b, float r) { vec3 k = p - a, d = b - a; return length(k - d * clamp(dot(k, d) / dot(d, d), 0., 1.)) - r; }
/** A rod that changes from radius r to s */
float horn(vec3 p, vec3 a, vec3 b, float r, float s) { vec3 k = p - a, d = b - a; float h = clamp(dot(k, d) / dot(d, d), 0., 1.); return (length(k - d * h) - mix(r, s, h)) * .92; }
float disc(vec3 p, float r, float h, float e) { vec2 d = vec2(length(p.xy) - r, abs(p.z) - h) + e; return min(max(d.x, d.y), 0.) + length(max(d, 0.)) - e; }
float ring(vec3 p, float r, float s) { return length(vec2(length(p.xy) - r, p.z)) - s; }
float box(vec3 p, vec3 r, float e) { vec3 d = abs(p) - r + e; return min(max(d.x, max(d.y, d.z)), 0.) + length(max(d, 0.)) - e; }
/** Repeats around the z axis; the copy in front lies on +x */
vec3 around(vec3 p, float n) { float s = 6.28318 / n, a = atan(p.y, p.x); a = mod(a + s * .5, s) - s * .5; return vec3(length(p.xy) * vec2(cos(a), sin(a)), p.z); }
float sector(vec3 p, float n) { return mod(floor(atan(p.y, p.x) / (6.28318 / n) + .5), n); }
`,a=`
in vec2 uv; out vec4 o;
uniform vec4 uBox; uniform vec4 uPose; uniform float uGlow;
struct Mat { vec3 base; float rough, metal, thin, glass; vec3 glow; };
bool clear = false;
const float PI = 3.14159265;
const vec3 SUN = normalize(vec3(-.56, -.30, .92));
const vec3 VIEW = normalize(vec3(0., ${n}, 1.));
${i}
`,o=`
vec3 normalAt(vec3 p) {
  vec2 e = vec2(1, -1) * .0022;
  return normalize(e.xyy * map(p + e.xyy).x + e.yyx * map(p + e.yyx).x + e.yxy * map(p + e.yxy).x + e.xxx * map(p + e.xxx).x);
}
float shadow(vec3 p, vec3 d, float far) {
  float s = 1., t = .012;
  for (int i = 0; i < 18; i++) {
    float h = map(p + d * t).x;
    s = min(s, .5 + .5 * h / (.13 * t));
    if (s < 0.) break;
    t += clamp(h, .012, .12);
    if (t > far) break;
  }
  s = clamp(s, 0., 1.);
  return s * s * (3. - 2. * s);
}
float open(vec3 p, vec3 n) {
  float a = 0., w = 1.;
  for (int i = 1; i <= 4; i++) { float d = .035 * float(i * i) * .7; a += (d - map(p + n * d).x) * w; w *= .55; }
  return clamp(1. - 2.4 * a, 0., 1.);
}
/** Distance along the ray, or -1. near is how close it came, for a smooth outline. */
float trace(vec3 from, vec3 ray, float far, out float near, out float at) {
  float t = 0.; near = 9.; at = 0.;
  for (int i = 0; i < 72; i++) {
    float d = map(from + ray * t).x;
    if (d < near) { near = d; at = t; }
    if (d < .0016) return t;
    t += d * .86;
    if (t > far) break;
  }
  return -1.;
}
vec3 shade(vec3 p, vec3 ray, out vec3 glow, out Mat m, out vec3 n) {
  n = normalAt(p);
  m = material(p, n, map(p).y);
  glow = m.glow;
  if (uGlow > .5) return vec3(0);
  float ao = open(p, n), sun = max(0., dot(n, SUN));
  if (sun > 0.) sun *= shadow(p + n * .006, SUN, .9);
  float face = max(0., dot(n, -ray));
  float fres = pow(1. - face, 5.);
  vec3 ref = reflect(ray, n);
  // Light that gets into thin or milky matter and comes out softened
  float soft = m.thin * (.35 + .65 * clamp(dot(n, SUN) * .5 + .5, 0., 1.));
  vec3 diff = m.base * (1. - m.metal) * (KEY * mix(sun, max(sun, soft), m.thin) + FILL * (.55 + .45 * n.z) * ao + BOUNCE * max(0., -n.z * .6 + .4) * ao);
  vec3 f0 = mix(vec3(.045), m.base, m.metal);
  vec3 spec = studio(ref, m.rough) * (f0 + (1. - f0) * fres * (1. - m.rough)) * mix(1., ao, .75);
  float shine = exp2(10. * (1. - m.rough) + 1.);
  spec += KEY * sun * f0 * pow(max(0., dot(normalize(SUN - ray), n)), shine) * (shine + 2.) * .06;
  return diff + spec;
}
vec3 film(vec3 x) { x *= .9; return clamp(x * (2.2 * x + .1) / (x * (2.1 * x + .75) + .12), 0., 1.); }

void main() {
  pose();
  vec2 s = vec2(uv.x, 1. - uv.y) * uBox.z - uBox.xy;
  float px = uBox.w;
  vec3 ray = -VIEW;
  vec3 from = vec3(s.x, s.y + TOP * ${n}, TOP);
  float far = TOP / VIEW.z;
  float near, at;
  float t = trace(from, ray, far, near, at);
  float cover = t >= 0. ? 1. : clamp(.5 - near / px, 0., 1.);
  vec3 col = vec3(0), glow = vec3(0);
  if (cover > 0.) {
    if (t < 0.) t = at;
    vec3 p = from + ray * t, n;
    Mat m;
    col = shade(p, ray, glow, m, n);
    if (m.glass > 0.) {
      // Look on through the glass, bent a little towards the middle
      clear = true;
      vec3 inside = normalize(ray - n * .22 * (1. - max(0., dot(n, -ray))));
      float n1, a1;
      float t1 = trace(p, inside, 1.6, n1, a1);
      vec3 behind = BEHIND, g1 = vec3(0);
      if (t1 >= 0. && (p + inside * t1).z > 0.) {
        Mat m1; vec3 nn;
        behind = shade(p + inside * t1, inside, g1, m1, nn);
      }
      vec3 tint = mix(vec3(1), m.base, .75);
      float edge = pow(1. - max(0., dot(n, -ray)), 2.5);
      col = mix(col, col * (.25 + edge) + behind * tint, m.glass);
      glow = glow * (.4 + .9 * edge) + g1 * tint * m.glass;
      clear = false;
    }
  }
  if (uGlow > .5) { o = vec4(sqrt(clamp(glow, 0., 1.)) * cover, 1.); return; }

  // Shadow and closeness on the ground below
  float dark = 0.;
  if (cover < 1.) {
    vec3 g = vec3(s, 0.);
    if (length(max(abs(s) - uBox.z * .5, 0.)) < 1.) {
      float ao = 0.;
      for (int i = 1; i <= 3; i++) { float d = .06 * float(i); ao += max(0., d - map(g + vec3(0, 0, d)).x) / d * .33; }
      dark = 1. - shadow(g + vec3(0, 0, .004), SUN, 1.5) * (1. - .6 * ao);
      vec2 rim = min(s + uBox.xy, uBox.z - uBox.xy - s);
      dark *= .62 * smoothstep(0., .22, min(rim.x, rim.y));
    }
  }
  float a = cover + (1. - cover) * dark;
  o = vec4(pow(film(col), vec3(1. / 2.2)) * cover, a);
}`,s;function c(){if(!s){let e=document.createElement(`canvas`);e.width=e.height=512;let t=e.getContext(`webgl2`,{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1});if(!t)throw Error(`No second WebGL context for the sculpted styles.`);s={gl:t,canvas:e}}return s}var l=class{recipe;program;constructor(e){this.recipe=e}draw(t,n,i,s){let{gl:l,canvas:u}=c();this.program??=e(l,r,a+this.recipe+o);let d=t.getTransform(),f=n.size*Math.hypot(d.a,d.b),p=Math.min(768,Math.ceil(f*(s===`glow`?1:f<170?1.8:1.4)));u.width<p&&(u.width=u.height=Math.max(p,768)),l.clearColor(0,0,0,0),l.clear(l.COLOR_BUFFER_BIT),l.viewport(0,0,p,p),l.disable(l.BLEND),this.program.use(),this.program.f(`uBox`,n.left,n.up,n.size,n.size/p),this.program.f(`uPose`,i[0]??0,i[1]??0,i[2]??0,i[3]??0),this.program.f(`uGlow`,+(s===`glow`)),l.drawArrays(l.TRIANGLES,0,3),t.imageSmoothingEnabled=!0,t.imageSmoothingQuality=`high`,t.drawImage(u,0,u.height-p,p,p,-n.left,-n.up,n.size,n.size)}},u=768,d=16,f=`
in vec2 uv; out vec4 o;
uniform vec4 uArea; uniform vec4 uPart;
uniform sampler2D uShape, uArt;
const float PI = 3.14159265;
const vec3 SUN = normalize(vec3(-.56, -.30, .72));
const vec3 VIEW = normalize(vec3(0., ${n}, 1.));
${i}
float hash(vec2 p) { return hash3(vec3(p, 7.3)); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
float fbm(vec2 p) { float v = 0., a = .5; for (int i = 0; i < 5; i++) { v += a * noise(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p; a *= .5; } return v; }
/** Nearest and second nearest point of a scattered set: distances in xy, a number for the nearest in z */
vec3 cells(vec2 p) {
  vec2 i = floor(p), f = fract(p); vec3 r = vec3(9., 9., 0.);
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 c = vec2(x, y); vec2 k = c + .1 + .8 * vec2(hash(i + c), hash(i + c + 41.)) - f;
    float d = dot(k, k);
    if (d < r.x) r = vec3(d, r.x, hash(i + c + 83.)); else if (d < r.y) r.y = d;
  }
  return vec3(sqrt(r.xy), r.z);
}
/** Depth inside water, rock, metal and path, in tiles */
vec4 shapes(vec2 p) { return texture(uShape, (p - uArea.xy) / uArea.zw); }
/** What was drawn by hand beforehand */
vec4 art(vec2 p) { return texture(uArt, (p - uArea.xy) / uArea.zw); }
`,p=`
void main() {
  vec2 p = uArea.xy + uv * uArea.zw;
  o = vec4(land(p), 0., 0., 1.);
}`,m=`
uniform sampler2D uHeight; uniform int uMode; uniform float uTexel;
struct Mat { vec3 base; float rough, metal; vec3 glow; };
float at(vec2 p) { return texture(uHeight, (p - uArea.xy) / uArea.zw).r; }
SURFACE
vec3 film(vec3 x) { x *= .9; return clamp(x * (2.2 * x + .1) / (x * (2.1 * x + .75) + .12), 0., 1.); }
void main() {
  vec2 s = uPart.xy + vec2(uv.x, 1. - uv.y) * uPart.zw;
  // Higher ground hides what lies behind it
  float z = TOP, dz = TOP / 40.;
  for (int i = 0; i < 64; i++) { if (at(s + vec2(0., ${n} * z)) >= z) break; z -= dz; }
  float a = z, b = z + dz;
  for (int i = 0; i < 6; i++) { float m = (a + b) * .5; if (at(s + vec2(0., ${n} * m)) >= m) a = m; else b = m; }
  z = a;
  vec2 p = s + vec2(0., ${n} * z);
  float h = at(p);
  float e = max(uTexel * 1.1, .008);
  vec3 n = normalize(vec3(at(p - vec2(e, 0)) - at(p + vec2(e, 0)), at(p - vec2(0, e)) - at(p + vec2(0, e)), 2. * e));
  if (uMode == 2) { o = vec4(vec3(clamp(.5 + h * 2.5, 0., 1.)), 1.); return; }
  Mat m = surface(p, n, h, shapes(p));
  if (uMode == 1) { o = vec4(sqrt(clamp(m.glow, 0., 1.)), 1.); return; }

  float sun = max(0., dot(n, SUN)), lit = 1.;
  for (int i = 1; i <= 22; i++) {
    float t = .7 * sq(float(i) / 22.) + .004;
    vec3 k = vec3(p, h + .003) + SUN * t;
    lit = min(lit, .5 + (k.z - at(k.xy)) / (.16 * t + .004));
  }
  sun *= smoothstep(0., 1., lit);
  float ao = 0.;
  for (int i = 0; i < 16; i++) {
    float t = float(i), r = .02 + .30 * sq((t + .5) / 16.);
    vec2 d = r * vec2(cos(t * 2.4), sin(t * 2.4));
    ao += clamp((at(p + d) - h) / r * .8, 0., 1.);
  }
  ao = pow(clamp(1. - ao / 16. * 1.35, 0., 1.), 1.5);
  vec3 ray = -VIEW;
  float fres = pow(1. - max(0., dot(n, VIEW)), 5.);
  vec3 f0 = mix(vec3(.045 * (1. - .7 * m.rough)), m.base, m.metal);
  vec3 col = m.base * (1. - m.metal) * (KEY * sun + FILL * (.4 + .6 * n.z) * ao);
  col += studio(reflect(ray, n), m.rough) * (f0 + (1. - f0) * fres * (1. - m.rough)) * ao;
  float shine = exp2(10. * (1. - m.rough) + 1.);
  col += KEY * sun * f0 * pow(max(0., dot(normalize(SUN + VIEW), n)), shine) * (shine + 2.) * .06;
  o = vec4(pow(film(col), vec3(1. / 2.2)), 1.);
}`,h=class{common;land;surface;programs;constructor(e,t,n){this.common=e,this.land=t,this.surface=n}paint(t,n){let{gl:i,canvas:a}=c(),{area:o,scale:s,shapes:l}=t;this.programs??=[e(i,r,f+this.common+this.land+p),e(i,r,f+this.common+m.replace(`SURFACE`,this.surface))];let[h,_]=this.programs,v=o.w*d,y=o.h*d,b=new Float32Array(v*y*4),x=[l.water,l.rock,l.metal,l.path];for(let e=0,t=0;e<y;e++)for(let n=0;n<v;n++)for(let r of x)b[t++]=r.depth(o.x+(n+.5)/d,o.y+(e+.5)/d);let S=g(i);i.texImage2D(i.TEXTURE_2D,0,i.RGBA16F,v,y,0,i.RGBA,i.FLOAT,b);let C=g(i);i.texImage2D(i.TEXTURE_2D,0,i.RGBA8,i.RGBA,i.UNSIGNED_BYTE,n),i.getExtension(`EXT_color_buffer_float`)||i.getExtension(`EXT_color_buffer_half_float`);let w=Math.round(o.w*s),T=Math.round(o.h*s),E=g(i);i.texImage2D(i.TEXTURE_2D,0,i.RGBA16F,w,T,0,i.RGBA,i.HALF_FLOAT,null);let D=i.createFramebuffer();i.bindFramebuffer(i.FRAMEBUFFER,D),i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,E,0),i.disable(i.BLEND),i.viewport(0,0,w,T),h.use(),h.f(`uArea`,o.x,o.y,o.w,o.h),h.tex(`uShape`,S),h.tex(`uArt`,C),i.drawArrays(i.TRIANGLES,0,3),i.bindFramebuffer(i.FRAMEBUFFER,null),i.deleteFramebuffer(D),a.width<u&&(a.width=a.height=u);for(let[e,n]of[t.color,t.glow,t.height].entries()){n.save(),n.setTransform(1,0,0,1,0,0);for(let t=0;t<T;t+=u)for(let r=0;r<w;r+=u){let c=Math.min(u,w-r),l=Math.min(u,T-t);i.viewport(0,0,c,l),_.use(),_.f(`uArea`,o.x,o.y,o.w,o.h),_.f(`uPart`,o.x+r/s,o.y+t/s,c/s,l/s),_.f(`uTexel`,1/s),_.i(`uMode`,e),_.tex(`uShape`,S),_.tex(`uArt`,C),_.tex(`uHeight`,E),i.drawArrays(i.TRIANGLES,0,3),n.drawImage(a,0,a.height-l,c,l,r,t,c,l)}n.restore()}for(let e of[S,C,E])i.deleteTexture(e);n.width=n.height=0}};function g(e){let n=e.createTexture();return e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,n),t(e,!0),n}function _({area:e,scale:t},n=1){let r=document.createElement(`canvas`),i=Math.min(t*n,4096/e.w);r.width=Math.round(e.w*i),r.height=Math.round(e.h*i);let a=r.getContext(`2d`);return a.fillRect(0,0,r.width,r.height),a.setTransform(i,0,0,i,-e.x*i,-e.y*i),a}export{_ as n,l as r,h as t};