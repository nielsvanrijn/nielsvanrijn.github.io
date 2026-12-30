import{n as e,r as t,t as n}from"./land-Cc43olbR.js";import{k as r}from"./styles-BPR4ONC3.js";var i=`
const vec3 KEY = vec3(.86, 1.00, 1.14), FILL = vec3(.15, .25, .33), BOUNCE = vec3(.05, .15, .15), BEHIND = vec3(.02, .05, .06);
const float STONE = 1., FLESH = 2., TENTACLE = 3., PEARL = 4., LIGHT = 5., SHELL = 6., EYE = 7., CLAW = 8., LIMB = 9.;
vec3 loc; float part;
vec2 near2(vec2 a, vec2 b) { return a.x < b.x ? a : b; }
vec3 studio(vec3 r, float rough) {
  float k = mix(.03, .5, rough);
  float moon = smoothstep(.90 - k, .90 + k, dot(r, normalize(vec3(-.5, -.1, .82))));
  float glade = smoothstep(.84 - k, .84 + k, dot(r, normalize(vec3(.55, .75, .30))));
  float low = smoothstep(.80 - k, .84 + k, dot(r, normalize(vec3(-.6, .75, .2))));
  return mix(vec3(.05, .12, .12), vec3(.16, .26, .34), smoothstep(-.3, .8, r.z)) + vec3(2.4, 2.7, 2.9) * moon + vec3(.20, .55, .52) * glade + vec3(.14, .34, .46) * low;
}
Mat wet(vec3 base, float rough, float thin) { return Mat(base, rough, 0., thin, 0., vec3(0)); }
/** Basalt with lichen and barnacles */
Mat stone(vec3 p, vec3 n) {
  float g = fbm3(p * 9.), a = fbm3(p * 4. + 9.);
  vec3 c = mix(vec3(.018, .026, .032), vec3(.07, .085, .09), g);
  c = mix(c, vec3(.05, .15, .12), smoothstep(.5, .7, a) * smoothstep(.2, .8, n.z));
  c = mix(c, vec3(.26, .10, .13), smoothstep(.60, .72, fbm3(p * 6. + 31.)) * .8);
  return wet(c, .22 + .4 * g, 0.);
}
float mound(vec3 p, float r, float h) {
  float d = egg(p - vec3(0, 0, -.02), vec3(r, r, h));
  return (d + .045 * (noise3(p * 8.) - .5) + .018 * noise3(p * 21.)) * .8;
}
`,a=`${i}
const float TOP = 1.45;
float roar, beat, open_; mat2 aimed; vec2 neck1, neck2, mouthAt, mouthTo;
void pose() {
  float a = uPose.z;
  roar = smoothstep(.02, .12, a) * (1. - smoothstep(.86, 1., a));
  beat = roar * (.5 + .5 * sin(a * PI * 2. * 6.));
  float gulp = smoothstep(0., .06, a) * (1. - smoothstep(.06, .13, a));
  float breath = sin(uPose.y * 6.283);
  open_ = 1.28 + .42 * roar + .10 * beat - .35 * gulp + .04 * breath;
  aimed = rot(-uPose.x);
  // The neck in the plane of the aim: up from the vent, over, and out
  neck1 = vec2(-.10 - .05 * roar + .012 * breath, .82 + .03 * breath - .05 * gulp);
  neck2 = vec2(.10 - .03 * roar, .98 + .02 * breath - .02 * roar);
  mouthAt = vec2(.30 - .02 * roar + .012 * beat, .96);
  mouthTo = normalize(vec2(1., .06));
}
vec2 map(vec3 p) {
  loc = p; part = 0.;
  float r = length(p.xy), an = atan(p.y, p.x);
  float rock = mound(p, .43, .34);
  // The chimney, ribbed where it has grown
  float R = .245 - .13 * smoothstep(.1, .8, p.z) + .018 * sin(p.z * 34. + 2. * noise3(p * 6.)) + .02 * noise3(p * 13.);
  float pipe = smax((r - R) * .75, p.z - .70, .05);
  rock = smin(rock, pipe, .10);
  // Small vents around the foot
  vec3 q = p; q.xy = rot(.5) * q.xy;
  float k = sector(q, 5.);
  vec3 v = around(q, 5.) - vec3(.31, 0, 0);
  float tall = .20 + .13 * hash1(k + 2.);
  v.x -= .06 * v.z;
  float tube = max(horn(v, vec3(0), vec3(.02, 0, tall), .068, .046), v.z - tall);
  tube = max(tube, -(length(v.xy - vec2(.02, 0.)) - .030 + .5 * max(0., tall - .10 - v.z)));
  rock = smin(rock, tube * .8, .03);
  vec2 d = vec2(rock, STONE);
  d = near2(d, vec2(length(v - vec3(.02, 0, tall - .035)) - .030, LIGHT));
  vec3 h = p; h.xy = aimed * h.xy;
  // Flesh: neck and mouth
  float pulse = roar * .03 * sin(uPose.z * 75.);
  float neck = horn(h, vec3(0, 0, .58), vec3(neck1.x, 0, neck1.y), .13, .125 + pulse);
  neck = smin(neck, horn(h, vec3(neck1.x, 0, neck1.y), vec3(neck2.x, 0, neck2.y), .125 + pulse, .105), .09);
  neck = smin(neck, horn(h, vec3(neck2.x, 0, neck2.y), vec3(mouthAt.x, 0, mouthAt.y), .105, .10), .09);
  vec3 m = h - vec3(mouthAt.x, 0, mouthAt.y);
  m = vec3(dot(m.xz, mouthTo), m.y, dot(m.xz, vec2(-mouthTo.y, mouthTo.x)));
  float off = length(m.yz), turn = atan(m.z, m.y);
  float frill = .5 + .5 * sin(turn * 9.);
  float R2 = .085 * open_ + .2 * max(0., m.x + .05) + 1.9 * sq(max(0., m.x + .03)) * open_ + .026 * frill * smoothstep(-.02, .10, m.x);
  float lip = max(abs(off - R2) - .017, abs(m.x + .01) - .115 - .012 * frill);
  float flesh = smin(neck, lip * .75, .03);
  flesh = max(flesh, -max((off - R2 + .017) * .75, -m.x - .10));
  vec2 e = vec2(flesh, FLESH);
  e = near2(e, vec2(length(m + vec3(.05, 0, 0)) - .062 * (1. + .3 * roar), LIGHT + .1));
  if (e.x < d.x) { d = e; loc = h; part = m.x; }
  return d;
}
Mat material(vec3 p, vec3 n, float id) {
  vec3 ember = mix(vec3(1., .20, .03), vec3(1., .62, .20), roar);
  if (id < 1.5) {
    Mat m = stone(p, n);
    float crack = 1. - smoothstep(.0, .055, abs(noise3(p * vec3(6., 6., 4.5) + 3.) - .5));
    crack *= smoothstep(.02, .12, p.z) * smoothstep(.45, .6, noise3(p * 3. + 12.) + .25 * smoothstep(.2, .7, p.z));
    m.glow = ember * crack * (.42 + .08 * sin(uPose.y * 6.283 + p.z * 9.) + .7 * roar);
    m.base *= 1. - crack;
    return m;
  }
  if (id < 2.5) {
    float along = loc.x * 5. + loc.z * 11.;
    float stripe = smoothstep(.35, .65, .5 + .5 * sin(along * 3.2 + 1.3 * noise3(loc * 9.)));
    Mat m = wet(mix(vec3(.42, .035, .020), vec3(.80, .26, .09), stripe), .16, .42);
    m.base = mix(m.base, vec3(.92, .55, .28), smoothstep(.055, .10, part) * step(.6, p.z) * step(.05, loc.x));
    float spots = smoothstep(.70, .78, noise3(loc * 26.));
    m.base = mix(m.base, vec3(.25, .03, .04), spots * .7);
    float inner = smoothstep(.0, -.4, n.x * cos(uPose.x) + n.y * sin(uPose.x)) * 0. + smoothstep(.02, .10, part) * step(.05, loc.x);
    m.glow = ember * (.12 * roar * stripe * smoothstep(.6, .95, p.z) + .42 * roar * inner);
    return m;
  }
  Mat m = wet(vec3(.2, .05, .02), .5, 0.);
  m.glow = id > 5.05 ? mix(vec3(1., .34, .06), vec3(1., .82, .5), roar) * (.34 + .05 * sin(uPose.y * 12.566) + .8 * roar) : ember * (.55 + .12 * sin(uPose.y * 6.283 + p.x * 20.) + .3 * roar);
  return m;
}`,o=`${i}
const float TOP = 1.45;
float squash, lean, curl, grow, sway; mat2 aimed;
void pose() {
  float a = uPose.z, u = max(0., a - .25) / .75;
  float wind = a <= 0. ? 0. : a < .19 ? smoothstep(0., .19, a) : a < .25 ? 1. - sq((a - .19) / .06) : 0.;
  float ring_ = a < .25 ? 0. : exp(-4.5 * u) * cos(u * 15.) * (1. - smoothstep(.8, 1., u));
  float out_ = a < .19 ? 0. : a < .25 ? sq((a - .19) / .06) : exp(-3.2 * u) * (1. - smoothstep(.75, 1., u));
  squash = 1. - .24 * wind + .09 * ring_;
  lean = -.13 * wind + .15 * ring_;
  curl = .42 * wind - .86 * out_;
  grow = a >= .25 ? smoothstep(.40, .97, a) : 1.;
  sway = uPose.y * 6.283;
  aimed = rot(-uPose.x);
}
const float ARMS = 9.;
vec2 map(vec3 p) {
  loc = p; part = 0.;
  vec2 d = vec2(mound(p, .42, .15), STONE);
  vec3 h = p;
  h.xy = aimed * h.xy;
  h.z /= squash;
  h.x -= lean * smoothstep(.1, .9, h.z);
  float r = length(h.xy), an = atan(h.y, h.x);
  float R = .30 - .13 * smoothstep(.05, .42, h.z) + .12 * smoothstep(.40, .72, h.z);
  R *= 1. + (1. - squash) * .5;
  float body = smax((r - R - .010 * cos(an * 18.)) * .8, abs(h.z - .34) - .33, .07);
  // A dish in the top for the pearl
  body = smax(body, -(length(h - vec3(0, 0, .83)) - .20), .04);
  vec2 e = vec2(body, FLESH);
  float s = 6.28318 / ARMS;
  for (int ringNo = 0; ringNo < 2; ringNo++) {
    float f = float(ringNo);
    vec3 q = h; q.xy = rot(f * s * .5) * q.xy;
    float k = sector(q, ARMS);
    vec3 t = around(q, ARMS);
    float wave = sin(sway + k * 2.4 + f * 1.7) * .035;
    float bend = curl + wave * 1.4;
    vec3 a0 = vec3(.21 + .035 * f, 0, .62 - .03 * f);
    vec3 a1 = vec3(.33 + .05 * f - .07 * bend, wave, .80 - .05 * f);
    vec3 a2 = vec3(.335 + .06 * f - .26 * bend, wave * 2., .97 - .06 * f - .05 * abs(bend));
    vec3 a3 = vec3(.25 + .07 * f - .44 * bend, wave * 2.6, 1.10 - .09 * f - .20 * max(0., -bend) - .08 * max(0., bend));
    float arm = smin(horn(t, a0, a1, .056, .046), horn(t, a1, a2, .046, .036), .03);
    arm = smin(arm, horn(t, a2, a3, .036, .022), .02);
    arm = min(arm, ball(t - a3, .034));
    if (arm * .85 < e.x) { e = vec2(arm * .85, TENTACLE); part = clamp((t.z - .60) / .5, 0., 1.); }
  }
  if (grow > .02) {
    vec3 o = h - vec3(0, 0, .86 + .05 * (1. - grow) + .012 * sin(sway * 2.));
    o.z *= mix(squash, 1., .5);
    float orb = length(o) - .175 * grow - .006 * sin(o.x * 24. + sway) * sin(o.y * 22. - sway);
    if (orb * .9 < e.x) { e = vec2(orb * .9, PEARL); part = 0.; }
  }
  if (e.x < d.x) { d = e; loc = h; }
  return d;
}
Mat material(vec3 p, vec3 n, float id) {
  if (id < 1.5) return stone(p, n);
  if (id < 2.5) {
    float an = atan(loc.y, loc.x);
    float line = smoothstep(.2, .8, .5 + .5 * cos(an * 18.));
    Mat m = wet(mix(vec3(.008, .055, .10), vec3(.03, .17, .23), line), .15, .35);
    float dots = smoothstep(.55, .75, cos(an * 18.) * cos(loc.z * 46.));
    m.base = mix(m.base, vec3(.70, .85, .72), dots * .8);
    m.glow = vec3(.04, .42, .55) * dots * .16 * (.8 + .2 * sin(sway + loc.z * 12.));
    if (length(loc.xy) < .2 && loc.z > .5) m.base = vec3(.50, .16, .26);
    return m;
  }
  if (id < 3.5) {
    float t = part;
    Mat m = wet(mix(vec3(.010, .075, .13), vec3(.10, .42, .46), smoothstep(.2, .95, t)), .14, .5);
    m.base = mix(m.base, vec3(.95, .30, .42), smoothstep(.84, .95, t));
    m.glow = mix(vec3(.03, .38, .55), vec3(.95, .30, .48), smoothstep(.80, .95, t)) * (.01 + .20 * smoothstep(.6, 1., t));
    return m;
  }
  Mat m = wet(vec3(.10, .40, .60), .02, .5);
  float rim = pow(1. - max(0., dot(n, VIEW)), 2.);
  float veins = pow(1. - abs(2. * noise3(loc * 13. + vec3(0, 0, sin(sway) * .3)) - 1.), 5.);
  m.glow = vec3(.05, .48, 1.) * (.09 + .6 * rim + .4 * veins) + vec3(.7, .95, 1.) * rim * rim * .3;
  return m;
}`,s=`${i}
const float TOP = 1.45;
float flash, bend, turn; mat2 aimed;
void pose() {
  float a = uPose.z, u = max(0., a - .25) / .75;
  flash = a <= 0. ? 0. : a < .25 ? .6 * sq(a / .25) : exp(-u * 5.) * (1. - smoothstep(.8, 1., u));
  float wind = a < .20 ? smoothstep(0., .20, a) : a < .25 ? 1. - (a - .20) / .05 : 0.;
  bend = .11 * wind - (a < .25 ? 0. : .17 * exp(-u * 5.) * cos(u * 17.) * (1. - smoothstep(.8, 1., u)));
  turn = uPose.y * 6.283;
  aimed = rot(-uPose.x);
}
vec2 map(vec3 p) {
  loc = p; part = 0.;
  vec2 d = vec2(mound(p, .40, .22), STONE);
  vec3 h = p; h.xy = aimed * h.xy;
  // Three horns of coral curl around the spark; the opening looks at the target
  vec3 q = h; q.xy = rot(PI / 3.) * q.xy;
  float k = sector(q, 3.);
  vec3 t = around(q, 3.);
  float breathe = .012 * sin(turn + k * 2.1);
  float b = bend + breathe;
  vec3 a0 = vec3(.13, 0, .10), a1 = vec3(.315 - b * .4, .03, .42), a2 = vec3(.335 - b, .02, .74), a3 = vec3(.235 - b * 1.5, -.03, 1.01), a4 = vec3(.10 - b * 1.3, -.05, 1.16);
  float horns = smin(horn(t, a0, a1, .125, .088), horn(t, a1, a2, .088, .066), .05);
  horns = smin(horns, horn(t, a2, a3, .066, .045), .04);
  horns = smin(horns, horn(t, a3, a4, .045, .014), .03);
  // Side branches
  vec3 m = vec3(t.x, abs(t.y - .02), t.z);
  horns = smin(horns, horn(m, vec3(.32 - b * .6, .02, .50), vec3(.41 - b * .8, .14, .66), .05, .034), .03);
  horns = min(horns, horn(m, vec3(.41 - b * .8, .14, .66), vec3(.36 - b, .19, .80), .034, .012));
  horns = smin(horns, horn(t, a3, vec3(.36 - b * 1.4, 0., 1.13), .036, .012), .03);
  float ribs = .008 * sin(t.z * 58. + 3. * t.y);
  vec2 e = vec2((horns + ribs * smoothstep(.2, .4, t.z)) * .8, SHELL);
  loc = t; part = clamp((t.z - .15) / 1.0, 0., 1.);
  float stalk = horn(h, vec3(0, 0, .15), vec3(0, 0, .72), .075, .035);
  if (stalk < e.x) { e = vec2(stalk, FLESH); loc = h; }
  vec3 o = h - vec3(.0, 0, .90 + .015 * sin(turn));
  float core = length(o) - .105 - .02 * flash - .012 * sin(o.x * 40. + turn) * sin(o.y * 37.) * sin(o.z * 43. - turn);
  if (core < e.x) { e = vec2(core * .8, LIGHT); loc = o; }
  if (e.x < d.x) d = e; else loc = p;
  return d;
}
Mat material(vec3 p, vec3 n, float id) {
  vec3 violet = vec3(.55, .34, 1.);
  if (id < 1.5) return stone(p, n);
  if (id < 2.5) { Mat m = wet(vec3(.30, .10, .36), .2, .6); m.glow = violet * smoothstep(.3, .7, p.z) * (.18 + .8 * flash); return m; }
  if (id < 5.5) {
    Mat m = wet(vec3(.4, .3, .6), .3, .5);
    float veins = pow(1. - abs(2. * noise3(loc * 17. + sin(turn) * .4) - 1.), 4.);
    m.glow = mix(violet, vec3(.95, .9, 1.), .30 + .5 * veins + .4 * flash) * (.14 + .42 * veins + .04 * sin(turn * 2.) + 1.1 * flash);
    return m;
  }
  Mat m = wet(mix(vec3(.075, .012, .10), vec3(.50, .27, .58), smoothstep(.35, 1., part + .12 * (noise3(loc * 14.) - .5))), .24, .35);
  // Rows of polyps that light up from the bottom to the tips
  float dots = smoothstep(.72, .92, cos(loc.z * 66.) * cos(atan(loc.y, loc.x - .30) * 6.));
  float run = .5 + .5 * sin(part * 14. - turn * 2.);
  m.glow = violet * dots * (.18 + .30 * run + 1. * flash) + violet * smoothstep(.88, 1.04, part) * (.08 + .7 * flash);
  return m;
}`,c=`${i}
const float TOP = 1.05;
const vec3 LIME = vec3(.62, 1., .22), MILK = vec3(.35, 1., .72);
float walk, w1, dying, fold, gone; mat2 face; float front;
void pose() {
  walk = uPose.y; w1 = walk * 6.28318; dying = uPose.z;
  fold = smoothstep(0., .30, dying);
  gone = smoothstep(.22, .98, dying) * 1.08;
  face = rot(-uPose.x);
  front = cos(uPose.x) > -.01 ? 1. : -1.;
}
/** Swing of a foot: x along the way in units of the reach, y lift */
vec2 stepAt(float phase, float stance) {
  phase = fract(phase);
  if (phase < stance) return vec2(1. - 2. * phase / stance, 0.);
  float u = (phase - stance) / (1. - stance);
  return vec2(-1. + 2. * u * u * (3. - 2. * u), sin(u * PI));
}
float leg(vec3 p, vec3 hip, vec3 knee, vec3 foot, float r) {
  // Dying pulls the legs in under the body
  knee = mix(knee, hip + vec3(0, 0, .09), fold * .7); foot = mix(foot, hip * vec3(.35, .35, 1.) + vec3(0, 0, .04), fold * .85);
  return min(horn(p, hip, knee, r, r * .85), horn(p, knee, foot, r * .85, r * .35));
}
`,l=`
float grain(vec3 p) { return clamp((.62 * noise3(p * 11.) + .38 * noise3(p * 27. + 5.) - .22) * 1.8, 0., 1.); }
vec2 map(vec3 p) {
  vec3 w = p;
  p.xy = face * p.xy;
  if (dying > 0.) p = fallen(p);
  vec2 d = beast(p);
  if (dying <= 0.) return d;
  vec3 l = loc; float pt = part;
  if (gone > 0.) d.x = max(d.x, (gone - grain(l)) * .10);
  // Motes of light rise from it
  float t = max(0., dying - .18) / .82;
  if (t > 0.) for (int i = 0; i < 11; i++) {
    float f = float(i), born = .55 * hash1(f + 3.);
    float u = (t - born) / .45;
    if (u < 0. || u > 1.) continue;
    float a = f * 2.4;
    vec3 c = vec3(SIZE.xy * .85 * sqrt(hash1(f + 7.)) * vec2(cos(a), sin(a)), SIZE.z * (.4 + .7 * hash1(f + 11.)));
    c.z += .42 * u * (1. + .5 * hash1(f)); c.x += .05 * sin(u * 7. + f);
    float m = length(p - c) - .030 * sin(PI * min(1., u * 1.1)) * (.6 + .6 * hash1(f + 5.));
    if (m < d.x) { d = vec2(m, LIGHT); l = c; pt = f; }
  }
  loc = l; part = pt;
  return d;
}
Mat material(vec3 p, vec3 n, float id) {
  if (id > 4.5 && id < 5.5) { Mat m = wet(vec3(.3), .5, 0.); m.glow = mix(MILK, LIME, hash1(part)) * .55; return m; }
  Mat m = skin(p, n, id);
  if (dying > 0.) {
    float edge = gone > 0. ? smoothstep(.17, .02, grain(loc) - gone) : 0.;
    m.base = mix(m.base, vec3(.10, .17, .16), fold * .35);
    m.glow = mix(m.glow * (1. - fold * .7), mix(LIME, MILK, .5) * .6, edge * edge);
  }
  return m;
}`,u=`${c}
const vec3 SIZE = vec3(.20, .10, .16);
vec3 fallen(vec3 p) { p.z -= .10 * sin(min(1., dying / .3) * PI); p.xz = rot(.5 * fold) * p.xz; return p; }
vec2 beast(vec3 p) {
  float bob = .012 * sin(w1 * 2.);
  vec3 q = p - vec3(0, .028 * sin(p.x * 13. - w1) * smoothstep(.2, -.2, p.x), .115 + bob);
  // Arched like a prawn; rings overlap towards the tail
  float arch = .045 - 1.5 * sq(q.x + .02) - fold * 2.2 * sq(min(0., q.x));
  vec3 b = vec3(q.x, q.y, q.z - arch);
  float taper = mix(.040, .092, smoothstep(-.24, .06, b.x)) * mix(1., .72, smoothstep(.10, .24, b.x));
  float ringed = .010 * abs(fract(b.x * 15.) - .5) * 2. * smoothstep(.08, .0, b.x);
  float d = (length(vec3(max(0., abs(b.x + .01) - .19), b.y * 1.08, b.z)) - taper - ringed) * .75;
  loc = b; part = 0.;
  vec2 r = vec2(d, SHELL);
  vec3 s = vec3(q.x, abs(q.y), q.z);
  // Tail fan
  vec3 f = s - vec3(-.235, .035, arch - .005);
  f.xy = rot(-.55) * f.xy;
  r = near2(r, vec2(egg(f - vec3(-.045, 0, 0), vec3(.075, .032, .012)), CLAW));
  // Feelers sweep back and forth
  float feel = .05 * sin(w1);
  r = near2(r, vec2(min(horn(s, vec3(.19, .03, .03), vec3(.31, .10 + feel, .12), .013, .008), horn(s, vec3(.31, .10 + feel, .12), vec3(.37, .22 + feel, .10), .008, .005)), LIMB));
  r = near2(r, vec2(ball(s - vec3(.165, .062, .055), .027), EYE));
  float legs = 9.;
  for (int i = 0; i < 4; i++) {
    float k = float(i), x = .12 - .075 * k;
    vec2 st = stepAt(walk * 1. + k * .27 + (p.y > 0. ? 0. : .5), .55);
    legs = min(legs, leg(vec3(p.x, abs(p.y), p.z), vec3(x, .05, .11), vec3(x + .02, .15, .13), vec3(x + .085 * st.x, .185, .008 + .05 * st.y), .017));
  }
  return near2(r, vec2(legs, LIMB));
}
Mat skin(vec3 p, vec3 n, float id) {
  if (id > 6.5 && id < 7.5) { Mat m = wet(vec3(.01), .05, 0.); m.glow = LIME * .10; return m; }
  float band = smoothstep(.30, .70, .5 + .5 * cos(loc.x * 15. * 6.283));
  Mat m = wet(mix(vec3(.55, .045, .030), vec3(.90, .32, .14), id > 6.5 ? .55 : band * .8), .13, .4);
  if (id > 7.5) m.base = mix(m.base, vec3(.35, .04, .07), .35);
  if (id < 6.5) {
    float spots = smoothstep(.019, .011, length(vec2((fract(loc.x * 15. + .5) - .5) / 15., loc.y))) * smoothstep(.0, .3, n.z);
    m.glow = LIME * spots * (.45 + .25 * sin(w1 - loc.x * 20.));
  }
  return m;
}
${l}`,d=`${c}
const vec3 SIZE = vec3(.20, .16, .22);
// It lands on its back
vec3 fallen(vec3 p) { float t = smoothstep(0., .34, dying); p.z -= .17; p.yz = rot(PI * .92 * t) * p.yz; p.z += .17 - .07 * t; p.z -= .22 * sin(t * PI); return p; }
vec2 beast(vec3 p) {
  // Crabs go sideways, with the big claw towards the viewer
  p.y *= front;
  float bob = .014 * cos(w1 * 2.);
  vec3 q = p - vec3(0, 0, .185 + bob);
  q.xz = rot(.05 * sin(w1)) * q.xz;
  float wide = 1. + .25 * smoothstep(-.1, .1, q.y);
  float d = egg(vec3(q.x / wide, q.y, q.z), vec3(.165, .135, .092));
  d = smax(d, -(q.z + .055), .03);
  // Lumps and teeth along the edge
  d -= .012 * smoothstep(.45, .8, cos(q.x * 34.) * cos(q.y * 30.)) * smoothstep(.0, .05, q.z);
  float an = atan(q.y / .135, q.x / .185);
  d -= .014 * smoothstep(.4, 1., cos(an * 14.)) * smoothstep(.05, .0, abs(q.z));
  loc = q; part = 0.;
  vec2 r = vec2(d * .8, SHELL);
  // Eyes on stalks
  vec3 e = vec3(abs(q.x) - .055, q.y - .10, q.z - .05);
  r = near2(r, vec2(horn(e, vec3(0), vec3(.012, .022, .115), .016, .013), LIMB));
  r = near2(r, vec2(ball(e - vec3(.013, .025, .135), .029), EYE));
  // The big claw waves, the small one feeds
  float wave = sin(w1) * .5 + .5;
  vec3 c1 = vec3(.20, .17, .03), c2 = vec3(.13, .26, .02 + .05 * wave);
  r = near2(r, vec2(min(horn(q, vec3(.12, .09, -.01), c1, .036, .042), horn(q, c1, c2, .042, .045)), LIMB));
  vec3 c = q - c2;
  c.xz = rot(.25 - .35 * wave) * c.xz;
  c -= vec3(-.10, .02, .035);
  float palm = egg(c - vec3(.055, 0, -.005), vec3(.085, .052, .068));
  float up_ = horn(c, vec3(.03, 0, .035), vec3(-.115, 0, .050 + .02 * wave), .040, .010), down = horn(c, vec3(.02, 0, -.035), vec3(-.12, 0, -.012), .038, .010);
  r = near2(r, vec2(smin(palm, min(up_, down), .03), CLAW));
  vec3 s1 = vec3(-.19, .17, -.02), s2 = vec3(-.09, .22, -.01 + .03 * sin(w1 * 2.));
  r = near2(r, vec2(min(horn(q, vec3(-.12, .09, -.02), s1, .028, .028), min(horn(q, s1, s2, .032, .024), horn(q, s2, s2 + vec3(.06, .02, .015), .022, .006))), CLAW));
  float legs = 9.;
  float side = p.x > 0. ? 1. : -1.;
  for (int i = 0; i < 3; i++) {
    float k = float(i), y = .055 - .085 * k;
    vec2 st = stepAt(walk + k * .33 + (side > 0. ? 0. : .5), .56);
    vec3 m = vec3(p.x * side, p.y, p.z);
    legs = min(legs, leg(m, vec3(.13, y * .8, .17), vec3(.255 + .03 * st.x * side, y * 1.7, .235 + .03 * st.y), vec3(.315 + .075 * st.x * side, y * 2.3, .006 + .06 * st.y), .030));
  }
  return near2(r, vec2(legs, LIMB));
}
Mat skin(vec3 p, vec3 n, float id) {
  if (id > 6.5 && id < 7.5) { Mat m = wet(vec3(.02, .03, .01), .05, 0.); m.glow = LIME * .40; return m; }
  float g = fbm3(loc * 12.);
  Mat m = wet(mix(vec3(.30, .025, .045), vec3(.78, .15, .09), g), .16, .35);
  if (id < 6.5) {
    float back = length(vec2(abs(loc.x) - .062, loc.y + .015));
    float eyes = smoothstep(.050, .042, back) - smoothstep(.030, .022, back);
    m.base = mix(m.base, vec3(.95, .62, .36), smoothstep(.02, -.04, loc.z) * .8);
    m.glow = LIME * (eyes * .5 + smoothstep(.013, .008, back) * .6) * smoothstep(.2, .5, n.z);
  } else if (id < 8.5) m.base = mix(vec3(.85, .24, .12), vec3(.98, .80, .58), smoothstep(-.02, -.12, loc.x + 1.) + smoothstep(.45, .7, g) * .7);
  else m.base = mix(m.base, vec3(.92, .50, .28), smoothstep(.35, .7, .5 + .5 * sin(p.z * 60.)) * .5);
  return m;
}
${l}`,f=`${c}
const vec3 SIZE = vec3(.34, .26, .42);
// The house comes down with a thud and rolls half over
vec3 fallen(vec3 p) { float t = smoothstep(0., .26, dying); p.z += .07 * t - .05 * sin(clamp((dying - .22) / .14, 0., 1.) * PI); p.z -= .16; p.yz = rot(-.45 * t) * p.yz; p.z += .16; return p; }
vec2 beast(vec3 p) {
  float bob = .012 * cos(w1 * 2.);
  vec3 q = p - vec3(-.05, 0, .27 + bob);
  q.yz = rot(.05 * sin(w1)) * q.yz;
  q.xz = rot(.05 * cos(w1 * 2.)) * q.xz;
  // A whelk: each turn of the spiral smaller and further back
  float d = egg(q, vec3(.27, .255, .245));
  d = smin(d, egg(q - vec3(-.175, .035, .125), vec3(.165, .165, .155)), .035);
  d = smin(d, egg(q - vec3(-.285, .05, .215), vec3(.105, .105, .10)), .025);
  d = smin(d, horn(q, vec3(-.345, .055, .27), vec3(-.415, .06, .335), .055, .012), .02);
  float an = atan(q.y, q.z + .02);
  // Knobs along the shoulder, fine ribs along the turns
  vec3 kn = around(q.yzx, 9.) - vec3(.225, 0, -.015);
  d = smin(d, horn(kn, vec3(-.03, 0, 0), vec3(.055, 0, -.01), .042, .012), .035);
  d += .004 * sin(q.x * 85. + 3. * sin(an)) ;
  d = smax(d, -(egg(q - vec3(.24, 0, -.10), vec3(.13, .17, .13))), .03);
  loc = q; part = 0.;
  vec2 r = vec2(d * .75, SHELL);
  // A garden on the roof
  vec3 g = q - vec3(.03, -.02, .235);
  float sprig = min(horn(g, vec3(0), vec3(.015, .02, .10), .022, .015), min(horn(g, vec3(.05, .05, -.02), vec3(.075, .075, .06), .018, .012), horn(g, vec3(-.03, .06, -.02), vec3(-.045, .09, .075), .018, .012)));
  r = near2(r, vec2(sprig, LIMB + .2));
  float buds = min(ball(g - vec3(.016, .022, .115), .030), min(ball(g - vec3(.078, .078, .073), .025), ball(g - vec3(-.047, .093, .088), .026)));
  r = near2(r, vec2(buds, EYE + .2));
  // What lives in it
  float in_ = 1. - .75 * fold;
  vec3 b = p - vec3(.19 * in_, 0, .16 + bob);
  float body = egg(b, vec3(.13, .115, .10));
  vec3 s = vec3(b.x, abs(b.y), b.z);
  float nod = .02 * sin(w1 * 2.);
  float arms = horn(s, vec3(.05, .08, 0), vec3(.15, .15, .015), .045, .045);
  r = near2(r, vec2(smin(body, arms, .03), LIMB));
  vec3 c = s - vec3(.20, .135, .0 + (b.y > 0. ? nod : -nod));
  c.xy = rot(.35) * c.xy;
  float claw = smin(egg(c, vec3(.105, .075, .088)), min(horn(c, vec3(.05, .02, .03), vec3(.165, -.02, .02), .042, .012), horn(c, vec3(.05, .02, -.035), vec3(.16, -.02, -.025), .042, .012)), .03);
  claw -= .006 * smoothstep(.5, .9, cos(c.x * 60.) * cos(c.y * 55.) * cos(c.z * 50.));
  if (claw * .85 < r.x) { r = vec2(claw * .85, CLAW); loc = c; }
  r = near2(r, vec2(horn(s, vec3(.08, .035, .06), vec3(.135, .05, .16), .018, .015), LIMB));
  r = near2(r, vec2(ball(s - vec3(.14, .052, .18), .030), EYE));
  float legs = 9.;
  vec3 m = vec3(p.x, abs(p.y), p.z);
  for (int i = 0; i < 3; i++) {
    float k = float(i), x = .20 - .16 * k;
    vec2 st = stepAt(walk + k * .33 + (p.y > 0. ? 0. : .5), .62);
    legs = min(legs, leg(m, vec3(x, .12, .15), vec3(x + .05 * st.x, .30, .21 + .03 * st.y), vec3(x + .10 * st.x, .365, .012 + .05 * st.y), .042));
  }
  return near2(r, vec2(legs, LIMB));
}
Mat skin(vec3 p, vec3 n, float id) {
  if (id > 6.5 && id < 7.1) { Mat m = wet(vec3(.02, .03, .01), .05, 0.); m.glow = LIME * .42; return m; }
  if (id > 7.1 && id < 7.5) { Mat m = wet(vec3(.3, .6, .2), .2, .6); m.glow = LIME * (.40 + .12 * sin(w1)); return m; }
  float g = fbm3(loc * 9.);
  if (id < 6.5) {
    // Old shell: bone and rust in bands, stained green below
    float turn_ = loc.x * 13. - loc.z * 7. + 1.6 * noise3(loc * 6.);
    float band = smoothstep(.35, .6, .5 + .5 * sin(turn_ * 2.2));
    Mat m = wet(mix(vec3(.58, .50, .40), vec3(.21, .085, .055), band) * (.55 + .8 * g), .28, .2);
    m.base = mix(m.base, vec3(.05, .16, .12), smoothstep(.0, -.2, loc.z + .1 * (g - .5)) * .85);
    vec3 b = loc * 13.; vec3 i = floor(b);
    float cup = length(fract(b) - .5 - .25 * (vec3(hash3(i), hash3(i + 3.), hash3(i + 7.)) - .5));
    float on = step(.80, hash3(i + 19.));
    m.base = mix(m.base, vec3(.75, .74, .66), on * smoothstep(.42, .34, cup));
    m.base = mix(m.base, vec3(.02), on * smoothstep(.17, .12, cup));
    float line = smoothstep(.10, .04, abs(sin(turn_ * 1.1))) * smoothstep(.45, .6, noise3(loc * 5. + 9.));
    m.glow = MILK * line * .16;
    return m;
  }
  Mat m = wet(mix(vec3(.26, .02, .045), vec3(.72, .13, .08), g), .16, .35);
  if (id < 8.5) m.base = mix(m.base, vec3(.95, .55, .32), smoothstep(.06, .15, loc.x) * .8);
  else m.base = mix(m.base, vec3(.92, .45, .25), smoothstep(.4, .7, .5 + .5 * sin(p.z * 50.)) * .45);
  return m;
}
${l}`,p=new n(`
const float TOP = .9;
const vec3 KEY = vec3(.86, 1.00, 1.14), FILL = vec3(.16, .26, .33);
vec3 studio(vec3 r, float rough) {
  float k = mix(.03, .5, rough);
  float moon = smoothstep(.93 - k, .93 + k, dot(r, normalize(vec3(-.66, -.30, .70))));
  return mix(vec3(.04, .10, .10), vec3(.12, .20, .27), smoothstep(-.3, .8, r.z)) + vec3(2.2, 2.5, 2.7) * moon;
}
/** Wet hollows in the weed */
float pool(vec2 p, vec4 s) {
  float d = smoothstep(.60, .74, fbm(p * .85 + 40.));
  return d * smoothstep(-.10, -.40, s.a) * smoothstep(-.05, -.3, s.g) * smoothstep(-.1, -.4, s.b) * smoothstep(-.1, -.4, s.r);
}
float ripples(vec2 p) {
  vec2 q = p + .35 * vec2(noise(p * .9), noise(p * .9 + 7.));
  float w = sin(q.y * 26. + q.x * 7. + 2.6 * noise(p * 1.7));
  return w * .5 + .5;
}
/** Noise without the finest grain, which would glitter in wet light */
float soft(vec2 p) { return .62 * noise(p) + .38 * noise(mat2(1.6, 1.2, -1.2, 1.6) * p + 3.); }
/** Round stones of mixed size: height of the stone, a number for each */
vec2 pebbles(vec2 p, float size, float amount) {
  vec3 c = cells(p * size);
  float on = step(1. - amount, c.z);
  return vec2(on * sqrt(max(0., 1. - sq(c.x / (.34 + .16 * fract(c.z * 17.))))), c.z);
}
`,`
float land(vec2 p) {
  vec4 s = shapes(p);
  vec4 a = art(p);
  float big = fbm(p * .45);
  // Mats of weed over uneven ground
  float weed = soft(p * 2.3 + 1.6 * noise(p * 1.1));
  float h = .16 * (big - .5) + .040 * weed + .006 * noise(p * 11.);
  float wetness = pool(p, s);
  h = mix(h, -.035, wetness);
  vec2 stones = pebbles(p, 4.6, .24 * smoothstep(.50, .66, fbm(p * .6 + 66.)));
  h += .040 * stones.x * (1. - wetness * .5);
  // Path: the sand the tide has smoothed
  float d = s.a + .05 * (noise(p * 6.) - .5);
  float sand = smoothstep(-.10, .06, d);
  h = mix(h, -.030 + .016 * ripples(p) * smoothstep(.0, .2, d) + .02 * (fbm(p * 1.3) - .5), sand);
  // Shingle where weed and sand meet
  vec2 edge = pebbles(p + 9., 8., .8);
  h += .035 * edge.x * smoothstep(.13, .05, abs(d + .02));
  h += .030 * a.r + .02 * a.g;
  // Pool
  float w = s.r;
  h = mix(h, h * .4 - .02, smoothstep(-.35, -.05, w));
  float bank = pebbles(p + 4., 4.2, .75).x;
  h += .06 * bank * smoothstep(.16, .04, abs(w + .06));
  h = mix(h, -.06 - .30 * smoothstep(0., .9, w) + .05 * fbm(p * 2.5) + .03 * bank * smoothstep(.5, .1, w), smoothstep(-.02, .14, w));
  // A wreck: plates that lap over each other, eaten at the edge
  float m = s.b + .045 * (noise(p * 7.) - .5) + .02;
  vec2 g = p * vec2(1., 1.); 
  float lap = fract(p.x * .5 + .21) * .5 + fract(p.y * .5 + .13) * .5;
  vec2 k = abs(fract(p * .5 + vec2(.21, .13)) - .5);
  float plate = .035 + .045 * lap + .012 * (fbm(p * 5.) - .5);
  vec2 rv = abs(fract(p * vec2(4., 4.)) - .5);
  float seamed = min(abs(k.x - .47), abs(k.y - .47));
  plate += .016 * smoothstep(.20, .12, length(rv)) * smoothstep(.055, .045, seamed);
  float drift = smoothstep(.45, .75, fbm(p * 1.6 + 60.));
  plate = mix(plate, .05 + .02 * ripples(p), drift * .8);
  h = mix(h, plate, smoothstep(.0, .035, m));
  // Rocks with a crown of growth
  float r = s.g + .10 * (noise(p * 4.5) - .5) + .02;
  float peak = smoothstep(-.03, .45, r);
  float crag = abs(noise(p * 3.3 + 5.) - .5) * 1.5 + .5 * abs(noise(p * 7.) - .5) * 2.;
  float rock = (.20 + .62 * noise(p * 1.9 + 30.) + .15 * crag) * pow(peak, .62) + .02 * fbm(p * 14.);
  h = mix(h, max(h, rock), smoothstep(-.03, .02, r));
  h += a.b * .05 * step(-.4, s.g);
  return h;
}`,`
Mat surface(vec2 p, vec3 n, float h, vec4 s) {
  vec4 a = art(p);
  float big = fbm(p * .4 + 3.), mid = fbm(p * 2.1), fine = fbm(p * 8.);
  float weed = soft(p * 2.3 + 1.6 * noise(p * 1.1));
  // Weed: black-green in the folds, olive and wine-red where it lies high
  vec3 c = mix(vec3(.004, .012, .015), vec3(.013, .056, .048), smoothstep(.25, .75, weed));
  c = mix(c, vec3(.070, .016, .030), smoothstep(.52, .68, fbm(p * .9 + 14.)) * smoothstep(.3, .7, weed) * .85);
  c = mix(c, vec3(.075, .085, .025), smoothstep(.62, .75, fbm(p * 1.3 + 50.)) * .6);
  c *= .42 + .8 * fine;
  Mat m = Mat(c, .62 + .2 * fine, 0., vec3(0));
  vec2 stones = pebbles(p, 4.6, .24 * smoothstep(.50, .66, fbm(p * .6 + 66.)));
  m.base = mix(m.base, mix(vec3(.025, .035, .042), vec3(.085, .075, .075), fract(stones.y * 31.)), smoothstep(.05, .2, stones.x));
  float wetness = pool(p, s);
  float still = smoothstep(.55, .8, wetness);
  m.base = mix(m.base, vec3(.006, .022, .028), still); m.rough = mix(m.rough, .04, still);
  m.base *= 1. - .45 * smoothstep(.0, .4, wetness) * (1. - still);

  float d = s.a + .05 * (noise(p * 6.) - .5);
  float sand = smoothstep(-.10, .06, d);
  float rip = ripples(p);
  vec3 dune = mix(vec3(.100, .086, .066), vec3(.235, .195, .140), .25 + .5 * rip * smoothstep(.0, .2, d) + .4 * (mid - .3));
  dune *= .85 + .3 * noise(p * 60.);
  dune = mix(dune, vec3(.045, .055, .055), smoothstep(.12, -.05, d) * .7);
  m.base = mix(m.base, dune, sand); m.rough = mix(m.rough, .55 - .2 * (1. - rip), sand);
  vec2 edge = pebbles(p + 9., 8., .8);
  float line = smoothstep(.13, .05, abs(d + .02)) * smoothstep(.05, .25, edge.x);
  vec3 shingle = mix(vec3(.05, .06, .07), vec3(.24, .21, .18), fract(edge.y * 23.));
  shingle = mix(shingle, vec3(.33, .13, .10), step(.88, fract(edge.y * 57.)));
  m.base = mix(m.base, shingle, line); m.rough = mix(m.rough, .25, line);
  // Shells and starfish that were drawn by hand
  m.base = mix(m.base, vec3(.42, .36, .30) * (.6 + .6 * a.r), smoothstep(.1, .4, a.r));
  m.base = mix(m.base, vec3(.40, .085, .045) * (.5 + .7 * a.g), smoothstep(.1, .4, a.g)); m.rough = mix(m.rough, .3, max(a.r, a.g));

  float w = s.r;
  float under = smoothstep(-.10, .10, w);
  float bank = pebbles(p + 4., 4.2, .75).x;
  m.base = mix(m.base, mix(vec3(.030, .055, .055), vec3(.075, .12, .11), bank) * (.6 + .7 * fine), under);
  m.rough = mix(m.rough, .5, under);
  float reef = smoothstep(.55, .8, noise(p * 4.3 + 80.)) * smoothstep(.12, .4, w);
  m.base = mix(m.base, vec3(.20, .04, .09), reef);
  m.glow += vec3(.04, .55, .50) * reef * smoothstep(.16, .06, cells(p * 9.).x) * .35;

  float q = smoothstep(.0, .035, s.b + .045 * (noise(p * 7.) - .5) + .02);
  float drift = smoothstep(.45, .75, fbm(p * 1.6 + 60.));
  vec2 k = abs(fract(p * .5 + vec2(.21, .13)) - .5);
  float seam = smoothstep(.016, .006, min(abs(k.x - .497), abs(k.y - .497)));
  float rust = smoothstep(.40, .62, fbm(p * 2.8 + 70.));
  vec3 hull = mix(vec3(.10, .24, .22), vec3(.28, .12, .055), rust) * (.6 + .8 * fine);
  vec3 bare = vec3(.55, .42, .32);
  float worn = smoothstep(.60, .78, fbm(p * vec2(9., 3.) + 7.)) * (1. - rust);
  hull = mix(hull, bare, worn * .6);
  hull *= 1. - .8 * seam;
  m.base = mix(m.base, mix(hull, dune, drift * .75), q);
  m.metal = q * (1. - drift) * mix(.75, .25, rust); m.rough = mix(m.rough, .32 + .3 * rust, q);

  float r = s.g + .10 * (noise(p * 4.5) - .5) + .02;
  float on = smoothstep(-.03, .02, r) * smoothstep(.04, .10, h);
  if (on > 0.) {
    vec3 basalt = mix(vec3(.018, .024, .030), vec3(.075, .085, .092), fbm(p * 6.));
    // Mussels low down, corals on the crown
    vec3 mus = cells(p * 9.);
    basalt = mix(basalt, vec3(.03, .045, .085) * (1.4 - mus.x), smoothstep(.30, .16, h) * step(.35, mus.z));
    float crown = smoothstep(.20, .34, h + .20 * (noise(p * 5.) - .5)) * smoothstep(.15, .6, n.z);
    float kind = smoothstep(.40, .56, noise(p * .37 + 12.));
    vec3 polyp = cells(p * 11.);
    vec3 coral = mix(vec3(.05, .27, .22), vec3(.50, .075, .095), kind);
    basalt = mix(basalt, coral * (1.35 - 1.6 * polyp.x), crown);
    m = Mat(mix(m.base, basalt, on), mix(m.rough, .3, on), 0., m.glow * (1. - on));
    vec3 light = mix(vec3(.10, .95, .72), vec3(1., .30, .34), kind);
    m.glow += light * crown * on * smoothstep(.20, .06, polyp.x) * step(.35, polyp.z) * .5;
  }
  // Plankton caught in the weed, thick in some places and gone in others
  vec3 dot_ = cells(p * 7.);
  float spark = smoothstep(.085, .02, dot_.x) * step(.55, dot_.z) * smoothstep(.56, .74, fbm(p * .7 + 90.));
  m.glow += mix(vec3(.08, .85, .75), vec3(.55, 1., .25), step(.85, dot_.z)) * spark * (1. - sand) * (1. - on) * (1. - q) * (1. - under) * .5;
  // The line where the sea last touched the pool
  float tide = smoothstep(.026, .0, abs(w + .17 + .05 * (noise(p * 5.) - .5)));
  m.glow += vec3(.05, .60, .62) * tide * smoothstep(.45, .65, noise(p * 9.)) * .30;
  m.glow += vec3(.30, 1., .55) * a.b * .55;
  return m;
}`);function m(e,{area:t,shapes:n,random:r}){let{water:i,rock:a,metal:o,path:s}=n,c=(e,t)=>e+(t-e)*r(),l=()=>[t.x+r()*t.w,t.y+r()*t.h],u=(e,t,n)=>a.depth(e,t)<-n&&o.depth(e,t)<-n&&i.depth(e,t)<-n;e.lineCap=`round`;for(let t=0;t<34;t++){let[t,n]=l();if(!u(t,n,.2)||s.depth(t,n)>-.2)continue;let i=c(.1,.19),a=r()*7;for(let r=0;r<5;r++){let o=a+r/5*Math.PI*2,s=c(-.25,.25);for(let r=0;r<14;r++){let a=r/13,c=o+s*a;e.fillStyle=`rgb(0 ${200-a*60+r%2*40} 0)`,e.beginPath(),e.arc(t+Math.cos(c)*i*a,n+Math.sin(c)*i*a,i*(.27-.2*a),0,7),e.fill()}}}for(let t=0;t<190;t++){let[t,n]=l();if(!u(t,n,.08))continue;let i=s.depth(t,n)>0;if(i&&r()<.35)continue;let a=c(.035,i?.06:.085);e.save(),e.translate(t,n),e.rotate(r()*7);for(let t=0;t<=8;t++){let n=-.95+t/8*1.9;e.strokeStyle=t%2?`rgb(235 0 0)`:`rgb(120 0 0)`,e.lineWidth=a*.3,e.beginPath(),e.moveTo(0,0),e.lineTo(Math.cos(n)*a,Math.sin(n)*a),e.stroke()}e.restore()}for(let t=0;t<60;t++){let[t,n]=l();if(!u(t,n,.5)||s.depth(t,n)>-.45)continue;let i=5+Math.floor(r()*5);for(let a=0;a<i;a++){let o=a/i*Math.PI*2+r(),s=t,l=n,u=5+Math.floor(r()*7);for(let t=0;t<u;t++){o+=c(-.45,.45);let n=s+Math.cos(o)*.05,r=l+Math.sin(o)*.05;e.strokeStyle=`rgb(0 0 ${150*(1-t/u)})`,e.lineWidth=.014,e.beginPath(),e.moveTo(s,l),e.lineTo(n,r),e.stroke(),s=n,l=r}e.fillStyle=`rgb(0 0 255)`,e.beginPath(),e.arc(s,l,c(.012,.024),0,7),e.fill()}}}function h({tiles:e,brush:t,color:n,random:r}){let i=(e,t)=>e+(t-e)*r(),a=e(`brush`),o=[];for(let{x:e,y:t}of a){for(let n=0;n<84;n++){let n=e+i(-.75,.75),s=t+i(-.7,.8),c=0;for(let e of a)c+=Math.max(0,1-((e.x-n)**2+(e.y-s)**2)/.95)**2;let l=c+.16*Math.sin(n*4.7-s*2.6)+.12*Math.sin(s*6.1+n*3.4);if(l<.36)continue;let u=.55+.5*Math.sin(n*.8+s*1.1);o.push({x:n,y:s,long:i(.3,.62)*Math.min(1,.4+l*.6),way:u+i(-.55,.55),tone:r()})}let s=n.createRadialGradient(e+.08,t+.12,.1,e+.08,t+.12,.85);s.addColorStop(0,`rgb(0 4 8 / 0.5)`),s.addColorStop(1,`rgb(0 4 8 / 0)`),n.fillStyle=s,n.fillRect(e-1,t-1,2.2,2.2)}o.sort((e,t)=>e.y-t.y);for(let e of o){let n=e.x+e.way*.1,r=e.y-e.long*.75,i=e.x+e.way*e.long*.75,a=e.y-e.long*(.8-.35*Math.abs(e.way)),o=.022+.018*e.tone,s=t.createLinearGradient(e.x,e.y,i,a),c=e.tone>.8,l=c?340:150+e.tone*34,u=c?30:26+e.tone*24;s.addColorStop(0,`hsl(${l+16} 60% 6%)`),s.addColorStop(.5,`hsl(${l} ${c?50:46}% ${u*.72}%)`),s.addColorStop(1,`hsl(${l-14} ${c?62:52}% ${u*1.35}%)`),t.beginPath(),t.moveTo(e.x-o,e.y),t.quadraticCurveTo(n-o,r,i,a),t.quadraticCurveTo(n+o*1.2,r+o,e.x+o,e.y),t.fillStyle=s,t.fill(),t.beginPath(),t.moveTo(e.x,e.y-e.long*.2),t.quadraticCurveTo(n-o*.7,r,i,a),t.strokeStyle=`hsl(${l-20} 70% ${u*1.7}% / 0.55)`,t.lineWidth=.008,t.stroke(),!c&&e.tone>.66&&(t.beginPath(),t.arc(i,a,.017,0,7),t.fillStyle=`#c9ff9a`,t.fill())}}var g={fire:new t(a),water:new t(o),electric:new t(s)},_={runner:new t(u),walker:new t(d),tank:new t(f)},v={id:`lowtide`,name:`Low Tide`,by:`Opus 5.6`,idea:`A reef at night, laid bare by the tide, where everything is alive and makes its own light.`,terrain:{paint:function(t){let n=e(t,1.3);m(n,t),p.paint(t,n.canvas),h(t)},water:{deep:[3,24,34],light:[62,206,214],web:.42,rim:.5},ambient:[1,1,1],vignette:.6},towers:{draw:(e,{kind:t,aim:n,idle:i,attack:a},o)=>g[t].draw(e,r.tower,[n,i,a],o),muzzle:{fire:{reach:.4,height:.88},water:{reach:.12,height:1},electric:{reach:.05,height:.92}}},enemies:{draw:(e,{kind:t,facing:n,walk:i,death:a},o)=>_[t].draw(e,r.enemy,[n,i,a],o),stride:{runner:.31,walker:.27,tank:.32},top:{runner:.32,walker:.42,tank:.62}}};export{v as default};