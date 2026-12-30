import{n as e,r as t,t as n}from"./land-Cc43olbR.js";import{k as r}from"./styles-BPR4ONC3.js";var i=new n(`
const float TOP = .8;
const vec3 KEY = vec3(1.75, 1.62, 1.42), FILL = vec3(.30, .34, .42);
const vec3 GOLD = vec3(.86, .53, .20);
vec3 studio(vec3 r, float rough) {
  float k = mix(.05, .55, rough);
  float win = smoothstep(.93 - k, .93 + k, dot(r, normalize(vec3(-.66, -.25, .70))));
  return mix(vec3(.20, .13, .09), vec3(.17, .20, .25), smoothstep(-.35, .8, r.z)) + vec3(2.4, 2.25, 2.) * win;
}
/** Overlapping fans: distance to the middle of the fan on top, 0-1 */
float fans(vec2 p) {
  float j0 = floor(p.y * 2.) + 2.;
  for (float k = 0.; k < 5.; k++) {
    float j = j0 - k, off = mod(j, 2.);
    float d = length(p - vec2(2. * floor((p.x - off) * .5 + .5) + off, j * .5));
    if (d < 1.) return d;
  }
  return 1.;
}
float carving(vec2 p) { float r = fans(p * 3.4); return smoothstep(.06, .20, abs(fract(r * 2.5 + .12) - .5)) * smoothstep(1., .93, r); }
float stone(vec2 p, float d) { return .9 * fbm(p * 1.7 + 4.) + .6 * abs(noise(p * 3.1) - .5) + d * 1.4; }
`,`
float land(vec2 p) {
  vec4 s = shapes(p);
  vec4 a = art(p);
  float h = .012 * a.r + .008 * a.g + .012 * (fbm(p * .55) - .5);
  // Path let into the table between two brass strips
  float d = s.a;
  h = mix(h, -.035 + .013 * carving(p), smoothstep(-.005, .02, d));
  if (s.r < -.2) h = max(h, .024 - 90. * sq(max(0., abs(d + .035) - .018)));
  // Pond: a glass basin with a rim of shell and brass
  float w = s.r;
  vec3 c = cells(p * 6.5);
  h = mix(h, .016 - .020 * smoothstep(.10, .03, c.y - c.x), smoothstep(-.19, -.18, w));
  h = max(h, .034 - 90. * sq(max(0., abs(w + .20) - .010)));
  h = mix(h, -.10 - .24 * smoothstep(0., .8, w) + .03 * fbm(p * 2.), smoothstep(-.03, .03, w));
  h = max(h, .040 - 60. * sq(max(0., abs(w + .025) - .014)));
  // Brass plates
  float m = s.b;
  vec2 g = abs(fract(p * 1.) - .5);
  float seam = smoothstep(.485, .470, max(g.x, g.y));
  float bolt = length(g - .41);
  float plate = .045 * seam - .004 + .014 * smoothstep(.040, .030, bolt);
  plate -= .006 * smoothstep(.02, .0, abs(length(fract(p) - .5) - .27) - .01) * seam;
  h = mix(h, plate, smoothstep(-.01, .03, m));
  // Polished stones
  float r = s.g + .05 * (noise(p * 4.) - .5);
  float lump = noise(p * 2.3 + 9.) * .6 + noise(p * 5.) * .3;
  float peak = smoothstep(-.01, .42, r);
  h = max(h, (.12 + .62 * lump) * pow(peak, .5) + peak * .10 - (1. - smoothstep(-.03, .0, r)) * .5);
  return h;
}`,`
Mat surface(vec2 p, vec3 n, float h, vec4 s) {
  vec4 a = art(p);
  float big = fbm(p * .35 + 3.), mid = fbm(p * 1.3);
  // Lacquer: many thin coats, so the colour drifts from ink to moss, with gold dust in the last one
  Mat m = Mat(mix(vec3(.0055, .014, .023), vec3(.0075, .031, .031), smoothstep(.3, .65, big)) * (.6 + .8 * mid), .30 + .12 * noise(p * 1.1), 0., vec3(0));
  float dust = step(.9935 - .012 * smoothstep(.45, .72, fbm(p * .8 + 20.)), hash(floor(p * 74.)));
  float gold = max(a.r, dust * .75);
  // Rings in the table around the pond, like ripples that have stopped
  float ripple = smoothstep(.016, .007, abs(abs(s.r + .52) - .13)) + smoothstep(.013, .005, abs(s.r + .52));
  ripple *= smoothstep(.40, .55, noise(p * 1.4 + 2.)) * step(s.r, -.24) * smoothstep(-.75, -.6, s.r);
  gold = max(gold, ripple * .8);
  m.base = mix(m.base, GOLD * mix(.34, .85, noise(p * 1.7 + 11.)) * (.8 + .3 * noise(p * 22.)), gold); m.metal = gold; m.rough = mix(m.rough, .34, gold);
  // Mother-of-pearl changes colour across its face
  vec3 pearl = .5 + .5 * cos(6.283 * (vec3(0., .33, .62) + noise(p * 5.) * 1.1 + n.x));
  pearl = mix(vec3(.55, .60, .60), pearl, .30);
  m.base = mix(m.base, pearl * .42, a.g); m.rough = mix(m.rough, .16, a.g); m.metal *= 1. - a.g;

  float d = s.a;
  float cut = carving(p);
  vec3 red = mix(vec3(.052, .007, .007), vec3(.115, .013, .010), cut) * (.7 + .6 * mid);
  // Worn along the middle, where everything walks
  red = mix(red, red * 1.5 + vec3(.012, .004, .002), smoothstep(.12, .42, d + .12 * (mid - .5)));
  float on = smoothstep(-.005, .02, d);
  m.base = mix(m.base, red, on); m.metal *= 1. - on; m.rough = mix(m.rough, .5, on);
  float strip = smoothstep(.030, .022, abs(d + .035)) * step(s.r, -.18);

  float w = s.r;
  vec3 c = cells(p * 6.5);
  float shell = smoothstep(-.19, -.18, w) * smoothstep(.02, .0, w);
  float gap = smoothstep(.10, .04, c.y - c.x);
  vec3 tile = mix(pearl, vec3(.16, .34, .36), step(.45, c.z) * .8) * (.16 + .30 * c.z);
  m.base = mix(m.base, mix(tile, vec3(.02), gap), shell); m.metal *= 1. - shell; m.rough = mix(m.rough, .15, shell);
  float bed = smoothstep(-.01, .02, w);
  vec3 lapis = mix(vec3(.004, .014, .055), vec3(.012, .055, .13), fbm(p * 2.4)) + vec3(.20, .14, .05) * step(.985, hash(floor(p * 50.)));
  m.base = mix(m.base, lapis, bed); m.metal *= 1. - bed; m.rough = mix(m.rough, .6, bed);
  strip = max(strip, max(smoothstep(.022, .014, abs(w + .20)), smoothstep(.026, .016, abs(w + .025))));

  float q = smoothstep(-.005, .015, s.b);
  vec2 g = fract(p) - .5;
  float r = length(g), an = atan(g.y, g.x);
  float lathe = .5 + .5 * sin((r * 9. + .35 * sin(an * 12.)) * 18.);
  float grime = smoothstep(.35, .75, fbm(p * 3. + 8.));
  vec3 plate = GOLD * vec3(.95, .86, .84) * (.62 + .22 * lathe * smoothstep(.27, .25, r)) * (1. - .45 * grime);
  plate = mix(plate, vec3(.05, .13, .11), .5 * grime * smoothstep(.36, .5, max(abs(g.x), abs(g.y))));
  m.base = mix(m.base, plate, q); m.metal = mix(m.metal, .92, q); m.rough = mix(m.rough, .34 + .2 * grime, q);
  strip *= 1. - q;
  m.base = mix(m.base, GOLD * (1. + .3 * noise(p * 30.)), strip); m.metal = mix(m.metal, 1., strip); m.rough = mix(m.rough, .3, strip);

  // Malachite: bands around many centres, and gold where it was broken
  if (h > .05 && s.g > -.12) {
    float v = stone(p, h * 1.6);
    float band = .5 + .5 * sin(v * 30.);
    vec3 green = mix(vec3(.004, .042, .032), vec3(.045, .24, .16), smoothstep(.15, .95, band) * (.5 + .5 * noise(p * 3.)));
    vec3 k = cells(p * 2.1 + 5.);
    float vein = smoothstep(.055, .03, k.y - k.x) * smoothstep(.4, .5, noise(p * 1.6 + 30.));
    m = Mat(mix(green, GOLD, vein), mix(.13, .28, vein), vein, vec3(0));
  }
  return m;
}`);function a(e,{area:t,shapes:n,random:r}){let{water:i,rock:a,metal:o,path:s}=n,c=[],l=(e,n,r)=>s.depth(e,n)<-r&&a.depth(e,n)<-r&&o.depth(e,n)<-r&&i.depth(e,n)<-r-.22&&e>t.x-.2&&e<t.x+t.w+.2,u=(e,t)=>e+(t-e)*r();e.lineCap=e.lineJoin=`round`;let d=(t,n,r,i)=>{e.save(),e.translate(t,n),e.rotate(r),e.beginPath(),e.moveTo(0,0),e.bezierCurveTo(i*.25,-i*.38,i*.75,-i*.3,i,0),e.bezierCurveTo(i*.75,i*.22,i*.25,i*.3,0,0),e.fillStyle=`rgb(${u(110,215)} 0 0)`,e.fill(),e.beginPath(),e.moveTo(i*.1,0),e.lineTo(i*.85,-i*.02),e.strokeStyle=`#300`,e.lineWidth=.008,e.stroke(),e.restore()},f=(t,n,i)=>{let a=r()*6;for(let r=0;r<5;r++){let o=a+r/5*Math.PI*2;e.beginPath(),e.ellipse(t+Math.cos(o)*i*.52,n+Math.sin(o)*i*.52,i*.46,i*.36,o,0,7),e.fillStyle=`#0d0`,e.fill(),e.strokeStyle=`#200`,e.lineWidth=.01,e.stroke()}e.beginPath(),e.arc(t,n,i*.17,0,7),e.fillStyle=`#f00`,e.fill()},p=(t,n,i,a,o,s)=>{let m=u(-.07,.07),h=r()<.5?1:-1,g=0;for(let f=0;f<o;f++){let _=t+Math.cos(i)*.075,v=n+Math.sin(i)*.075;if(!l(_,v,.13))break;e.beginPath(),e.moveTo(t,n),e.lineTo(_,v),e.strokeStyle=`#c00`,e.lineWidth=a*(1-.7*f/o),e.stroke(),t=_,n=v,g++,i+=m+u(-.13,.13),f%4==2&&c.push([t,n]),f>2&&f%3==0&&(h=-h,d(t,n,i+h*u(.5,1),u(.13,.22))),s&&f>3&&r()<.13&&p(t,n,i+h*u(.5,.9),a*.7,o*.55,s-1)}g>5&&(r()<.7?f(t,n,u(.08,.13)):d(t,n,i,.2))};for(let e=0;e<300;e++){let e=t.x+r()*t.w,n=t.y+r()*t.h;l(e,n,.2)&&!c.some(([t,r])=>Math.hypot(t-e,r-n)<1.9)&&p(e,n,r()*Math.PI*2,.032,12+r()*16,2)}for(let e=0;e<90;e++){let e=t.x+r()*t.w,n=t.y+r()*t.h;l(e,n,.06)&&d(e,n,r()*7,u(.05,.09))}}function o({tiles:e,brush:t,color:n,random:r}){let i=(e,t)=>e+(t-e)*r(),a=e(`brush`),o=[];for(let{x:e,y:t}of a)for(let n=0;n<130;n++){let n=e+i(-.75,.75),s=t+i(-.7,.75),c=0;for(let e of a)c+=Math.max(0,1-((e.x-n)**2+(e.y-s)**2)/.95)**2;let l=c+.16*Math.sin(n*5.3+s*2.1)+.12*Math.sin(s*6.7-n*3.1);if(l<.34)continue;let u=Math.min(1,(l-.3)*1.6);o.push({x:n,y:s,tall:.18+.3*u*i(.7,1.15),lean:i(-.13,.19),tone:r()})}o.sort((e,t)=>e.y-t.y),n.save();for(let{x:e,y:t}of a){let r=n.createRadialGradient(e+.08,t+.12,.1,e+.08,t+.12,.78);r.addColorStop(0,`rgb(0 0 0 / 0.42)`),r.addColorStop(1,`rgb(0 0 0 / 0)`),n.fillStyle=r,n.fillRect(e-1,t-1,2.2,2.2)}n.restore();for(let e of o){let n=e.x+e.lean,r=e.y-e.tall,i=.02+.014*e.tone,a=t.createLinearGradient(e.x,e.y,n,r),[o,s,c]=e.tone>.82?[40,46,52]:[84+e.tone*66,17+e.tone*10,34+e.tone*24];if(a.addColorStop(0,`hsl(${o+40} ${s}% ${c*.28}%)`),a.addColorStop(.55,`hsl(${o+8} ${s}% ${c*.75}%)`),a.addColorStop(1,`hsl(${o-8} ${s+8}% ${c*1.18}%)`),t.fillStyle=a,t.beginPath(),t.moveTo(e.x-i,e.y),t.quadraticCurveTo(e.x-i*.6+e.lean*.2,e.y-e.tall*.6,n,r),t.quadraticCurveTo(e.x+i+e.lean*.3,e.y-e.tall*.5,e.x+i,e.y),t.fill(),e.tone>.82)for(let i=0;i<4;i++)t.beginPath(),t.arc(n-e.lean*.12*i,r+i*.034,.02-i*.002,0,7),t.fillStyle=i%2?`#a8843c`:`#d8b768`,t.fill()}}var s=`
const vec3 KEY = vec3(1.75, 1.62, 1.42), FILL = vec3(.27, .31, .40), BOUNCE = vec3(.20, .09, .05), BEHIND = vec3(.03, .035, .045);
const vec3 BRASS = vec3(.86, .53, .20);
const float PORCELAIN = 1., METAL = 2., GLAZE = 3., GLASS = 4., WOOD = 5., WATER = 6., LEATHER = 7., HOT = 8., EYE = 9., DARK = 10.;
vec3 loc;
vec2 near2(vec2 a, vec2 b) { return a.x < b.x ? a : b; }
vec3 studio(vec3 r, float rough) {
  float k = mix(.035, .55, rough);
  float d = dot(r, normalize(vec3(-.55, -.12, .8)));
  float win = smoothstep(.78 - k, .78 + k, d);
  win *= mix(1. - .75 * smoothstep(.03, .0, abs(dot(r, normalize(vec3(.8, -.2, .5))) + .02)), 1., min(1., rough * 3.));
  float lamp = smoothstep(.86 - k, .86 + k, dot(r, normalize(vec3(.75, .55, .30))));
  float low = smoothstep(.80 - k, .84 + k, dot(r, normalize(vec3(-.5, .85, .12))));
  vec3 room = mix(vec3(.24, .165, .12), vec3(.28, .31, .37), smoothstep(-.35, .8, r.z));
  return room + vec3(2.6, 2.45, 2.2) * win + vec3(1.5, .85, .40) * lamp + vec3(.42, .55, .72) * low;
}
/** Distance to the nearest crack, in units of the cells */
float crack(vec3 p) {
  vec3 i = floor(p), f = fract(p);
  float a = 9., b = 9.;
  for (int z = -1; z <= 1; z++) for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec3 c = vec3(x, y, z);
    vec3 k = c + vec3(hash3(i + c), hash3(i + c + 31.), hash3(i + c + 57.)) - f;
    float d = dot(k, k);
    if (d < a) { b = a; a = d; } else if (d < b) b = d;
  }
  return sqrt(b) - sqrt(a);
}
Mat plain(vec3 base, float rough, float metal) { return Mat(base, rough, metal, 0., 0., vec3(0)); }
/** Gold in the cracks, only where the piece was once broken */
void mend(inout Mat m, vec3 p, float size, float amount, float seed) {
  float d = crack(p * size + seed);
  float on = smoothstep(.075, .045, d) * smoothstep(1. - amount, 1.05 - amount, noise3(p * size * .55 + seed));
  m.base = mix(m.base, BRASS * 1.1, on); m.metal = mix(m.metal, 1., on); m.rough = mix(m.rough, .28, on); m.thin *= 1. - on;
}
Mat wood(vec3 p) { return plain(mix(vec3(.022, .012, .012), vec3(.05, .02, .016), noise3(p * vec3(9., 60., 9.))), .22, 0.); }
Mat brass(vec3 p) { float g = noise3(p * 38.); return plain(BRASS * (.8 + .3 * g), .2 + .16 * g, 1.); }
`,c=`
vec2 foot(vec3 p, float r) {
  vec2 d = vec2(disc(p - vec3(0, 0, .045), r, .045, .02), WOOD);
  d = near2(d, vec2(ring(p - vec3(0, 0, .10), r - .035, .022), METAL));
  float studs = ball(around(p, 8.) - vec3(r - .005, 0, .045), .018);
  return near2(d, vec2(studs, METAL));
}`,l=`${s}
const float TOP = 1.42;
float roar, pump, aimC; mat2 aimed;
void pose() {
  float a = uPose.z;
  roar = smoothstep(0., .12, a) * (1. - smoothstep(.86, 1., a));
  pump = roar * (.5 - .5 * cos(a * PI * 2. * 5.));
  aimed = rot(-uPose.x);
}
${c}
vec2 map(vec3 p) {
  loc = p;
  vec2 d = foot(p, .37);
  float r = length(p.xy), z = p.z;
  if (r < .5) {
    float an = atan(p.y, p.x);
    float R = .235 + .075 * sin((z - .02) * 6.2) + .006 * cos(an * 12.);
    float vase = smax((r - R) * .82, abs(z - .38) - .27, .03);
    d = near2(d, vec2(vase, GLAZE));
    d = near2(d, vec2(ring(p - vec3(0, 0, .66), .175, .03), METAL));
    d = near2(d, vec2(ring(p - vec3(0, 0, .245), .315, .012), METAL));
  }
  vec3 h = p - vec3(0, 0, .88);
  h.xy = aimed * h.xy;
  h.x += .045 * roar + .012 * roar * sin(uPose.z * 170.);
  float swell = 1. + .05 * pump + .015 * sin(uPose.y * 6.283);
  float b = egg(h, vec3(.19, .175, .175) * swell);
  float band = ring(h.yzx, .172 * swell, .017);
  // Trumpet mouth, hollow
  float along = clamp((h.x - .12) / .36, 0., 1.);
  float R = mix(.062, .085, along) + .075 * smoothstep(.55, 1., along) * (1. + .12 * roar);
  float off = length(h.yz);
  float tube = max((off - R) * .8, abs(h.x - .29) - .19);
  tube = max(tube, -max((off - R + .024) * .8, .30 - h.x));
  vec2 e = vec2(b, GLAZE + .1);
  e = near2(e, vec2(min(band, tube - .003), METAL));
  e = near2(e, vec2(ball(h - vec3(.27, 0, 0), .052 + .02 * roar), HOT));
  // Bellows behind
  float L = .33 - .15 * pump - .012 * sin(uPose.y * 6.283);
  float u = (-h.x - .15) / L;
  float fold = abs(fract(clamp(u, 0., 1.) * 4.) - .5) * 2.;
  e = near2(e, vec2(max((off - .105 - .05 * fold) * .55, abs(h.x + .15 + L * .5) - L * .5), LEATHER));
  vec3 k = h + vec3(.15 + L, 0, 0);
  e = near2(e, vec2(disc(k.yzx, .165, .014, .01), METAL));
  e = near2(e, vec2(min(ball(k + vec3(.05, 0, 0), .035), rod(k, vec3(0), vec3(-.05, 0, 0), .015)), METAL));
  // Chimney
  vec3 c = h - vec3(-.03, 0, .15);
  float stack = max(length(c.xy) - .042 - .02 * smoothstep(.12, .16, c.z), abs(c.z - .08) - .1);
  e = near2(e, vec2(stack * .9, METAL));
  e = near2(e, vec2(disc(c - vec3(0, 0, .235 + .025 * pump), .075, .012, .01), METAL));
  if (e.x < d.x) { d = e; loc = h; }
  return d;
}
Mat material(vec3 p, vec3 n, float id) {
  if (id < 2.5) {
    Mat m = brass(loc);
    float mouth = smoothstep(.30, .50, loc.x) * smoothstep(.24, .1, length(loc.yz)) * step(.6, p.z);
    m.glow = vec3(1., .26, .04) * mouth * roar * .55;
    if (p.z > 1.) m.glow += vec3(1., .3, .05) * roar * .25 * smoothstep(1.16, 1.2, p.z);
    return m;
  }
  if (id < 3.05) {
    // Vermilion glaze that has run down over the pale body, with lit windows
    float an = atan(p.y, p.x);
    float drip = .30 + .07 * noise3(vec3(cos(an), sin(an), 0.) * 3.2) + .05 * sin(an * 9.);
    Mat m = plain(mix(vec3(.74, .68, .58), mix(vec3(.50, .045, .018), vec3(.75, .13, .03), noise3(p * 7.)), smoothstep(drip - .012, drip + .012, p.z)), .1, 0.);
    m.thin = .3;
    mend(m, p, 5., .42, 3.);
    vec2 w = vec2((fract(an / 6.28318 * 7.) - .5) * 6.28318 / 7. * .3, p.z - .46);
    float slit = length(max(abs(w) - vec2(0., .055), 0.));
    float lit = smoothstep(.030, .022, slit);
    m.base = mix(m.base, vec3(.02), lit); m.metal *= 1. - lit;
    m.glow = mix(vec3(1., .30, .05), vec3(1., .62, .2), smoothstep(.03, 0., slit)) * lit * (.36 + .06 * sin(uPose.y * 6.283 * 2. + an) + .4 * roar);
    m.base = mix(m.base, BRASS, smoothstep(.040, .036, slit) * (1. - lit)); m.metal = max(m.metal, smoothstep(.040, .036, slit) * (1. - lit));
    return m;
  }
  if (id < 4.) { Mat m = plain(vec3(.62, .07, .02), .08, 0.); m.thin = .25; m.glow = vec3(1., .2, .03) * roar * .1; return m; }
  if (id < 5.5) return wood(p);
  if (id < 7.5) return plain(mix(vec3(.10, .035, .02), vec3(.24, .09, .045), smoothstep(.1, .155, length(loc.yz))) , .55, 0.);
  Mat m = plain(vec3(.1), .5, 0.);
  m.glow = mix(vec3(1., .42, .08), vec3(1., .8, .45), roar) * (.3 + .06 * sin(uPose.y * 6.283 * 3.) + .9 * roar);
  return m;
}`,u=`${s}
const float TOP = 1.45;
float grow, recoil; mat2 aimed; vec2 arm; float wave;
void pose() {
  float a = uPose.z, u = max(0., a - .25) / .75;
  float t = a < .19 ? mix(2.42, 3.05, smoothstep(0., .19, a)) : a < .25 ? mix(3.05, 1.35, sq((a - .19) / .06)) : 2.42 - exp(-6. * u) * (1.07 + 15. * u) * (1. - smoothstep(.75, 1., u));
  t += .035 * sin(uPose.y * 6.283) * (1. - smoothstep(0., .1, a) * (1. - smoothstep(.9, 1., a)));
  arm = vec2(cos(t), sin(t));
  grow = a > 0. && a >= .25 ? smoothstep(.45, .97, a) : 1.;
  grow *= 1. + .03 * sin(uPose.y * 6.283 * 2.);
  recoil = a < .25 ? 0. : exp(-7. * u) * sin(u * 26.) * .03;
  wave = a < .25 ? 0. : exp(-3.5 * u);
  aimed = rot(-uPose.x);
}
${c}
vec2 map(vec3 p) {
  loc = p;
  vec2 d = foot(p, .37);
  vec3 c = p - vec3(0, 0, .47);
  float r = length(p.xy);
  float an = atan(p.y, p.x);
  float petal = .010 * cos(an * 10.);
  float bowl = max(abs(length(c * vec3(1, 1, 1.12)) - .355 - petal) - .017, c.z - .018 * cos(an * 5.));
  d = near2(d, vec2(bowl * .85, GLAZE));
  d = near2(d, vec2(max(length(c.xy) - .33, abs(c.z + .13 - .01 * wave * sin(r * 34. - uPose.z * 40.)) - .02) * .8, WATER));
  d = near2(d, vec2(disc(p - vec3(0, 0, .13), .13, .06, .02), METAL));
  vec3 h = p;
  h.xy = aimed * h.xy;
  h.x += recoil;
  vec3 s = vec3(h.x, abs(h.y), h.z);
  float frame = min(horn(s, vec3(.17, .29, .47), vec3(0, .15, .80), .022, .03), horn(s, vec3(-.17, .29, .47), vec3(0, .15, .80), .022, .03));
  frame = min(frame, rod(h, vec3(0, -.18, .80), vec3(0, .18, .80), .022));
  frame = min(frame, ball(s - vec3(0, .185, .80), .042));
  frame = min(frame, ring(p - vec3(0, 0, .475), .352, .014));
  // Lever: x along the arm, z square to it
  vec3 q = h - vec3(0, 0, .80);
  q = vec3(dot(q.xz, arm), q.y, dot(q.xz, vec2(arm.y, -arm.x)));
  float lever = horn(q, vec3(-.18, 0, 0), vec3(.32, 0, 0), .032, .022);
  lever = min(lever, disc(q.yzx, .052, .045, .012));
  vec3 cup = q - vec3(.43, 0, .05);
  lever = min(lever, max(abs(length(cup) - .135) - .009, cup.z + .015));
  lever = min(lever, ring(cup + vec3(0, 0, .015), .135, .013));
  d = near2(d, vec2(min(frame, lever), METAL));
  vec2 e = vec2(egg(q + vec3(.24, 0, 0), vec3(.095, .10, .10)), GLAZE + .1);
  if (grow > .02) {
    vec3 o = cup - vec3(0, 0, .03 * (1. - grow));
    float g = .124 * grow;
    e = near2(e, vec2(length(o) - g - .006 * sin(o.x * 30. + uPose.y * 12.566) * grow, WATER + .1));
  }
  if (e.x < d.x) { d = e; loc = id0(e.y) ? cup : q; }
  return d;
}
Mat material(vec3 p, vec3 n, float id) {
  if (id < 2.5) return brass(p);
  if (id < 3.05) {
    // Celadon with cobalt brushwork
    float an = atan(p.y, p.x), z = p.z;
    Mat m = plain(mix(vec3(.40, .60, .52), vec3(.55, .70, .62), noise3(p * 5.)), .08, 0.);
    float leaf = abs(z - .33 - .035 * sin(an * 10.)) - .010;
    float dots = length(vec2((fract(an / 6.28318 * 10. + .25) - .5) * .2, z - .33)) - .016;
    m.base = mix(m.base, vec3(.02, .05, .26), smoothstep(.006, 0., min(leaf, dots)) * .92);
    m.base = mix(m.base, vec3(.02, .05, .26), smoothstep(.02, .015, abs(z - .235)) * .8);
    m.thin = .35;
    mend(m, p, 4.6, .45, 11.);
    if (length(p.xy) < .33 && n.z > .1) m.base = vec3(.62, .74, .68);
    return m;
  }
  if (id < 4.) { Mat m = plain(vec3(.03, .07, .32), .06, 0.); m.thin = .2; return m; }
  if (id < 5.5) return wood(p);
  if (id < 6.05) {
    Mat m = plain(vec3(.015, .11, .20), .03, 0.);
    float r = length(p.xy);
    float rings = pow(.5 + .5 * sin(r * 46. - uPose.y * 12.566 + 2. * noise3(vec3(p.xy * 9., uPose.y * 2.))), 6.);
    m.glow = vec3(.05, .42, .9) * (.05 + .20 * rings * (.5 + wave) + .3 * wave * smoothstep(.1, .3, r));
    return m;
  }
  Mat m = plain(vec3(.10, .42, .66), .02, 0.);
  float rim = pow(1. - max(0., dot(n, VIEW)), 2.);
  float swirl = pow(.5 + .5 * sin(loc.x * 40. + 5. * noise3(loc * 14. + uPose.y * 0.) + uPose.y * 12.566), 5.);
  m.thin = .5;
  m.glow = vec3(.06, .48, 1.) * (.06 + .5 * rim + .16 * swirl) + vec3(.7, .9, 1.) * rim * rim * .2;
  return m;
}`.replace(`vec2 map(vec3 p) {`,`bool id0(float id) { return id > 5.; }
vec2 map(vec3 p) {`),d=`${s}
const float TOP = 1.45;
float flash, spin; mat2 aimed, ringA, ringB, ringC;
void pose() {
  float a = uPose.z;
  flash = a <= 0. ? 0. : a < .25 ? .55 * sq(a / .25) : exp(-(a - .25) * 7.) * (1. - smoothstep(.85, 1., a));
  spin = a <= 0. ? 0. : smoothstep(.02, .95, a);
  aimed = rot(-uPose.x);
  float idle = uPose.y * PI;
  ringA = rot(idle + spin * PI * 4.);
  ringB = rot(.9 - idle - spin * PI * 5.);
  ringC = rot(.55);
}
${c}
vec2 map(vec3 p) {
  loc = p;
  vec2 d = foot(p, .35);
  float r = length(p.xy), z = p.z;
  if (r < .5) {
    float an = atan(p.y, p.x);
    float R = .115 + .19 * exp(-sq((z - .08) / .17)) + .05 * smoothstep(.5, .68, z);
    float stem = smax((r - R - .011 * cos(an * 8. + z * 13.)) * .72, abs(z - .38) - .29, .025);
    d = near2(d, vec2(stem, GLAZE));
    d = near2(d, vec2(min(ring(p - vec3(0, 0, .68), .15, .026), ring(p - vec3(0, 0, .43), .125, .014)), METAL));
  }
  vec3 h = p - vec3(0, 0, 1.);
  h.xy = aimed * h.xy;
  float jolt = flash * .02;
  h.x += jolt;
  // Pointer that throws the bolt
  float metal = horn(h, vec3(.05, 0, -.27), vec3(.27, 0, -.16), .03, .016);
  metal = min(metal, horn(h, vec3(.27, 0, -.16), vec3(.36, 0, .01), .016, .009));
  metal = min(metal, disc(h - vec3(0, 0, -.27), .095, .05, .02));
  metal = min(metal, rod(vec3(abs(h.x) , h.y, h.z), vec3(.0, 0, -.27), vec3(.0, 0, -.12), .012));
  vec2 e = vec2(metal, METAL);
  e = near2(e, vec2(ball(h - vec3(.36, 0, .03), .034), HOT + .2));
  // Rings that turn inside each other
  vec3 a = h; a.yz = ringA * a.yz;
  vec3 b = h; b.xy = ringC * b.xy; b.xz = ringB * b.xz;
  float rings = min(ring(a, .315, .015), ring(b, .262, .013));
  rings = min(rings, ball(vec3(abs(a.x) - .315, a.yz), .03));
  rings = min(rings, ball(vec3(b.x, abs(b.y) - .262, b.z), .026));
  e = near2(e, vec2(rings, METAL));
  float coil = length(vec2(length(h.xy) - .045 * smoothstep(.11, .02, abs(h.z)), sin(h.z * 95. + atan(h.y, h.x)) * .009)) - .008;
  e = near2(e, vec2(min(max(coil, abs(h.z) - .10) * .5, ball(h, .035)), HOT));
  if (!clear) e = near2(e, vec2(ball(h, .185), GLASS));
  if (e.x < d.x) { d = e; loc = h; }
  return d;
}
Mat material(vec3 p, vec3 n, float id) {
  vec3 violet = vec3(.50, .32, 1.);
  if (id < 2.5) { Mat m = brass(loc); m.glow = violet * flash * .12 * step(.7, p.z); return m; }
  if (id < 3.5) {
    // Aubergine glaze, gold line where the flutes turn
    float an = atan(p.y, p.x);
    float flute = cos(an * 8. + p.z * 13.);
    Mat m = plain(mix(vec3(.055, .016, .10), vec3(.17, .05, .27), .5 + .5 * flute), .07, 0.);
    m.thin = .15;
    float gold = smoothstep(.93, .97, flute) * step(.14, p.z);
    m.base = mix(m.base, BRASS, gold); m.metal = gold; m.rough = mix(m.rough, .25, gold);
    mend(m, p, 5.2, .30, 23.);
    m.glow = violet * gold * (.10 + .9 * flash * smoothstep(.1, .7, p.z));
    return m;
  }
  if (id < 4.5) {
    Mat m = plain(vec3(.86, .84, .98), .02, 0.);
    m.glass = 1.;
    m.glow = violet * (.035 + .01 * sin(uPose.y * 6.283) + .6 * flash);
    return m;
  }
  if (id < 5.5) return wood(p);
  Mat m = plain(vec3(.2), .5, 0.);
  m.glow = mix(violet, vec3(.95, .9, 1.), .45 + .5 * flash) * (id > 8.1 ? .25 + 1.2 * flash : .42 + .06 * sin(uPose.y * 6.283 * 3.) + .9 * flash);
  return m;
}`,f=`${s}
const float TOP = 1.05;
float walk, dying, w1; mat2 face;
vec2 leg(vec3 p, vec3 hip, float phase, float reach, float lift, float thick, float stance) {
  phase = fract(phase);
  float on = min(1., phase / stance), off = clamp((phase - stance) / (1. - stance), 0., 1.);
  float x = phase < stance ? mix(reach, -reach, on) : mix(-reach, reach, off * off * (3. - 2. * off));
  float up = sin(off * PI) * lift;
  vec3 foot = vec3(hip.x + x, hip.y, .022 + up);
  vec3 knee = mix(hip, foot, .5) + vec3(-.05 * hip.z / .25 * KNEE, 0, 0);
  float d = min(horn(p, hip, knee, thick, thick * .8), horn(p, knee, foot, thick * .8, thick * .7));
  return vec2(min(d, egg(p - foot - vec3(.018, 0, -.002), vec3(.052, .036, .022) * (.55 + thick * 14.))), METAL);
}
float key(vec3 p, float turn, float size) {
  p /= size;
  float d = rod(p, vec3(0), vec3(0, 0, .11), .017);
  p.xy = rot(turn) * p.xy;
  p.z -= .155;
  p.x = abs(p.x) - .062;
  return min(d, max(abs(length(p.xz) - .058) - .019, abs(p.y) - .013)) * size;
}
`,p=`
void pose() {
  walk = uPose.y; dying = uPose.z; w1 = walk * 2. * PI;
  face = rot(-uPose.x);
  stand();
}
const int SHARDS = 7;
vec3 seat(int i) {
  float f = float(i);
  return i == 6 ? vec3(0, 0, SIZE.z * 1.15) : vec3(SIZE.xy * .72 * vec2(cos(f * 1.0472 + .4), sin(f * 1.0472 + .4)), SIZE.z * (.65 + .5 * hash1(f + 3.)));
}
vec2 map(vec3 p) {
  p.xy = face * p.xy;
  if (dying <= 0.) { vec2 d = beast(p); return d; }
  // A shudder first, then it bursts
  float t = max(0., dying - .16) * 1.1, pre = min(1., dying / .16);
  if (t <= 0.) { p.x += .012 * sin(dying * 260.) * pre; p.z /= 1. - .08 * pre; return beast(p); }
  vec2 best = vec2(9., 0.);
  vec3 keep;
  float worn = 1. - .97 * smoothstep(.66, 1., dying);
  for (int i = 0; i < SHARDS; i++) {
    float f = float(i);
    vec3 c = seat(i);
    vec2 out2 = i == 6 ? vec2(.12, .05) : normalize(c.xy);
    float fall = 1.5 + hash1(f + 9.) * .9, rest = c.z - .05;
    // Up, down, and one small hop where it lands
    float land = (fall + sqrt(fall * fall + 4. * 4.6 * rest)) / 9.2;
    float z = t < land ? c.z + fall * t - 4.6 * t * t : .05 + max(0., .45 * (t - land) - 4.6 * sq(t - land));
    float far = (1. - exp(-t * 3.2)) * (.24 + .2 * hash1(f + 1.)) * SPREAD;
    vec3 q = p - vec3(c.xy + out2 * far, z);
    if (length(q) > .52) { best.x = min(best.x, length(q) - .32); continue; }
    q /= worn;
    float a = min(t, land + .1) * (3. + 4. * hash1(f + 5.)) * (hash1(f + 6.) > .5 ? 1. : -1.);
    q.xz = rot(a) * q.xz; q.yz = rot(a * .7) * q.yz;
    q += c;
    float cell = -9.;
    for (int j = 0; j < SHARDS; j++) if (j != i) { vec3 k = seat(j) - c; cell = max(cell, dot(q - c - k * .5, normalize(k))); }
    cell += .012 * sin(q.x * 60.) * sin(q.y * 47.) * sin(q.z * 53. + f);
    vec2 d = beast(q);
    vec3 l = loc;
    // Hollow, like the porcelain it is
    float shell = d.y < 1.5 ? max(d.x, -d.x - .022) : d.x;
    float s = max(shell, cell) * worn;
    if (s < best.x) { best = vec2(s * .8, d.y); keep = l; if (d.y < 1.5 && d.x < -.004) best.y = PORCELAIN + .3; }
  }
  // The movement springs out
  float up = SIZE.z + 1.9 * t - 3.1 * t * t;
  vec3 g = p - vec3(.02, 0, max(.03, up));
  if (up > -.2) {
    g.xz = rot(t * 9.) * g.xz;
    float R = .055 + .010 * step(0., cos(atan(g.y, g.x) * 9.));
    float gear = max(max(length(g.xy) - R, .024 - length(g.xy)), abs(g.z) - .012) + .07 * (1. - worn);
    if (gear < best.x) { best = vec2(gear * .8, METAL); keep = g; }
  }
  loc = keep;
  return best;
}
Mat material(vec3 p, vec3 n, float id) {
  if (id < 1.2) {
    Mat m = plain(vec3(.80, .77, .70), .07, 0.);
    m.thin = .35;
    paint(m, loc);
    mend(m, loc, 5.5, .36, SEED);
    if (dying > 0. && dying < .2) { float c = crack(loc * 7. + 2.); m.base *= mix(1., .1, smoothstep(.07, .03, c) * dying / .16); }
    return m;
  }
  if (id < 1.5) { Mat m = plain(vec3(.50, .44, .37), .6, 0.); m.thin = .3; return m; }
  if (id < 2.5) return brass(loc);
  if (id < 9.5 && id > 8.5) { Mat m = plain(vec3(.02), .1, 0.); m.glow = vec3(.40, .85, .42) * .42 * (1. - smoothstep(.05, .3, dying)); return m; }
  return plain(vec3(.03, .02, .02), .3, 0.);
}`,m=`const vec3 COBALT = vec3(.006, .018, .15);
`,h=`const float KNEE = 1.;
${f}${m}
const float SPREAD = 1., SEED = 4.;
const vec3 SIZE = vec3(.17, .11, .20);
float hop, tilt; mat2 lean;
void stand() { hop = max(0., sin(w1)); tilt = cos(w1) * .30 * smoothstep(-.4, .3, sin(w1)); lean = rot(tilt); }
vec2 beast(vec3 p) {
  vec3 q = p - vec3(0, 0, .165 + .10 * hop);
  q.xz = lean * q.xz;
  float d = smin(egg(q - vec3(-.045, 0, .0), vec3(.145, .108, .112)), egg(q - vec3(.085, 0, .015), vec3(.095, .078, .085)), .06);
  vec3 h = q - vec3(.185, 0, .095);
  d = smin(d, egg(h, vec3(.082, .058, .062)), .035);
  vec3 e = vec3(h.x, abs(h.y), h.z);
  // Ears swing back while it flies
  float back = .10 + .13 * hop;
  float ear = horn(e, vec3(-.02, .025, .04), vec3(-.05 - back * .5, .045, .15), .018, .032);
  ear = min(ear, horn(e, vec3(-.05 - back * .5, .045, .15), vec3(-.08 - back, .06, .245 - .06 * hop), .032, .012));
  d = min(d, ear);
  loc = q;
  vec2 r = vec2(d, PORCELAIN);
  r = near2(r, vec2(ball(q - vec3(-.195, 0, .035), .036), METAL));
  r = near2(r, vec2(ball(e - vec3(.045, .045, .018), .019), EYE));
  r = near2(r, vec2(ball(h - vec3(.083, 0, -.005), .013), DARK));
  r = near2(r, vec2(key(q - vec3(-.06, 0, .10), w1, .82), METAL));
  vec3 s = vec3(p.x, abs(p.y), p.z);
  float z = .165 + .10 * hop, kick = cos(w1);
  float lift = hop * .115;
  // Hind legs push off behind, front legs reach out and land first
  vec3 hf = vec3(-.09 - .10 * kick * step(0., sin(w1)) + .05 * hop, .085, .02 + lift * .9);
  vec3 ff = vec3(.12 + .09 * kick, .055, .02 + lift * 1.1);
  float l = min(horn(s, vec3(-.09, .075, z - .02), hf + vec3(-.05, 0, .06), .036, .018), horn(s, hf + vec3(-.05, 0, .06), hf, .018, .014));
  l = min(l, egg(s - hf - vec3(.025, 0, -.003), vec3(.055, .022, .016)));
  l = min(l, horn(s, vec3(.09, .05, z - .04), ff, .020, .013));
  l = min(l, egg(s - ff - vec3(.012, 0, -.003), vec3(.03, .02, .015)));
  return near2(r, vec2(l, METAL));
}
void paint(inout Mat m, vec3 q) {
  vec3 c = (q - vec3(-.05, 0, .03));
  float an = atan(c.z, c.x), r = length(c.xz);
  float petals = abs(r - .055 - .022 * abs(sin(an * 2.5))) - .006;
  float stripe = abs(q.x - .045) - .006;
  float tip = .008 - abs(q.z - .27) ;
  m.base = mix(m.base, COBALT, smoothstep(.006, .0, min(min(petals, stripe), min(r - .016, .22 - q.z))) * .9);
}
${p}`,g=`const float KNEE = -1.;
${f}${m}
const float SPREAD = 1.15, SEED = 9.;
const vec3 SIZE = vec3(.20, .15, .36);
float bob, sway; mat2 roll, nod;
void stand() { bob = .018 * cos(w1 * 2.); roll = rot(.13 * sin(w1)); nod = rot(.12 * cos(w1 * 2. + .6)); }
vec2 beast(vec3 p) {
  vec3 q = p - vec3(0, 0, .345 + bob);
  q.yz = roll * q.yz;
  float d = smin(egg(q, vec3(.205, .15, .145)), horn(q, vec3(-.15, 0, .03), vec3(-.27, 0, .10), .07, .022), .07);
  vec3 h = q - vec3(.13, 0, .07);
  h.xz = nod * h.xz;
  float neck = min(horn(h, vec3(0), vec3(.075, 0, .12), .075, .048), horn(h, vec3(.075, 0, .12), vec3(.055, 0, .235), .048, .046));
  d = smin(d, neck, .06);
  vec3 c = h - vec3(.075, 0, .27);
  d = smin(d, egg(c, vec3(.078, .062, .062)), .03);
  vec3 s = vec3(q.x, abs(q.y), q.z);
  vec3 w = s - vec3(-.035, .142, .025);
  w.xz = rot(-.25) * w.xz;
  float wing = max(egg(w, vec3(.17, .035, .10)), -1.);
  d = min(d, wing);
  loc = q;
  vec2 r = vec2(d, PORCELAIN);
  float beak = egg(c - vec3(.105, 0, -.008), vec3(.06, .032, .018));
  r = near2(r, vec2(beak, METAL));
  r = near2(r, vec2(ring(vec3(h.xy - vec2(.066, 0.), h.z - .175), .049, .010), METAL));
  r = near2(r, vec2(ball(vec3(c.x - .03, abs(c.y) - .05, c.z - .012), .019), EYE));
  r = near2(r, vec2(key(q - vec3(-.05, 0, .125), w1, 1.), METAL));
  float z = .25 + bob;
  r = near2(r, leg(p, vec3(-.01, .075, z), walk, .14, .085, .023, .54));
  r = near2(r, leg(p, vec3(-.01, -.075, z), walk + .5, .14, .085, .023, .54));
  return r;
}
void paint(inout Mat m, vec3 q) {
  float side = abs(q.y);
  vec2 w = vec2(q.x + .035, q.z - .025);
  // Feathers on the wings, a wave along the breast
  float feather = 9.;
  if (side > .125) {
    float row = w.x * 24.;
    feather = abs(fract(row + sq(w.y * 9.)) - .5) - .13;
    feather = max(feather * .04, length(w / vec2(.15, .085)) - 1.);
  }
  float wave = side < .125 && q.z < .14 ? abs(q.z + .045 - .016 * sin(q.x * 38.)) - .006 : 9.;
  float cap = .355 - q.z;
  m.base = mix(m.base, COBALT, smoothstep(.006, 0., min(min(feather, wave), cap)) * .9);
}
${p}`,_=`const float KNEE = 0.;
${f}${m}
const float SPREAD = 1.35, SEED = 17.;
const vec3 SIZE = vec3(.30, .26, .34);
float bob; mat2 roll, nod;
void stand() { bob = .010 * cos(w1 * 2.); roll = rot(.035 * sin(w1)); nod = rot(.10 * sin(w1 * 2.)); }
vec2 beast(vec3 p) {
  vec3 q = p - vec3(0, 0, .225 + bob);
  q.yz = roll * q.yz;
  float dome = egg(q, vec3(.37, .31, .30));
  // Plates: a low bump each, with a groove between
  vec2 k = q.xy / vec2(.37, .31) * (1. + .55 * max(0., q.z) / .30);
  float an = atan(k.y, k.x), rad = length(k);
  float groove = min(abs(rad - .52) * .30, rad < .52 ? 9. : abs(fract(an / 6.28318 * 7.) - .5) * .5 * rad - 0.);
  groove = rad < .52 ? abs(rad - .52) * .30 : min(abs(rad - .52) * .30, (.5 - abs(fract(an / 6.28318 * 7.) - .5)) * .8 * rad);
  float d = smax(dome + .016 * smoothstep(.035, .0, groove), -q.z, .03);
  loc = q;
  vec2 r = vec2(d * .85, PORCELAIN);
  float rim = length(vec2(egg(vec3(q.xy, 0.), vec3(.375, .315, 1.)) , q.z - .005)) - .026;
  r = near2(r, vec2(rim * .8, METAL));
  vec3 h = q - vec3(.40, 0, .03);
  h.xz = nod * h.xz;
  float head = smin(egg(h - vec3(.03, 0, .02), vec3(.115, .088, .085)), horn(h, vec3(-.1, 0, -.02), vec3(.0, 0, 0), .07, .07), .05);
  r = near2(r, vec2(head, PORCELAIN + .1));
  float ram = max(abs(length((h - vec3(.03, 0, .02)) / vec3(1.25, 1., .98)) - .099) - .010, max(.045 - h.x, h.z - .055));
  r = near2(r, vec2(ram * .8, METAL));
  r = near2(r, vec2(ball(vec3(h.x - .075, abs(h.y) - .068, h.z - .055), .022), EYE));
  r = near2(r, vec2(horn(q, vec3(-.36, 0, 0), vec3(-.47, 0, -.04), .035, .012), METAL));
  r = near2(r, vec2(key(q - vec3(-.03, 0, .285), w1, 1.45), METAL));
  float z = .205 + bob;
  vec2 l = leg(p, vec3(.22, .215, z), walk, .115, .06, .062, .62);
  l = near2(l, leg(p, vec3(.22, -.215, z), walk + .5, .115, .06, .062, .62));
  l = near2(l, leg(p, vec3(-.22, .215, z), walk + .55, .115, .06, .062, .62));
  l = near2(l, leg(p, vec3(-.22, -.215, z), walk + .05, .115, .06, .062, .62));
  return near2(r, l);
}
void paint(inout Mat m, vec3 q) {
  vec2 k = q.xy / vec2(.37, .31) * (1. + .55 * max(0., q.z) / .30);
  float an = atan(k.y, k.x), rad = length(k);
  if (length(q.xy / vec2(.37, .31)) > 1.03) return;
  float a = (fract(an / 6.28318 * 7.) - .5) * 6.28318 / 7. * rad;
  vec2 c = rad < .5 ? k : vec2(a, rad - .80);
  float r = length(c), t = atan(c.y, c.x);
  float flower = rad < .5 ? abs(r - .30 - .07 * cos(t * 6.)) - .022 : abs(r - .11 - .035 * cos(t * 5.)) - .017;
  float heart = r - (rad < .5 ? .10 : .035);
  float edge = rad < .52 ? 9. : min(abs(rad - .60) - .012, 9.);
  m.base = mix(m.base, COBALT, smoothstep(.02, 0., min(min(flower, heart), edge)) * .9);
  // Gold in the grooves between the plates
  float g = rad < .52 ? abs(rad - .52) : min(abs(rad - .52), (.5 - abs(fract(an / 6.28318 * 7.) - .5)) * 2.6 * rad);
  float on = smoothstep(.05, .03, g);
  m.base = mix(m.base, BRASS, on); m.metal = on; m.rough = mix(m.rough, .25, on);
}
${p}`,v={fire:new t(l),water:new t(u),electric:new t(d)},y={runner:new t(h),walker:new t(g),tank:new t(_)},b={id:`curio`,name:`Curio`,by:`Opus 5.6`,idea:`A clockmaker’s miniature on a lacquer table: porcelain, brass and glass, mended with gold.`,terrain:{paint:function(t){let n=e(t,1.3);a(n,t),i.paint(t,n.canvas),o(t)},water:{deep:[4,26,52],light:[84,178,226],web:.35,rim:.35},ambient:[1,1,1],vignette:.5},towers:{draw:(e,{kind:t,aim:n,idle:i,attack:a},o)=>v[t].draw(e,r.tower,[n,i,a],o),muzzle:{fire:{reach:.46,height:.88},water:{reach:.1,height:1.2},electric:{reach:.36,height:1.03}}},enemies:{draw:(e,{kind:t,facing:n,walk:i,death:a},o)=>y[t].draw(e,r.enemy,[n,i,a],o),stride:{runner:.62,walker:.52,tank:.37},top:{runner:.42,walker:.56,tank:.56}}};export{b as default};