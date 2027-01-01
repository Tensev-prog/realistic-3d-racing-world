(() => {
'use strict';

/* =====================================================================
   1. CONFIGURATION — CARS, PAINTS, TIME OF DAY, WEATHER
   ===================================================================== */
const CARS = [
  {
    id: 'gt3', name: 'APEX 992 GT3 CUP', cls: 'GT3 945 • RWD', engine: 'v10', drivetrain: 'RWD',
    maxSpeed: 104, accel: 38, brake: 50, handling: 2.86, grip: 11.9, driftGrip: 3.15,
    throttleResp: 7.2, brakeResp: 6.4, steerRate: 7.0, centerRate: 9.6, highSpeedSteer: 0.48,
    driftStability: 0.70, boostPower: 1.54, boostTopMul: 1.19, turboBoost: 0.06,
    gears: [0, 23, 39, 55, 72, 88, 107], redline: 9000,
    style: { length: 4.62, width: 2.06, roofH: 1.24, hoodLen: 1.48, cabStart: -0.95, cabEnd: 0.85, wing: 'gt', tail: 'evbar', head: 'gt3', splitter: true, ev: false, gt3: true },
    defaultPaint: 6, defaultWheel: 0, defaultSpoiler: 0, defaultLivery: 1,
    statSpd: 374, statAcc: '2.4s', statHnd: '9.8'
  },
  {
    id: 'gtr', name: 'KAZE GT-R R36', cls: 'S1 892 • AWD', engine: 'v6', drivetrain: 'AWD',
    maxSpeed: 96, accel: 34, brake: 43, handling: 2.55, grip: 10.8, driftGrip: 3.3,
    throttleResp: 5.8, brakeResp: 5.4, steerRate: 6.2, centerRate: 8.8, highSpeedSteer: 0.44,
    driftStability: 0.72, boostPower: 1.56, boostTopMul: 1.20, turboBoost: 0.16,
    gears: [0, 22, 37, 52, 68, 84, 99], redline: 8200,
    style: { length: 4.65, width: 1.98, roofH: 1.32, hoodLen: 1.55, cabStart: -0.95, cabEnd: 0.75, wing: 'gt', tail: 'quad', head: 'sharp', splitter: true, ev: false },
    defaultPaint: 0, defaultWheel: 1, defaultSpoiler: 1, defaultLivery: 0,
    statSpd: 346, statAcc: '2.6s', statHnd: '9.2'
  },
  {
    id: 'solaris', name: 'SOLARIS V10 APEX', cls: 'S2 965 • AWD', engine: 'v10', drivetrain: 'AWD',
    maxSpeed: 108, accel: 39, brake: 48, handling: 2.76, grip: 11.6, driftGrip: 3.6,
    throttleResp: 6.6, brakeResp: 6.0, steerRate: 6.8, centerRate: 9.4, highSpeedSteer: 0.46,
    driftStability: 0.68, boostPower: 1.52, boostTopMul: 1.19, turboBoost: 0.08,
    gears: [0, 24, 41, 58, 75, 92, 111], redline: 9200,
    style: { length: 4.58, width: 2.04, roofH: 1.15, hoodLen: 1.35, cabStart: -0.65, cabEnd: 1.05, wing: 'low', tail: 'blade', head: 'wedge', splitter: true, ev: false },
    defaultPaint: 1, defaultWheel: 0, defaultSpoiler: 2, defaultLivery: 0,
    statSpd: 389, statAcc: '2.3s', statHnd: '9.6'
  },
  {
    id: 'rx9', name: 'TOUGE RX-9', cls: 'A 810 • RWD', engine: 'rotary', drivetrain: 'RWD',
    maxSpeed: 91, accel: 30, brake: 40, handling: 2.68, grip: 9.4, driftGrip: 2.65,
    throttleResp: 5.4, brakeResp: 5.0, steerRate: 6.4, centerRate: 8.2, highSpeedSteer: 0.48,
    driftStability: 0.56, boostPower: 1.58, boostTopMul: 1.21, turboBoost: 0.22,
    gears: [0, 21, 35, 50, 66, 82, 95], redline: 9500,
    style: { length: 4.46, width: 1.92, roofH: 1.24, hoodLen: 1.65, cabStart: -1.15, cabEnd: 0.62, wing: 'gt_tall', tail: 'bar', head: 'slit', splitter: true, ev: false },
    defaultPaint: 5, defaultWheel: 3, defaultSpoiler: 1, defaultLivery: 0,
    statSpd: 328, statAcc: '3.0s', statHnd: '9.0'
  },
  {
    id: 'voltx', name: 'VOLT-X HYPER', cls: 'X 998 • EV', engine: 'ev', drivetrain: 'EV',
    maxSpeed: 113, accel: 46, brake: 50, handling: 2.70, grip: 12.0, driftGrip: 3.7,
    throttleResp: 9.5, brakeResp: 6.4, steerRate: 6.5, centerRate: 9.6, highSpeedSteer: 0.43,
    driftStability: 0.78, boostPower: 1.48, boostTopMul: 1.18, turboBoost: 0.0,
    gears: [0, 116], redline: 18000,
    style: { length: 4.72, width: 2.02, roofH: 1.20, hoodLen: 1.40, cabStart: -0.85, cabEnd: 0.95, wing: 'duck', tail: 'evbar', head: 'evbar', splitter: true, ev: true },
    defaultPaint: 2, defaultWheel: 2, defaultSpoiler: 2, defaultLivery: 0,
    statSpd: 407, statAcc: '1.9s', statHnd: '9.4'
  }
];

const WHEEL_STYLES = ['Y-SPOKE', '5-SPOKE', 'TURBO', 'DRIFT'];
const SPOILER_STYLES = ['SWAN-NECK', 'STREET GT', 'LIP', 'NONE'];
const CAM_NAMES = ['CHASE CAM', 'ACTION CAM', 'FRONT CAM', 'REAR CAM', 'SIDE CAM', 'COCKPIT CAM'];

const PAINTS = [
  { name: 'Bayside Blue', hex: '#1462e8', rgb: [0.08, 0.38, 0.91] },
  { name: 'Sunset Orange', hex: '#ff521b', rgb: [0.98, 0.32, 0.10] },
  { name: 'Fuji Pearl', hex: '#f2f4f8', rgb: [0.93, 0.94, 0.96] },
  { name: 'Sakura Rose', hex: '#f2578a', rgb: [0.95, 0.34, 0.54] },
  { name: 'Midnight Jade', hex: '#0d7a6e', rgb: [0.05, 0.48, 0.43] },
  { name: 'Solar Gold', hex: '#f5b718', rgb: [0.96, 0.72, 0.09] },
  { name: 'Crimson Track', hex: '#c8142b', rgb: [0.78, 0.08, 0.17] },
  { name: 'Obsidian', hex: '#1a1e28', rgb: [0.10, 0.12, 0.16] }
];

const TOD_PRESETS = {
  golden: {
    label: 'GOLDEN', sunDir: normalize3([-0.74, 0.21, -0.64]),
    sunColor: [1.0, 0.66, 0.30], skyTop: [0.09, 0.21, 0.54], skyHorizon: [1.0, 0.49, 0.24],
    groundAmbient: [0.24, 0.19, 0.20], fogColor: [0.86, 0.48, 0.32], fogDensity: 0.00068,
    night: 0.24, exposure: 0.96
  },
  day: {
    label: 'MIDDAY', sunDir: normalize3([0.5717, 0.3600, -0.7372]),
    sunColor: [1.0, 0.95, 0.85], skyTop: [0.10, 0.42, 0.88], skyHorizon: [0.64, 0.84, 0.98],
    groundAmbient: [0.30, 0.34, 0.36], fogColor: [0.58, 0.78, 0.94], fogDensity: 0.00050,
    night: 0.0, exposure: 0.98
  },
  night: {
    label: 'MIDNIGHT', sunDir: normalize3([-0.42, 0.52, -0.74]),
    sunColor: [0.46, 0.58, 0.90], skyTop: [0.015, 0.03, 0.10], skyHorizon: [0.07, 0.10, 0.24],
    groundAmbient: [0.07, 0.09, 0.15], fogColor: [0.06, 0.08, 0.17], fogDensity: 0.00098,
    night: 1.0, exposure: 1.18
  },
  dawn: {
    label: 'DAWN', sunDir: normalize3([0.78, 0.18, -0.60]),
    sunColor: [1.0, 0.68, 0.56], skyTop: [0.14, 0.24, 0.56], skyHorizon: [0.98, 0.62, 0.58],
    groundAmbient: [0.22, 0.21, 0.26], fogColor: [0.80, 0.58, 0.62], fogDensity: 0.00077,
    night: 0.32, exposure: 1.04
  }
};

const TOD_ORDER = ['golden', 'day', 'night', 'dawn'];
const WEATHER_ORDER = ['clear', 'rain', 'sakura'];

/* =====================================================================
   2. MATH UTILITIES
   ===================================================================== */
function v3(x=0, y=0, z=0) { return [x, y, z]; }
function add3(a, b) { return [a[0]+b[0], a[1]+b[1], a[2]+b[2]]; }
function sub3(a, b) { return [a[0]-b[0], a[1]-b[1], a[2]-b[2]]; }
function scale3(a, s) { return [a[0]*s, a[1]*s, a[2]*s]; }
function dot3(a, b) { return a[0]*b[0] + a[1]*b[1] + a[2]*b[2]; }
function cross3(a, b) {
  return [a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0]];
}
function len3(a) { return Math.hypot(a[0], a[1], a[2]); }
function normalize3(a) {
  const l = Math.hypot(a[0], a[1], a[2]) || 1;
  return [a[0]/l, a[1]/l, a[2]/l];
}
function lerp(a, b, t) { return a + (b - a) * t; }
function lerp3(a, b, t) { return [lerp(a[0],b[0],t), lerp(a[1],b[1],t), lerp(a[2],b[2],t)]; }
function clamp(v, lo, hi) { return v < lo ? lo : (v > hi ? hi : v); }
function smoothstep(e0, e1, x) {
  const t = clamp((x - e0) / (e1 - e0), 0, 1);
  return t * t * (3 - 2 * t);
}
function wrapAngle(a) {
  while (a > Math.PI) a -= Math.PI * 2;
  while (a < -Math.PI) a += Math.PI * 2;
  return a;
}

function mat4Identity() {
  const m = new Float32Array(16);
  m[0]=1; m[5]=1; m[10]=1; m[15]=1;
  return m;
}
function mat4Multiply(a, b, out) {
  const r = out || new Float32Array(16);
  const a00=a[0],a01=a[1],a02=a[2],a03=a[3], a10=a[4],a11=a[5],a12=a[6],a13=a[7],
        a20=a[8],a21=a[9],a22=a[10],a23=a[11], a30=a[12],a31=a[13],a32=a[14],a33=a[15];
  for (let i=0; i<4; i++) {
    const b0=b[i*4], b1=b[i*4+1], b2=b[i*4+2], b3=b[i*4+3];
    r[i*4]   = b0*a00 + b1*a10 + b2*a20 + b3*a30;
    r[i*4+1] = b0*a01 + b1*a11 + b2*a21 + b3*a31;
    r[i*4+2] = b0*a02 + b1*a12 + b2*a22 + b3*a32;
    r[i*4+3] = b0*a03 + b1*a13 + b2*a23 + b3*a33;
  }
  return r;
}
function mat4Perspective(fovRad, aspect, near, far) {
  const f = 1.0 / Math.tan(fovRad * 0.5);
  const nf = 1.0 / (near - far);
  const m = new Float32Array(16);
  m[0] = f / aspect;
  m[5] = f;
  m[10] = (far + near) * nf;
  m[11] = -1;
  m[14] = (2 * far * near) * nf;
  return m;
}
function mat4LookAt(eye, target, up) {
  const z = normalize3(sub3(eye, target));
  const x = normalize3(cross3(up, z));
  const y = cross3(z, x);
  const m = new Float32Array(16);
  m[0]=x[0]; m[4]=x[1]; m[8]=x[2];   m[12]=-dot3(x, eye);
  m[1]=y[0]; m[5]=y[1]; m[9]=y[2];   m[13]=-dot3(y, eye);
  m[2]=z[0]; m[6]=z[1]; m[10]=z[2];  m[14]=-dot3(z, eye);
  m[15]=1;
  return m;
}
function mat4FromTRS(pos, yaw, pitch, roll, sx=1, sy=1, sz=1) {
  // Right-handed basis: local +Z = forward, +Y = up, +X = left
  const cy=Math.cos(yaw), syw=Math.sin(yaw);
  const cp=Math.cos(pitch), sp=Math.sin(pitch);
  const cr=Math.cos(roll), sr=Math.sin(roll);
  // R = Ry(yaw) * Rx(pitch) * Rz(roll)
  const r00 = (cy*cr + syw*sp*sr) * sx;
  const r01 = (cp*sr) * sx;
  const r02 = (-syw*cr + cy*sp*sr) * sx;
  const r10 = (-cy*sr + syw*sp*cr) * sy;
  const r11 = (cp*cr) * sy;
  const r12 = (syw*sr + cy*sp*cr) * sy;
  const r20 = (syw*cp) * sz;
  const r21 = (-sp) * sz;
  const r22 = (cy*cp) * sz;
  const m = new Float32Array(16);
  m[0]=r00; m[1]=r01; m[2]=r02; m[3]=0;
  m[4]=r10; m[5]=r11; m[6]=r12; m[7]=0;
  m[8]=r20; m[9]=r21; m[10]=r22; m[11]=0;
  m[12]=pos[0]; m[13]=pos[1]; m[14]=pos[2]; m[15]=1;
  return m;
}
function mat4TranslateRotate(pos, yaw, pitch, roll) {
  return mat4FromTRS(pos, yaw, pitch, roll, 1, 1, 1);
}
function mat4MulPoint(m, p) {
  return [
    m[0]*p[0] + m[4]*p[1] + m[8]*p[2] + m[12],
    m[1]*p[0] + m[5]*p[1] + m[9]*p[2] + m[13],
    m[2]*p[0] + m[6]*p[1] + m[10]*p[2] + m[14]
  ];
}
function mat4MulDir(m, d) {
  return [
    m[0]*d[0] + m[4]*d[1] + m[8]*d[2],
    m[1]*d[0] + m[5]*d[1] + m[9]*d[2],
    m[2]*d[0] + m[6]*d[1] + m[10]*d[2]
  ];
}

// Fast deterministic PRNG for world decoration
function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = a + 0x6D2B79F5 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}

/* =====================================================================
   3. TRACK GENERATOR — JAPAN FESTIVAL / COAST / SHUTO / SAKURA TOUGE
   ===================================================================== */
const CONTROL_POINTS = [
  // [x, y, z, halfWidth, biome] (0=festival, 1=coast, 2=city, 3=sakura, 4=touge)
  [0,  0.0, 0, 10.5, 0], // Festival Start/Finish Straight
  [0,  0.0, 256, 10.0, 0],
  [67,  1.2, 496,  9.5, 1], // Sweep onto Coastal Bridge
  [232,  3.6, 664,  9.0, 1],
  [472,  4.2, 712,  9.0, 1], // Coastal Ocean Overlook
  [688,  3.0, 624,  9.5, 2], // Shuto Expressway Entry
  [808,  2.5, 408, 10.0, 2], // Tokyo Skyline High-Speed Straight
  [816,  2.0, 120, 10.0, 2],
  [768,  4.0, -176,  9.2, 2],
  [632, 11.5, -416,  8.5, 3], // Climb into Sakura Touge
  [424, 22.0, -544,  7.8, 3], // Torii Gate Alley
  [200, 30.5, -504,  7.6, 4], // Mountain Hairpin Approach
  [13, 35.0, -656,  7.8, 4], // Peak Mt. Fuji Overlook Hairpin
  [-200, 31.0, -592,  7.6, 4], // Dramatic Downhill Touge S
  [-336, 22.0, -392,  8.0, 3], // Sakura Tunnel Sweeper
  [-312, 12.0, -184,  8.5, 3],
  [-200,  4.2, -72,  9.2, 0], // Fast Chicane onto Festival Straight
  [-72,  0.5, -152,  9.8, 0]
];

const BIOME_NAMES = [
  'FESTIVAL STRAIGHT',
  'BAYSIDE BRIDGE',
  'SHUTO EXPRESSWAY',
  'SAKURA AVENUE',
  'FUJI TOUGE PASS'
];

function catmullRom(p0, p1, p2, p3, t) {
  const t2 = t*t, t3 = t2*t;
  return 0.5 * (
    (2*p1) +
    (-p0 + p2)*t +
    (2*p0 - 5*p1 + 4*p2 - p3)*t2 +
    (-p0 + 3*p1 - 3*p2 + p3)*t3
  );
}

function buildTrack() {
  const nCtrl = CONTROL_POINTS.length;
  const dense = [];
  const subSteps = 60;
  for (let i = 0; i < nCtrl; i++) {
    const p0 = CONTROL_POINTS[(i - 1 + nCtrl) % nCtrl];
    const p1 = CONTROL_POINTS[i];
    const p2 = CONTROL_POINTS[(i + 1) % nCtrl];
    const p3 = CONTROL_POINTS[(i + 2) % nCtrl];
    for (let s = 0; s < subSteps; s++) {
      const t = s / subSteps;
      dense.push({
        pos: [
          catmullRom(p0[0], p1[0], p2[0], p3[0], t),
          catmullRom(p0[1], p1[1], p2[1], p3[1], t),
          catmullRom(p0[2], p1[2], p2[2], p3[2], t)
        ],
        hw: catmullRom(p0[3], p1[3], p2[3], p3[3], t),
        biome: t < 0.5 ? p1[4] : p2[4]
      });
    }
  }
  // Arc length table
  let totalLen = 0;
  dense[0].s = 0;
  for (let i = 1; i < dense.length; i++) {
    totalLen += len3(sub3(dense[i].pos, dense[i-1].pos));
    dense[i].s = totalLen;
  }
  totalLen += len3(sub3(dense[0].pos, dense[dense.length-1].pos));

  // Resample evenly
  const N = 1024;   // 1.6x longer lap, same node spacing
  const pts = [];
  let di = 0;
  for (let i = 0; i < N; i++) {
    const targetS = (i / N) * totalLen;
    while (di < dense.length - 1 && dense[di+1].s < targetS) di++;
    const a = dense[di];
    const b = dense[(di+1) % dense.length];
    const segS = (di === dense.length - 1) ? (totalLen - a.s) : (b.s - a.s);
    const t = segS > 1e-5 ? (targetS - a.s) / segS : 0;
    pts.push({
      pos: lerp3(a.pos, b.pos, t),
      hw: clamp(lerp(a.hw, b.hw, t), 7.2, 11.5),
      biome: t < 0.5 ? a.biome : b.biome,
      s: targetS
    });
  }

  // Round off kinks so corners flow (a few passes of neighbour averaging)
  for (let it = 0; it < 24; it++) {
    const src = pts.map(q => q.pos);
    for (let i = 0; i < N; i++) {
      const a = src[(i - 1 + N) % N], b = src[i], c = src[(i + 1) % N];
      pts[i].pos = [(a[0] + 2 * b[0] + c[0]) / 4, (a[1] + 2 * b[1] + c[1]) / 4, (a[2] + 2 * b[2] + c[2]) / 4];
    }
  }
  const radiusAt = (i) => {
    const a = pts[(i - 3 + N) % N].pos, b = pts[i].pos, c = pts[(i + 3) % N].pos;
    const ab = Math.hypot(b[0] - a[0], b[2] - a[2]), bc = Math.hypot(c[0] - b[0], c[2] - b[2]), ac = Math.hypot(c[0] - a[0], c[2] - a[2]);
    const area = Math.abs((b[0] - a[0]) * (c[2] - a[2]) - (c[0] - a[0]) * (b[2] - a[2])) / 2;
    return area < 1e-6 ? 1e9 : ab * bc * ac / (4 * area);
  };
  for (let it = 0; it < 600; it++) {
    const tight = [];
    for (let i = 0; i < N; i++) if (radiusAt(i) < 60) tight.push(i);
    if (!tight.length) break;
    const mark = new Set();
    for (const i of tight) for (let k = -5; k <= 5; k++) mark.add((i + k + N) % N);
    const next = [...mark].map(i => {
      const a = pts[(i - 1 + N) % N].pos, b = pts[i].pos, c = pts[(i + 1) % N].pos;
      return [i, [(a[0] + 2 * b[0] + c[0]) / 4, b[1], (a[2] + 2 * b[2] + c[2]) / 4]];
    });
    for (const [i, q] of next) pts[i].pos = q;
  }
  totalLen = 0;
  for (let i = 0; i < N; i++) { pts[i].s = totalLen; totalLen += len3(sub3(pts[(i + 1) % N].pos, pts[i].pos)); }

  // Smooth elevation slightly & compute frames, curvature, banking
  for (let i = 0; i < N; i++) {
    const prev = pts[(i - 2 + N) % N];
    const next = pts[(i + 2) % N];
    const fwd = normalize3(sub3(next.pos, prev.pos));
    const rgt = normalize3(cross3(fwd, [0, 1, 0])); // right hand vector
    pts[i].fwd = fwd;
    pts[i].rgtFlat = rgt;
  }
  for (let i = 0; i < N; i++) {
    const prev = pts[(i - 4 + N) % N];
    const next = pts[(i + 4) % N];
    const turn = cross3(prev.fwd, next.fwd)[1]; // positive = left turn
    pts[i].curv = turn;
  }
  for (let i = 0; i < N; i++) {
    // Smooth curvature for bank angle
    let cSum = 0;
    for (let k = -5; k <= 5; k++) cSum += pts[(i + k + N) % N].curv;
    const bank = clamp((cSum / 11) * 0.22, -0.10, 0.10);
    const f = pts[i].fwd;
    const r0 = pts[i].rgtFlat;
    const u0 = normalize3(cross3(r0, f));
    const cb = Math.cos(bank), sb = Math.sin(bank);
    pts[i].rgt = add3(scale3(r0, cb), scale3(u0, -sb));
    pts[i].up  = add3(scale3(r0, sb), scale3(u0, cb));
    pts[i].bank = bank;
  }

  // Precompute bounding box for minimap
  let minX=1e9, maxX=-1e9, minZ=1e9, maxZ=-1e9;
  for (const p of pts) {
    if (p.pos[0] < minX) minX = p.pos[0];
    if (p.pos[0] > maxX) maxX = p.pos[0];
    if (p.pos[2] < minZ) minZ = p.pos[2];
    if (p.pos[2] > maxZ) maxZ = p.pos[2];
  }

  return { pts, N, totalLen, bounds: { minX, maxX, minZ, maxZ } };
}

const TRACK = buildTrack();

// Fast closest point lookup on track
function findClosestTrack(x, z, hintIdx = -1) {
  const pts = TRACK.pts, N = TRACK.N;
  let bestIdx = 0, bestD2 = Infinity;
  if (hintIdx >= 0) {
    const win = 26;
    for (let k = -win; k <= win; k++) {
      const i = (hintIdx + k + N) % N;
      const dx = x - pts[i].pos[0];
      const dz = z - pts[i].pos[2];
      const d2 = dx*dx + dz*dz;
      if (d2 < bestD2) { bestD2 = d2; bestIdx = i; }
    }
    if (bestD2 < 24*24) return { idx: bestIdx, d2: bestD2 };
  }
  for (let i = 0; i < N; i += 2) {
    const dx = x - pts[i].pos[0];
    const dz = z - pts[i].pos[2];
    const d2 = dx*dx + dz*dz;
    if (d2 < bestD2) { bestD2 = d2; bestIdx = i; }
  }
  const base = bestIdx;
  for (let k = -3; k <= 3; k++) {
    const i = (base + k + N) % N;
    const dx = x - pts[i].pos[0];
    const dz = z - pts[i].pos[2];
    const d2 = dx*dx + dz*dz;
    if (d2 < bestD2) { bestD2 = d2; bestIdx = i; }
  }
  return { idx: bestIdx, d2: bestD2 };
}

function getTrackSurfaceAt(x, z, hintIdx = -1) {
  const { idx } = findClosestTrack(x, z, hintIdx);
  const p = TRACK.pts[idx];
  const d = sub3([x, p.pos[1], z], p.pos);
  const lateral = dot3(d, p.rgtFlat); // + = right of center, - = left
  const y = p.pos[1] - lateral * Math.sin(p.bank);
  return { idx, node: p, lateral, y, hw: p.hw };
}

// Alpine Mountain Lake landmark (carved basin west of Festival, south of Gorge Bridge)
const ALPINE_LAKE = { x: -675, z: -20, r: 128, waterY: 6.0 };

// Compute terrain height smoothly across the full ~2.64 km x 2.64 km open world
function terrainBaseHeight(x, z) {
  const sx = x / 1.6, sz = z / 1.6;
  // Coastal ocean bay in the positive-Z / positive-X quadrant
  const seaLine = smoothstep(230, 390, sz) * smoothstep(-60, 260, sx);
  const hills =
    Math.sin(sx * 0.0085) * Math.cos(sz * 0.0075) * 14 +
    Math.sin(sx * 0.019 + 1.2) * Math.sin(sz * 0.017 + 0.7) * 6 +
    smoothstep(-80, -450, sz) * 34; // Northern mountain range rising toward Mt. Fuji
  // Broad rolling countryside meadows on the west side (-x)
  const westHills = smoothstep(-160, -1100, x) * (6.5 + Math.sin(x * 0.0055) * 7.5 + Math.cos(z * 0.0062) * 6.0);
  // Deep forest foothills to the far northwest
  const nwRidge = smoothstep(-280, -1120, z) * smoothstep(200, -1000, x) * 12.0;
  let raw = -1.5 + hills + westHills + nwRidge;
  // Carved mountain stream gorge crossed by the concrete West Valley Bridge (around x=-605, z=-340)
  const gx = (x + 605) / 72;
  const gz = (z + 340) / 210;
  const gorgeMask = Math.exp(-(gx * gx) - gz * gz * 0.55);
  raw = lerp(raw, -2.2, clamp(gorgeMask * 1.15, 0, 1));
  // Carved Alpine Mountain Lake basin (gentle sandy/muddy shallow edge -> deep center)
  const ld = Math.hypot((x - ALPINE_LAKE.x) / 1.12, (z - ALPINE_LAKE.z) / 0.94);
  if (ld < ALPINE_LAKE.r + 75) {
    const basin = 1 - smoothstep(ALPINE_LAKE.r * 0.35, ALPINE_LAKE.r + 60, ld);
    raw = lerp(raw, ALPINE_LAKE.waterY - 4.4, clamp(basin, 0, 1));
  }
  return lerp(raw, -5.5, seaLine);
}

/* =====================================================================
   3b. INTERCONNECTED OPEN-WORLD ROAD NETWORK (~2.64 km x 2.64 km)
   - Highways, City Streets, Elevated Flyover, Valley Gorge Bridge,
     Mountain Tunnel, Countryside Loop, Cedar Forest Pass, Dirt & Gravel!
   - Multi-level Y-aware lookup so driving over/under the Flyover works cleanly.
   ===================================================================== */
BIOME_NAMES[5] = 'COUNTRYSIDE LOOP';
BIOME_NAMES[6] = 'CEDAR FOREST PASS';
BIOME_NAMES[7] = 'VALLEY GORGE BRIDGE';
BIOME_NAMES[8] = 'LAKESHORE DIRT TRAIL';
BIOME_NAMES[9] = 'FUJI GRAVEL RIDGE';
BIOME_NAMES[10] = 'SHUTO SKY FLYOVER';

// Distinct physically based tyre/suspension/FX profiles per driving surface
const SURFACE_PHYSICS = {
  asphalt: { label: 'ASPHALT', color: '#6ee7ff', grip: 1.00, brake: 1.00, accel: 1.00, drag: 0.15, maxSpd: 1.00, bump: 0.008, dust: null },
  bridge:  { label: 'BRIDGE',  color: '#ffd166', grip: 0.98, brake: 0.98, accel: 1.00, drag: 0.15, maxSpd: 1.00, bump: 0.012, dust: null },
  flyover: { label: 'FLYOVER', color: '#9be7ff', grip: 0.98, brake: 0.98, accel: 1.00, drag: 0.15, maxSpd: 1.00, bump: 0.010, dust: null },
  tunnel:  { label: 'TUNNEL',  color: '#ffb74d', grip: 1.00, brake: 1.00, accel: 1.00, drag: 0.14, maxSpd: 1.00, bump: 0.007, dust: null },
  gravel:  { label: 'GRAVEL',  color: '#d8c3a5', grip: 0.72, brake: 0.74, accel: 0.86, drag: 0.42, maxSpd: 0.88, bump: 0.036, dust: [0.68, 0.64, 0.56, 0.42] },
  dirt:    { label: 'DIRT',    color: '#e09f5a', grip: 0.66, brake: 0.70, accel: 0.82, drag: 0.52, maxSpd: 0.84, bump: 0.044, dust: [0.64, 0.48, 0.30, 0.48] },
  grass:   { label: 'GRASS',   color: '#86efac', grip: 0.58, brake: 0.64, accel: 0.78, drag: 0.78, maxSpd: 0.78, bump: 0.056, dust: [0.34, 0.48, 0.24, 0.34] },
  mud:     { label: 'MUD',     color: '#a16207', grip: 0.40, brake: 0.50, accel: 0.68, drag: 1.38, maxSpd: 0.64, bump: 0.068, dust: [0.32, 0.22, 0.14, 0.56] },
  rock:    { label: 'ROCK',    color: '#cbd5e1', grip: 0.76, brake: 0.78, accel: 0.84, drag: 0.48, maxSpd: 0.76, bump: 0.065, dust: [0.58, 0.58, 0.60, 0.32] }
};

function buildOpenRoadBranch(cfg) {
  const cp = cfg.points;
  const n = cp.length;
  const dense = [];
  const sub = 20;
  for (let i = 0; i < n - 1; i++) {
    const p0 = cp[Math.max(0, i - 1)];
    const p1 = cp[i];
    const p2 = cp[i + 1];
    const p3 = cp[Math.min(n - 1, i + 2)];
    for (let s = 0; s < sub; s++) {
      const t = s / sub;
      dense.push([
        catmullRom(p0[0], p1[0], p2[0], p3[0], t),
        catmullRom(p0[1], p1[1], p2[1], p3[1], t),
        catmullRom(p0[2], p1[2], p2[2], p3[2], t)
      ]);
    }
  }
  dense.push([cp[n - 1][0], cp[n - 1][1], cp[n - 1][2]]);
  const arc = [0];
  let totalLen = 0;
  for (let i = 1; i < dense.length; i++) {
    totalLen += len3(sub3(dense[i], dense[i - 1]));
    arc.push(totalLen);
  }
  const spacing = cfg.spacing || 6.5;
  const count = Math.max(8, Math.round(totalLen / spacing));
  const pts = [];
  let di = 0;
  for (let i = 0; i <= count; i++) {
    const targetS = (i / count) * totalLen;
    while (di < dense.length - 2 && arc[di + 1] < targetS) di++;
    const seg = Math.max(1e-5, arc[di + 1] - arc[di]);
    const t = clamp((targetS - arc[di]) / seg, 0, 1);
    const inTun = cfg.tunnelRange && i >= cfg.tunnelRange[0] && i <= cfg.tunnelRange[1];
    pts.push({
      pos: lerp3(dense[di], dense[di + 1], t),
      hw: cfg.hw, biome: cfg.biome, s: targetS, roadId: cfg.id,
      inTunnel: !!inTun
    });
  }
  // Pin exact start & end positions so junctions are watertight
  pts[0].pos = [cp[0][0], cp[0][1], cp[0][2]];
  pts[pts.length - 1].pos = [cp[n - 1][0], cp[n - 1][1], cp[n - 1][2]];
  for (let it = 0; it < 4; it++) {
    for (let i = 1; i < pts.length - 1; i++) {
      const a = pts[i - 1].pos, b = pts[i].pos, c = pts[i + 1].pos;
      pts[i].pos = [(a[0] + 2 * b[0] + c[0]) * 0.25, (a[1] + 2 * b[1] + c[1]) * 0.25, (a[2] + 2 * b[2] + c[2]) * 0.25];
    }
  }
  for (let i = 0; i < pts.length; i++) {
    const a = pts[Math.max(0, i - 1)].pos;
    const b = pts[Math.min(pts.length - 1, i + 1)].pos;
    const fwd = normalize3(sub3(b, a));
    const rgtFlat = normalize3(cross3(fwd, [0, 1, 0]));
    const up = normalize3(cross3(rgtFlat, fwd));
    pts[i].fwd = fwd;
    pts[i].rgtFlat = rgtFlat;
    pts[i].rgt = rgtFlat;
    pts[i].up = up;
    pts[i].bank = 0;
  }
  // Compute curvature for automatic curve chevron signs
  for (let i = 0; i < pts.length; i++) {
    const pr = pts[Math.max(0, i - 3)].fwd;
    const nx = pts[Math.min(pts.length - 1, i + 3)].fwd;
    pts[i].curv = cross3(pr, nx)[1];
  }
  return {
    id: cfg.id, name: cfg.name, biome: cfg.biome, hw: cfg.hw,
    surface: cfg.surface || (cfg.isFlyover ? 'flyover' : cfg.isBridge ? 'bridge' : 'asphalt'),
    isBridge: !!cfg.isBridge,
    isFlyover: !!cfg.isFlyover,
    tunnelRange: cfg.tunnelRange || null,
    totalLen, pts
  };
}

const OW_CHUNK_SIZE = 280;
function buildOpenWorldNetwork() {
  const tp = (idx) => { const p = TRACK.pts[idx].pos; return [p[0], p[1], p[2]]; };
  const cityMid = [410.0, 1.05, 148.0];
  const countryWHub = [-245.0, 2.2, 138.0];
  const bridgeWest = [-858.0, 16.0, -320.0];

  const forestBase = buildOpenRoadBranch({
    id: 'forest_north', name: 'CEDAR FOREST PASS', biome: 6, hw: 7.3,
    tunnelRange: [118, 152],
    points: [tp(864), [-575, 23.2, -558], [-860, 27.4, -842], [-612, 31.2, -1062], [-255, 34.0, -1038], [-42, 35.0, -878], tp(736)]
  });
  const gravelJoinPt = [forestBase.pts[95].pos[0], forestBase.pts[95].pos[1], forestBase.pts[95].pos[2]];

  const roads = [
    buildOpenRoadBranch({
      id: 'city_ave', name: 'MIDTOWN CITY AVE', biome: 2, hw: 9.0,
      points: [tp(32), [205, 0.55, 140], cityMid, [618, 1.45, 155], tp(416)]
    }),
    buildOpenRoadBranch({
      id: 'city_cross', name: 'BAYFRONT CROSS ST', biome: 2, hw: 8.2,
      points: [tp(512), [565, 2.9, -45], cityMid, [225, 0.45, 274], tp(64)]
    }),
    buildOpenRoadBranch({
      id: 'city_flyover', name: 'SHUTO SKY FLYOVER', biome: 10, hw: 8.4, isFlyover: true, surface: 'flyover',
      points: [tp(352), [685, 9.8, 280], [625, 13.0, 152], [680, 10.6, 22], tp(480)]
    }),
    buildOpenRoadBranch({
      id: 'country_west', name: 'COUNTRYSIDE LOOP', biome: 5, hw: 7.8,
      points: [tp(32), countryWHub, [-540, 5.6, 290], [-865, 9.2, 338], [-1105, 12.2, 138], [-1078, 14.5, -162], bridgeWest]
    }),
    buildOpenRoadBranch({
      id: 'south_country_spur', name: 'FESTIVAL LINK RD', biome: 5, hw: 7.6,
      points: [tp(928), [-256, 4.7, 16], countryWHub]
    }),
    buildOpenRoadBranch({
      id: 'west_bridge', name: 'VALLEY GORGE BRIDGE', biome: 7, hw: 8.0, isBridge: true, surface: 'bridge',
      points: [bridgeWest, [-722, 18.2, -330], [-590, 19.3, -340], [-456, 19.9, -346], tp(864)]
    }),
    forestBase,
    buildOpenRoadBranch({
      id: 'dirt_lake_trail', name: 'LAKESHORE DIRT TRAIL', biome: 8, hw: 6.2, surface: 'dirt',
      points: [countryWHub, [-490, 7.6, 118], [-675, 7.2, 132], [-835, 8.2, 12], [-892, 11.4, -155], bridgeWest]
    }),
    buildOpenRoadBranch({
      id: 'gravel_mountain_pass', name: 'FUJI GRAVEL RIDGE', biome: 9, hw: 5.8, surface: 'gravel',
      points: [gravelJoinPt, [-640, 29.5, -760], [-420, 32.2, -790], [-195, 34.0, -760], tp(736)]
    })
  ];

  // Paved 3D octagonal intersection plazas centered on every road junction
  const intersections = [
    { name: 'FESTIVAL CROSSROADS', pos: tp(32), r: 16.5, biome: 0, sign: 'CITY → / COUNTRY ←' },
    { name: 'SHUTO EAST JUNCTION', pos: tp(416), r: 16.0, biome: 2, sign: 'MIDTOWN / BAY' },
    { name: 'NORTH CITY JUNCTION', pos: tp(512), r: 15.0, biome: 2, sign: 'SHUTO / SAKURA' },
    { name: 'FESTIVAL SOUTH JCT',  pos: tp(64),  r: 15.5, biome: 0, sign: 'BRIDGE / CITY' },
    { name: 'DOWNTOWN 4-WAY',      pos: cityMid, r: 16.5, biome: 2, sign: 'EXPRESSWAY / FESTIVAL' },
    { name: 'COUNTRY WEST JCT',    pos: countryWHub, r: 14.5, biome: 5, sign: 'LAKE DIRT / LOOP' },
    { name: 'SAKURA WEST JCT',     pos: tp(928), r: 15.0, biome: 0, sign: 'SAKURA / COUNTRY' },
    { name: 'BRIDGE WEST APPROACH',pos: bridgeWest, r: 14.5, biome: 5, sign: 'GORGE BRIDGE / LAKE' },
    { name: 'SAKURA FOREST JCT',   pos: tp(864), r: 15.5, biome: 3, sign: 'FOREST TUNNEL / BRIDGE' },
    { name: 'FUJI SUMMIT JCT',     pos: tp(736), r: 15.0, biome: 4, sign: 'GRAVEL RIDGE / TOUGE' },
    { name: 'FLYOVER SOUTH RAMP',  pos: tp(352), r: 14.5, biome: 2, sign: 'SKY FLYOVER ↑' },
    { name: 'FLYOVER NORTH RAMP',  pos: tp(480), r: 14.5, biome: 2, sign: 'SKY FLYOVER ↑' },
    { name: 'FOREST RIDGE FORK',   pos: gravelJoinPt, r: 13.0, biome: 6, sign: 'TUNNEL / GRAVEL' }
  ];

  // Fast-travel warp landmarks for Free Roam exploration
  const tunMid = forestBase.pts[124];
  const warpPoints = {
    festival: { label: 'FESTIVAL', pos: tp(32), yaw: 0.0, district: 'FESTIVAL CROSSROADS' },
    flyover:  { label: 'FLYOVER',  pos: [625, 13.2, 152], yaw: Math.PI, district: 'SHUTO SKY FLYOVER' },
    lake:     { label: 'LAKE',     pos: [-675, 7.3, 132], yaw: -Math.PI * 0.5, district: 'LAKESHORE DIRT TRAIL' },
    bridge:   { label: 'BRIDGE',   pos: [-590, 19.5, -340], yaw: Math.PI * 0.5, district: 'VALLEY GORGE BRIDGE' },
    tunnel:   { label: 'TUNNEL',   pos: [tunMid.pos[0], tunMid.pos[1] + 0.1, tunMid.pos[2]], yaw: Math.atan2(tunMid.fwd[0], tunMid.fwd[2]), district: 'FUJI FOREST TUNNEL' },
    gravel:   { label: 'GRAVEL',   pos: [-420, 32.3, -790], yaw: Math.PI * 0.48, district: 'FUJI GRAVEL RIDGE' }
  };

  // Spatial bucket index over ALL branch road nodes for O(1) surface/terrain lookup
  const nodeGrid = new Map();
  for (let ri = 0; ri < roads.length; ri++) {
    const rd = roads[ri];
    for (let pi = 0; pi < rd.pts.length; pi++) {
      const p = rd.pts[pi];
      const bx = Math.floor(p.pos[0] / 64), bz = Math.floor(p.pos[2] / 64);
      const k = bx + ',' + bz;
      if (!nodeGrid.has(k)) nodeGrid.set(k, []);
      nodeGrid.get(k).push({
        roadIdx: ri, nodeIdx: pi, node: p,
        isBridge: rd.isBridge, isFlyover: rd.isFlyover,
        surface: p.inTunnel ? 'tunnel' : rd.surface,
        name: p.inTunnel ? 'FUJI FOREST TUNNEL' : rd.name
      });
    }
  }

  let totalBranchLen = 0;
  for (const r of roads) totalBranchLen += r.totalLen;

  return {
    worldHalf: 1320,
    playLimit: 1260,
    chunkSize: OW_CHUNK_SIZE,
    roads,
    intersections,
    warpPoints,
    nodeGrid,
    totalBranchLen,
    chunks: new Map(),
    streamStats: { totalChunks: 0, activeChunks: 0, modelsLoaded: 0, modelsTotal: 0, phInstances: 0 }
  };
}
const OPEN_WORLD = buildOpenWorldNetwork();

function findClosestBranchRoad(x, z, refY = null) {
  const bx = Math.floor(x / 64), bz = Math.floor(z / 64);
  let best = null, bestD2 = Infinity;
  for (let ox = -1; ox <= 1; ox++) {
    for (let oz = -1; oz <= 1; oz++) {
      const list = OPEN_WORLD.nodeGrid.get((bx + ox) + ',' + (bz + oz));
      if (!list) continue;
      for (let i = 0; i < list.length; i++) {
        const it = list[i];
        // Multi-level height filter: ignore elevated flyover when driving underneath, and vice versa
        if (refY !== null) {
          if (it.isFlyover && refY < it.node.pos[1] - 4.2) continue;
          if (!it.isFlyover && refY > it.node.pos[1] + 5.0) continue;
        }
        const dx = x - it.node.pos[0], dz = z - it.node.pos[2];
        const d2 = dx * dx + dz * dz;
        if (d2 < bestD2) { bestD2 = d2; best = it; }
      }
    }
  }
  return best ? { ...best, d2: bestD2 } : null;
}

// Classify natural off-road terrain surface (grass, dirt, mud, rock) from height, slope & proximity to lake/rain
function classifyOffRoadSurface(x, z, y) {
  const wet = state.weather === 'rain';
  const lakeD = Math.hypot((x - ALPINE_LAKE.x) / 1.12, (z - ALPINE_LAKE.z) / 0.94);
  if (lakeD < ALPINE_LAKE.r + 28 && y < ALPINE_LAKE.waterY + 1.4) return 'mud';
  if (y < -1.1 && wet) return 'mud';
  if (y < -1.4) return 'dirt';
  // High rocky mountain cliffs near Fuji Touge
  if (y > 27.5) {
    const gx = Math.abs(terrainBaseHeight(x + 4, z) - terrainBaseHeight(x - 4, z)) / 8;
    const gz = Math.abs(terrainBaseHeight(x, z + 4) - terrainBaseHeight(x, z - 4)) / 8;
    if (Math.hypot(gx, gz) > 0.24 || y > 35.0) return 'rock';
  }
  // Natural muddy/dirt patches in low wet meadows or forest floor
  const patch = Math.sin(x * 0.017 + 0.8) * Math.cos(z * 0.019 - 0.5);
  if (wet && patch > 0.42) return 'mud';
  if (x < -260 && z < -420 && patch > 0.15) return 'dirt';
  return 'grass';
}

// Unified multi-level surface lookup across TRACK + all 9 open-world branches + intersection plazas
function getOpenWorldSurfaceAt(x, z, hintIdx = -1, refY = null) {
  const mainSurf = getTrackSurfaceAt(x, z, hintIdx);
  let best = mainSurf;
  let bestDist = Math.abs(mainSurf.lateral);
  let bestOnRoad = bestDist <= mainSurf.hw + 0.35;
  best.isBranch = false;
  best.isBridge = mainSurf.node.biome === 1;
  best.isFlyover = false;
  best.inTunnel = false;
  best.surfaceType = bestOnRoad ? (best.isBridge ? 'bridge' : 'asphalt') : classifyOffRoadSurface(x, z, typeof terrainAt === 'function' && TERRAIN ? terrainAt(x, z) : mainSurf.y);
  best.districtName = BIOME_NAMES[mainSurf.node.biome] || 'HORIZON JAPAN';

  const br = findClosestBranchRoad(x, z, refY);
  if (br) {
    const p = br.node;
    const d = sub3([x, p.pos[1], z], p.pos);
    const lat = dot3(d, p.rgtFlat);
    const dist = Math.hypot(x - p.pos[0], z - p.pos[2]);
    const onBr = Math.abs(lat) <= p.hw + 0.35 && dist < p.hw + 10.0;
    const elevateWins = br.isFlyover && refY !== null && refY > p.pos[1] - 4.0 && onBr;
    if (elevateWins || (onBr && !bestOnRoad) || (onBr && bestOnRoad && Math.abs(lat) < bestDist - 0.5) || (!onBr && !bestOnRoad && dist < bestDist)) {
      best = {
        idx: mainSurf.idx,
        node: p,
        lateral: lat,
        y: p.pos[1],
        hw: p.hw,
        isBranch: true,
        isBridge: br.isBridge || br.isFlyover,
        isFlyover: br.isFlyover,
        inTunnel: !!p.inTunnel,
        surfaceType: onBr ? br.surface : classifyOffRoadSurface(x, z, typeof terrainAt === 'function' && TERRAIN ? terrainAt(x, z) : p.pos[1]),
        districtName: br.name
      };
      bestDist = onBr ? Math.abs(lat) : dist;
      bestOnRoad = onBr;
    }
  }

  // Smooth intersection plazas override off-road flag at exact junctions (only at ground Y!)
  for (let i = 0; i < OPEN_WORLD.intersections.length; i++) {
    const ix = OPEN_WORLD.intersections[i];
    if (refY !== null && Math.abs(refY - ix.pos[1]) > 5.2) continue;
    const d = Math.hypot(x - ix.pos[0], z - ix.pos[2]);
    if (d <= ix.r) {
      return {
        idx: mainSurf.idx,
        node: best.node,
        lateral: 0,
        y: ix.pos[1] + 0.015,
        hw: ix.r,
        isBranch: true,
        isBridge: false,
        isFlyover: false,
        inTunnel: false,
        inIntersection: true,
        surfaceType: 'asphalt',
        districtName: ix.name
      };
    }
  }
  return best;
}

/* =====================================================================
   4. WEBGL INITIALIZATION & SHADERS
   ===================================================================== */
const canvas = document.getElementById('gl');
const gl = canvas.getContext('webgl', { antialias: true, alpha: false, powerPreference: 'high-performance' })
        || canvas.getContext('experimental-webgl', { antialias: true, alpha: false });

if (!gl) {
  document.getElementById('gl-fallback').style.display = 'flex';
  throw new Error('WebGL not supported');
}

const anisoExt = gl.getExtension('EXT_texture_filter_anisotropic') || gl.getExtension('WEBKIT_EXT_texture_filter_anisotropic');
const maxAniso = anisoExt ? gl.getParameter(anisoExt.MAX_TEXTURE_MAX_ANISOTROPY_EXT) : 1;
const depthTexExt = gl.getExtension('WEBGL_depth_texture') || gl.getExtension('WEBKIT_WEBGL_depth_texture');
const instExt = gl.getExtension('ANGLE_instanced_arrays');
const derivExt = gl.getExtension('OES_standard_derivatives');
const halfFloatExt = gl.getExtension('OES_texture_half_float');
const halfFloatLinearExt = gl.getExtension('OES_texture_half_float_linear');
const srgbExt = gl.getExtension('EXT_sRGB');
const maxTexSize = gl.getParameter(gl.MAX_TEXTURE_SIZE) || 4096;
const maxTexUnits = gl.getParameter(gl.MAX_TEXTURE_IMAGE_UNITS) || 8;
const maxRbSize = gl.getParameter(gl.MAX_RENDERBUFFER_SIZE) || maxTexSize;

const GFX_CAPS = {
  depthTex: !!depthTexExt,
  instancing: !!instExt,
  derivatives: !!derivExt,
  halfFloat: !!(halfFloatExt && halfFloatLinearExt),
  srgbExt: !!srgbExt,
  aniso: maxAniso,
  maxTexSize,
  maxTexUnits,
  maxRbSize,
  multiMat: maxTexUnits >= 14
};

const GFX_PRESETS = {
  low: {
    label: 'LOW', resScale: 0.78, maxDpr: 1.0, shadowSize: 0, pcfTaps: 0,
    postFX: false, bloom: false, fxaa: false, motionBlur: false,
    propDist: 170, petalMul: 0.45, aniso: 4,
    texResPref: ['1k'], parallax: false, triplanar: false
  },
  medium: {
    label: 'MED', resScale: 0.94, maxDpr: 1.25, shadowSize: 1024, pcfTaps: 4,
    postFX: true, bloom: true, fxaa: true, motionBlur: false,
    propDist: 300, petalMul: 0.75, aniso: 8,
    texResPref: ['2k', '1k'], parallax: false, triplanar: true
  },
  high: {
    label: 'HIGH', resScale: 1.0, maxDpr: 1.75, shadowSize: Math.min(2048, maxTexSize), pcfTaps: 9,
    postFX: true, bloom: true, fxaa: true, motionBlur: true,
    propDist: 500, petalMul: 1.0, aniso: 16,
    texResPref: ['4k', '2k', '1k'], parallax: true, triplanar: true
  },
  ultra: {
    label: 'ULTRA', resScale: 1.0, maxDpr: 2.0, shadowSize: Math.min(4096, maxTexSize >= 4096 ? 4096 : 2048), pcfTaps: 16,
    postFX: true, bloom: true, fxaa: true, motionBlur: true,
    propDist: 750, petalMul: 1.0, aniso: 16,
    texResPref: ['8k', '4k', '2k', '1k'], parallax: true, triplanar: true
  }
};
const GFX_ORDER = ['low', 'medium', 'high', 'ultra'];

// Default to ULTRA on desktop, balanced HIGH/MED on Android/mobile unless manually overridden
function detectDefaultQuality() {
  try {
    const manual = localStorage.getItem('horizon6_gfx_manual') === '1';
    const saved = localStorage.getItem('horizon6_gfx');
    if (manual && saved && GFX_PRESETS[saved]) return saved;
  } catch {}
  const isMobile = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent || '');
  if (isMobile) {
    return (maxTexSize >= 4096 && maxTexUnits >= 16) ? 'high' : 'medium';
  }
  return 'ultra';
}
let gfxQuality = detectDefaultQuality();
const isShaderDebug = false;

function compileShader(type, src) {
  const s = gl.createShader(type);
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    console.error('Shader error:', gl.getShaderInfoLog(s), src);
    throw new Error('Shader compile failed');
  }
  return s;
}
function createProgram(vs, fs) {
  const p = gl.createProgram();
  gl.attachShader(p, compileShader(gl.VERTEX_SHADER, vs));
  gl.attachShader(p, compileShader(gl.FRAGMENT_SHADER, fs));
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
    console.error('Link error:', gl.getProgramInfoLog(p));
    throw new Error('Program link failed');
  }
  return p;
}

/* Shared GLSL Sky + Atmosphere + PBR BRDF + Encoded HDR Output */
const SKY_GLSL = `
  uniform vec3 uSunDir;
  uniform vec3 uSunColor;
  uniform vec3 uSkyTop;
  uniform vec3 uSkyHorizon;
  uniform vec3 uFogColor;
  uniform float uFogDensity;
  uniform float uNight;
  uniform float uWet;
  uniform float uTime;
  uniform float uExposure;
  uniform float uLinearOut;

  float sHash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }
  float sNoise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(sHash(i), sHash(i + vec2(1.0, 0.0)), u.x),
               mix(sHash(i + vec2(0.0, 1.0)), sHash(i + vec2(1.0, 1.0)), u.x), u.y);
  }

  uniform sampler2D uEnvTex;
  uniform float uEnvOn;
  vec3 photoSky(vec3 d) {
    // lift the lookup so the photo's horizon (buildings, fields) never shows
    float y = 0.13 + 0.87 * max(d.y, 0.0);
    float u = atan(d.x, d.z) * 0.15915494 + 0.5 + (-0.29516);
    vec3 t = min(pow(texture2D(uEnvTex, vec2(u, acos(y) * 0.31830989)).rgb, vec3(2.2)), vec3(0.96));
    return t / (1.0 - t);
  }

  vec3 sampleSky(vec3 dir, float showSun) {
    vec3 d = normalize(dir);
    float h = max(d.y, 0.0);
    float horizonMix = pow(1.0 - h, 3.2);
    vec3 col = mix(uSkyTop, uSkyHorizon, horizonMix);

    float sunDot = max(dot(d, uSunDir), 0.0);
    // Rayleigh + Mie atmospheric scattering halo
    col += uSunColor * pow(sunDot, 5.0) * (0.62 - 0.34 * uNight);
    col += uSunColor * pow(sunDot, 44.0) * (0.95 - 0.45 * uNight);
    if (showSun > 0.5) {
      float disc = smoothstep(0.9985, 0.99945, sunDot);
      col += uSunColor * disc * (uNight > 0.7 ? 2.2 : 6.0);
    }

    // Fractal-noise cumulus clouds (sky dome + car paint reflections)
    if (showSun > 0.5 && uEnvOn < 0.5 && d.y > 0.018) {
      vec2 cuv = d.xz / (d.y + 0.16) * 1.25 + vec2(uTime * 0.008, uTime * 0.004);
      float n = sNoise(cuv) * 0.50 + sNoise(cuv * 2.13 + 7.1) * 0.25
              + sNoise(cuv * 4.37 + 3.7) * 0.15 + sNoise(cuv * 9.1) * 0.10;
      float cloud = smoothstep(mix(0.50, 0.30, uWet), 0.80, n);
      float cloudFade = smoothstep(0.018, 0.20, d.y);
      vec3 cloudBase = mix(uSkyTop * 0.45 + uSkyHorizon * 0.45, vec3(0.04, 0.05, 0.10), uNight * 0.9);
      vec3 cloudLit = (uSunColor * (0.55 + 0.8 * pow(sunDot, 3.0)) + vec3(0.18)) * (1.0 - 0.85 * uNight);
      vec3 cloudCol = mix(cloudLit, cloudBase, smoothstep(0.55, 0.95, n));
      cloudCol = mix(cloudCol, vec3(0.30, 0.33, 0.38) * (1.0 - 0.65 * uNight), uWet * 0.75);
      col = mix(col, cloudCol, cloud * cloudFade * mix(0.85, 0.95, uWet));
    }

    if (uEnvOn > 0.5) col = photoSky(d);

    // Twinkling night stars & subtle moonlight glow
    if (uNight > 0.35 && d.y > 0.04) {
      vec3 sc = floor(d * 190.0);
      float hsh = fract(sin(dot(sc, vec3(127.1, 311.7, 74.7))) * 43758.5453);
      float star = smoothstep(0.9960, 0.9999, hsh);
      float twinkle = 0.65 + 0.35 * sin(uTime * 3.2 + hsh * 90.0);
      col += vec3(0.85, 0.92, 1.0) * star * twinkle * smoothstep(0.35, 0.85, uNight) * (1.0 - uWet * 0.85);
    }

    // Two layers of distant mountains with aerial perspective
    if (d.y >= 0.0 && d.y < 0.19) {
      vec2 az = normalize(d.xz + vec2(0.00001));
      float farH = 0.018 + 0.105 * sNoise(az * 3.1 + 4.0) + 0.030 * sNoise(az * 11.0) + 0.008 * sNoise(az * 37.0);
      float nearH = 0.004 + 0.050 * sNoise(az * 5.3 + 19.0) + 0.018 * sNoise(az * 17.0) + 0.006 * sNoise(az * 71.0);
      float dim = 1.0 - 0.82 * uNight;
      vec3 farCol = mix(vec3(0.085, 0.130, 0.215) * dim, uFogColor, 0.46 + 0.3 * uWet);
      vec3 nearCol = mix(vec3(0.028, 0.055, 0.050) * dim, uFogColor, 0.24 + 0.4 * uWet);
      farCol = mix(uFogColor, farCol, smoothstep(0.0, 0.07, d.y));
      nearCol = mix(uFogColor, nearCol, smoothstep(-0.01, 0.035, d.y));
      col = mix(col, farCol, 1.0 - smoothstep(farH - 0.0015, farH + 0.0015, d.y));
      col = mix(col, nearCol, 1.0 - smoothstep(nearH - 0.0015, nearH + 0.0015, d.y));
    }

    // Ground bounce below horizon for crisp automotive reflections
    if (d.y < 0.0) {
      col = mix(uSkyHorizon * 0.48, vec3(0.06, 0.07, 0.10), clamp(-d.y * 4.5, 0.0, 1.0));
    }
    return col;
  }

  // Cook-Torrance GGX Microfacet PBR helpers
  const float PI = 3.14159265;
  float distributionGGX(float ndh, float rough) {
    float a = rough * rough;
    float a2 = a * a;
    float denom = ndh * ndh * (a2 - 1.0) + 1.0;
    return a2 / max(PI * denom * denom, 0.0001);
  }
  float geometrySchlickGGX(float ndv, float rough) {
    float r = rough + 1.0;
    float k = (r * r) * 0.125;
    return ndv / max(ndv * (1.0 - k) + k, 0.0001);
  }
  vec3 fresnelSchlick(float cosTheta, vec3 F0) {
    return F0 + (1.0 - F0) * pow(clamp(1.0 - cosTheta, 0.0, 1.0), 5.0);
  }
  vec3 fresnelSchlickRoughness(float cosTheta, vec3 F0, float rough) {
    return F0 + (max(vec3(1.0 - rough), F0) - F0) * pow(clamp(1.0 - cosTheta, 0.0, 1.0), 5.0);
  }
  vec3 evalPBR(vec3 N, vec3 V, vec3 L, vec3 albedo, float metallic, float rough, vec3 lightCol) {
    vec3 H = normalize(V + L);
    float ndl = max(dot(N, L), 0.0);
    if (ndl <= 0.0001) return vec3(0.0);
    float ndv = max(dot(N, V), 0.001);
    float ndh = max(dot(N, H), 0.0);
    float hdv = max(dot(H, V), 0.0);
    vec3 F0 = mix(vec3(0.04), albedo, metallic);
    float D = distributionGGX(ndh, max(rough, 0.045));
    float G = geometrySchlickGGX(ndv, rough) * geometrySchlickGGX(ndl, rough);
    vec3 F = fresnelSchlick(hdv, F0);
    vec3 spec = (D * G * F) / max(4.0 * ndv * ndl, 0.001);
    vec3 kD = (vec3(1.0) - F) * (1.0 - metallic);
    return (kD * albedo / PI + spec) * lightCol * ndl;
  }

  vec3 applyTone(vec3 col) {
    col *= uExposure;
    const float a = 2.51, b = 0.03, c = 2.43, d = 0.59, e = 0.14;
    col = clamp((col * (a * col + b)) / (col * (c * col + d) + e), 0.0, 1.0);
    return pow(col, vec3(1.0 / 2.2));
  }

  // Output either encoded pseudo-HDR (for postFX FBO) or directly ACES tone-mapped (LOW fallback)
  vec3 encodeOutput(vec3 col) {
    if (uLinearOut > 0.5) {
      // Pseudo-HDR sRGB pack (preserves shadow precision AND >1.0 highlights for bloom!)
      return pow(clamp(col * uExposure * 0.42, 0.0, 1.0), vec3(1.0 / 2.2));
    }
    return applyTone(col);
  }
`;

// Real-time PCF Soft Shadow helper (used by world, instanced, and car shaders)
const SHADOW_GLSL = `
  uniform mat4 uShadowVP;
  uniform sampler2D uShadowMap;
  uniform float uShadowEnabled;
  uniform float uShadowSize;
  uniform float uShadowTaps;

  float sampleShadow(vec3 worldPos, vec3 N, vec3 sunDir) {
    if (uShadowEnabled < 0.5) return 1.0;
    vec4 sc = uShadowVP * vec4(worldPos, 1.0);
    vec3 proj = sc.xyz / max(sc.w, 0.0001) * 0.5 + 0.5;
    if (proj.x < 0.0 || proj.x > 1.0 || proj.y < 0.0 || proj.y > 1.0 || proj.z > 1.0) return 1.0;
    float bias = max(0.0022 * (1.0 - dot(N, sunDir)), 0.0008);
    float texel = 1.0 / max(uShadowSize, 256.0);
    float sum = 0.0;
    if (uShadowTaps > 12.0) {
      // 16-tap 4x4 ULTRA soft PCF
      for (int y = -1; y <= 2; y++) {
        for (int x = -1; x <= 2; x++) {
          vec2 off = (vec2(float(x), float(y)) - vec2(0.5)) * texel * 1.3;
          float d = texture2D(uShadowMap, proj.xy + off).r;
          sum += (proj.z - bias > d) ? 0.0 : 1.0;
        }
      }
      sum *= 0.0625;
    } else if (uShadowTaps > 6.0) {
      // 9-tap soft PCF
      for (int y = -1; y <= 1; y++) {
        for (int x = -1; x <= 1; x++) {
          float d = texture2D(uShadowMap, proj.xy + vec2(float(x), float(y)) * texel * 1.35).r;
          sum += (proj.z - bias > d) ? 0.0 : 1.0;
        }
      }
      sum /= 9.0;
    } else {
      // 4-tap mobile PCF
      sum += (proj.z - bias > texture2D(uShadowMap, proj.xy + vec2(-0.6, -0.6) * texel).r) ? 0.0 : 1.0;
      sum += (proj.z - bias > texture2D(uShadowMap, proj.xy + vec2( 0.6, -0.6) * texel).r) ? 0.0 : 1.0;
      sum += (proj.z - bias > texture2D(uShadowMap, proj.xy + vec2(-0.6,  0.6) * texel).r) ? 0.0 : 1.0;
      sum += (proj.z - bias > texture2D(uShadowMap, proj.xy + vec2( 0.6,  0.6) * texel).r) ? 0.0 : 1.0;
      sum *= 0.25;
    }
    // Smooth distance edge fade so frustum edge never shows a hard seam
    float edge = max(abs(proj.x - 0.5), abs(proj.y - 0.5));
    float fade = 1.0 - smoothstep(0.42, 0.50, edge);
    return mix(1.0, sum, fade * 0.90);
  }
`;

// 0) Shadow Depth-Only Programs (Static + Car + Instanced Props)
const shadowProg = createProgram(`
  attribute vec3 aPos;
  uniform mat4 uVP;
  uniform mat4 uModel;
  void main() { gl_Position = uVP * uModel * vec4(aPos, 1.0); }
`, `
  precision lowp float;
  void main() { gl_FragColor = vec4(1.0); }
`);

const shadowInstProg = createProgram(`
  attribute vec3 aPos;
  attribute vec4 aInstPos;  // xyz, w=scale
  attribute vec4 aInstRot;  // x=yaw, yzw=tint
  uniform mat4 uVP;
  void main() {
    float c = cos(aInstRot.x), s = sin(aInstRot.x);
    vec3 p = aPos * aInstPos.w;
    vec3 wp = vec3(p.x * c - p.z * s, p.y, p.x * s + p.z * c) + aInstPos.xyz;
    gl_Position = uVP * vec4(wp, 1.0);
  }
`, `
  precision lowp float;
  void main() { gl_FragColor = vec4(1.0); }
`);

// 1) Sky Dome Shader
const skyProg = createProgram(`
  attribute vec3 aPos;
  uniform mat4 uVP;
  uniform vec3 uCamPos;
  varying vec3 vDir;
  void main() {
    vDir = aPos;
    vec4 p = uVP * vec4(uCamPos + aPos * 2200.0, 1.0);
    gl_Position = p.xyww;
  }
`, `
  precision mediump float;
  varying vec3 vDir;
  ${SKY_GLSL}
  void main() {
    vec3 col = sampleSky(vDir, 1.0);
    gl_FragColor = vec4(encodeOutput(col), 1.0);
  }
`);

// 2) World / Road / Terrain / City / Instanced PBR Shader (High-Precision + Poly Haven Triplanar & Parallax)
const WORLD_PBR_DECL = GFX_CAPS.multiMat ? `
  uniform sampler2D uPbrAlb;
  uniform sampler2D uPbrNrm;
  uniform sampler2D uPbrMask;   // Linear packed: R=Roughness, G=AO, B=Height, A=Metallic
  uniform float uPbrOn;
  uniform float uPbrScale;
  uniform float uPbrNrmStr;
  uniform float uPbrParallax;
  uniform float uPbrAoStr;
  uniform float uPbrWetResp;
  uniform float uPbrSharp;
  uniform sampler2D uPbr2Alb;
  uniform sampler2D uPbr2Nrm;
  uniform sampler2D uPbr2Mask;
  uniform float uPbr2On;
  uniform float uPbr2Scale;
  uniform float uPbr2NrmStr;
  uniform float uUseTriplanar;
  uniform float uUseParallax;
` : '';

const WORLD_PBR_FUNCS = GFX_CAPS.multiMat ? `
  vec3 srgbToLin(vec3 c) { return pow(max(c, vec3(0.0)), vec3(2.2)); }
  vec3 triWeights(vec3 n, float sharp) {
    vec3 w = pow(max(abs(n), vec3(0.0001)), vec3(sharp));
    return w / (w.x + w.y + w.z);
  }
  vec3 sampleTri(sampler2D tex, vec3 wp, vec3 w, float sc, bool isSrgb) {
    vec3 x = texture2D(tex, wp.zy * sc).rgb;
    vec3 y = texture2D(tex, wp.xz * sc).rgb;
    vec3 z = texture2D(tex, wp.xy * sc).rgb;
    if (isSrgb) { x = srgbToLin(x); y = srgbToLin(y); z = srgbToLin(z); }
    return x * w.x + y * w.y + z * w.z;
  }
  vec3 sampleTriNormal(sampler2D nrmTex, vec3 wp, vec3 N, vec3 w, float sc, float str) {
    vec3 tx = texture2D(nrmTex, wp.zy * sc).xyz * 2.0 - 1.0;
    vec3 ty = texture2D(nrmTex, wp.xz * sc).xyz * 2.0 - 1.0;
    vec3 tz = texture2D(nrmTex, wp.xy * sc).xyz * 2.0 - 1.0;
    tx.xy *= str; ty.xy *= str; tz.xy *= str;
    // Whiteout-style tangent-to-world triplanar blend
    vec3 nx = vec3(0.0, tx.y, tx.x) + N;
    vec3 ny = vec3(ty.x, 0.0, ty.y) + N;
    vec3 nz = vec3(tz.x, tz.y, 0.0) + N;
    return normalize(nx * w.x + ny * w.y + nz * w.z);
  }
` : '';

const WORLD_FS = `
  #ifdef GL_FRAGMENT_PRECISION_HIGH
    precision highp float;
  #else
    precision mediump float;
  #endif
  varying vec3 vWorld;
  varying vec3 vNorm;
  varying vec2 vUV;
  varying vec4 vCol;
  uniform vec3 uCamPos;
  uniform vec3 uGroundAmbient;
  uniform sampler2D uRoadTex;
  uniform sampler2D uAsphTex;
  uniform float uAsphOn;
  uniform sampler2D uRoadNrm;
  uniform sampler2D uRoadRMA;
  uniform sampler2D uCityTex;
  uniform sampler2D uCityNrm;
  uniform vec3 uHeadPos;
  uniform vec3 uHeadDir;
  uniform float uHeadOn;
  uniform float uHasHead;
  ${WORLD_PBR_DECL}
  ${SKY_GLSL}
  ${SHADOW_GLSL}
  ${WORLD_PBR_FUNCS}
  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }
  float vnoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash21(i + vec2(0.0, 0.0)), hash21(i + vec2(1.0, 0.0)), u.x),
      mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }
  void main() {
    vec3 N = normalize(vNorm);
    vec3 V = normalize(uCamPos - vWorld);
    float dist = length(uCamPos - vWorld);
    float mat = vCol.a;
    vec3 base = vCol.rgb;
    float rough = 0.72;
    float metallic = 0.0;
    float ao = 1.0;
    vec3 emissive = vec3(0.0);
    float isFoliage = step(0.05, mat) * step(mat, 0.13);

    // Multi-scale organic world-space noise (zero banding/striping!)
    float n1 = vnoise(vWorld.xz * 0.085);
    float n2 = vnoise(vWorld.xz * 0.34);
    float n3 = vnoise(vWorld.xz * 1.45);
    float grain = ((n1 * 0.52 + n2 * 0.30 + n3 * 0.18) - 0.5) * 0.11;

    if (mat > 0.15 && mat < 0.35) {
      // PBR Asphalt Road: road markings (uRoadTex) + real Poly Haven 4K/8K Asphalt (if loaded) + wet puddles
      vec4 rt = texture2D(uRoadTex, vUV);
      vec3 rma = texture2D(uRoadRMA, vUV).rgb;
      vec3 tn = texture2D(uRoadNrm, vUV).xyz * 2.0 - 1.0;
      float pbrHeight = 0.5;
      bool usedExtAsph = false;
      ${GFX_CAPS.multiMat ? `
      if (uPbrOn > 0.5) {
        usedExtAsph = true;
        vec2 puv = vWorld.xz * uPbrScale;
        if (uUseParallax > 0.5 && dist < 55.0) {
          float fadeP = 1.0 - smoothstep(18.0, 55.0, dist);
          float h0 = texture2D(uPbrMask, puv).b;
          vec2 viewOff = clamp(V.xz / max(abs(V.y), 0.25), vec2(-2.0), vec2(2.0));
          puv -= viewOff * (h0 - 0.5) * uPbrParallax * fadeP;
          float h1 = texture2D(uPbrMask, puv).b;
          puv -= viewOff * (h1 - h0) * uPbrParallax * 0.5 * fadeP;
        }
        // Dual-scale anti-tiling sample of Poly Haven 4K/8K Albedo (sRGB -> Linear!)
        vec3 albA = srgbToLin(texture2D(uPbrAlb, puv).rgb);
        vec3 albB = srgbToLin(texture2D(uPbrAlb, puv * 0.27 + vec2(0.37, 0.71)).rgb);
        vec3 pbrAlb = mix(albA, albB, 0.28 + 0.16 * n1);
        vec4 mask = texture2D(uPbrMask, puv);
        vec3 pbrN = texture2D(uPbrNrm, puv).xyz * 2.0 - 1.0;
        pbrHeight = mask.b;
        rough = clamp(mix(0.22, 0.94, mask.r), 0.16, 0.96);
        ao = mix(1.0, mask.g, uPbrAoStr);
        metallic = mask.a * 0.15;
        // Composite crisp Japanese road markings from rt.rgb luminance delta over real tarmac
        float markLum = dot(rt.rgb, vec3(0.299, 0.587, 0.114));
        float markMask = smoothstep(0.36, 0.62, markLum);
        base = mix(pbrAlb * vCol.rgb * (0.88 + 0.22 * n1), srgbToLin(rt.rgb), markMask);
        rough = mix(rough, 0.38, markMask * 0.75);
        N = normalize(N + vec3(pbrN.x * uPbrNrmStr, 0.0, pbrN.y * uPbrNrmStr));
      }
      ` : ''}
      if (!usedExtAsph) {
        base = rt.rgb * vCol.rgb * (0.80 + 0.36 * vnoise(vWorld.xz * 0.047) + 0.10 * vnoise(vWorld.xz * 0.6)) * vec3(0.92, 0.86, 0.77);
        if (uAsphOn > 0.5) {
          float grain1 = texture2D(uAsphTex, vWorld.xz * 0.42).g * 2.0;
          float grain2 = texture2D(uAsphTex, vWorld.zx * 0.083).g * 2.0;
          base *= clamp(1.0 + (grain1 - 1.0) * 1.7 + (grain2 - 1.0) * 1.1, 0.45, 1.7);
        }
        rough = clamp(rma.r, 0.18, 0.95);
        ao = mix(0.62, 1.0, rma.b);
        N = normalize(N + vec3(tn.x * 0.16, 0.0, tn.y * 0.16));
      }

      // Height-Driven Physically Based Wet Asphalt & Puddle Pooling
      float basin = vnoise(vWorld.xz * 0.082) * 0.62 + vnoise(vWorld.xz * 0.21 + 7.3) * 0.38;
      float lowPocket = 1.0 - smoothstep(0.28, 0.72, pbrHeight);
      float puddleRaw = basin * 0.66 + (usedExtAsph ? lowPocket * 0.42 : 0.22);
      float pMask = smoothstep(0.50 - 0.14 * uWet, 0.72 - 0.10 * uWet, puddleRaw) * clamp(uWet * 1.25, 0.0, 1.0);
      if (pMask > 0.03) {
        // Concentric animated raindrop ripples on standing puddles
        vec2 rCell = fract(vWorld.xz * 0.46) - 0.5;
        vec2 rCell2 = fract(vWorld.xz * 0.73 + 0.37) - 0.5;
        float rip1 = sin(length(rCell) * 28.0 - uTime * 8.2) * exp(-length(rCell) * 4.5);
        float rip2 = sin(length(rCell2) * 34.0 - uTime * 9.6 + 2.1) * exp(-length(rCell2) * 5.0);
        float rip = (rip1 + rip2 * 0.7) * 0.038;
        N = normalize(mix(N, normalize(vec3(rip, 1.0, -rip * 0.85)), pMask * 0.92));
      }
      // Porosity darkening (total internal reflection makes wet tarmac much deeper!)
      base *= (1.0 - 0.44 * uWet - 0.20 * pMask);
      rough = mix(rough, 0.14, uWet * 0.72);
      rough = mix(rough, 0.032, pMask);
      if (uWet > 0.03) {
        vec3 refl = sampleSky(reflect(-V, N), 1.0);
        vec3 F = fresnelSchlickRoughness(max(dot(N, V), 0.0), vec3(0.04), rough);
        base += refl * F * (0.28 + 0.85 * pMask) * uWet;
      }
    } else if (mat > 0.40 && mat < 0.60) {
      // HDR Emissive (lanterns, gate strips, festival neon, reflectors)
      float boost = mix(1.35, 3.2, uNight);
      emissive = base * boost;
      base *= 0.2;
      rough = 0.25;
    } else if (mat > 0.65 && mat < 0.85) {
      // Coastal Ocean Water (layered animated normals + Fresnel sky mirror)
      vec2 wuv = vWorld.xz * 0.042 + vec2(uTime * 0.055, uTime * 0.032);
      float wx = sin(wuv.x * 3.1 + sin(wuv.y * 2.5)) * 0.055 + cos(wuv.x * 7.4 - wuv.y * 5.2) * 0.028 + sin(wuv.x * 13.0 + uTime) * 0.012;
      float wz = cos(wuv.y * 3.5 + sin(wuv.x * 2.9)) * 0.055 + sin(wuv.y * 6.9 + wuv.x * 4.5) * 0.028 + cos(wuv.y * 12.0 - uTime) * 0.012;
      N = normalize(vec3(wx, 1.0, wz));
      float ndv = max(dot(N, V), 0.0);
      vec3 refl = sampleSky(reflect(-V, N), 1.0);
      vec3 deepCol = mix(vec3(0.015, 0.14, 0.27), vec3(0.008, 0.024, 0.07), uNight);
      vec3 F = fresnelSchlickRoughness(ndv, vec3(0.02), 0.04);
      base = mix(deepCol, refl, clamp(0.22 + F.r * 0.85, 0.0, 0.96));
      rough = 0.06;
      float ndl = max(dot(N, uSunDir), 0.0);
      vec3 sunSpec = evalPBR(N, V, uSunDir, vec3(0.02), 0.0, 0.06, uSunColor * (1.2 + (1.0 - uNight) * 0.8));
      vec3 colW = base + sunSpec * (0.4 + 0.6 * ndl);
      float fogW = 1.0 - exp(-pow(dist * uFogDensity * (1.0 + uWet * 0.55), 1.65));
      colW = mix(colW, mix(uFogColor, sampleSky(normalize(vWorld - uCamPos), 0.0), 0.28), clamp(fogW, 0.0, 0.94));
      gl_FragColor = vec4(encodeOutput(colW), 1.0);
      return;
    } else if (mat > 0.90) {
      // Tokyo Skyscraper Glass Curtain Wall (Albedo + Window Normal Map + Emissive)
      vec3 ct = texture2D(uCityTex, vUV).rgb;
      vec3 cn = texture2D(uCityNrm, vUV).xyz * 2.0 - 1.0;
      N = normalize(N + vec3(cn.x * 0.20, cn.y * 0.18, cn.x * 0.12));
      float maxC = max(ct.r, max(ct.g, ct.b));
      float litM = smoothstep(0.18, 0.32, ct.r - ct.b);
      float glassM = (1.0 - smoothstep(0.25, 0.31, maxC)) * (1.0 - litM);
      vec3 wall = ct * ct * mix(vec3(1.0), vCol.rgb, 0.8) * 1.15;
      vec3 glass = vec3(0.05, 0.08, 0.12);
      base = mix(mix(wall, mix(vec3(0.17, 0.18, 0.19), ct * ct * 0.35, uNight), litM), glass, glassM);
      emissive = ct * litM * mix(0.0, 1.7, uNight);
      metallic = 0.65 * glassM;
      rough = mix(0.78, 0.07, max(glassM, litM));
      ao = 0.80 + 0.20 * smoothstep(0.0, 0.10, fract(vUV.y * 8.0));
    } else if (mat > 0.01 && mat < 0.035) {
      // Terrain: grass / soil / rocky cliff slope blend (Triplanar Poly Haven PBR when loaded!)
      vec2 wp = vWorld.xz;
      float big = vnoise(wp * 0.021);
      float mid = vnoise(wp * 0.11 + 13.0);
      float slope = 1.0 - abs(N.y);
      float rockMask = smoothstep(0.12, 0.34, slope + (mid - 0.5) * 0.12);
      bool usedExtLand = false;
      ${GFX_CAPS.multiMat ? `
      if (uPbrOn > 0.5) {
        usedExtLand = true;
        vec3 tw = triWeights(N, uPbrSharp);
        vec3 gAlb = uUseTriplanar > 0.5
          ? sampleTri(uPbrAlb, vWorld, tw, uPbrScale, true)
          : srgbToLin(texture2D(uPbrAlb, wp * uPbrScale).rgb);
        vec3 gMask = uUseTriplanar > 0.5
          ? sampleTri(uPbrMask, vWorld, tw, uPbrScale, false)
          : texture2D(uPbrMask, wp * uPbrScale).rgb;
        vec3 gN = uUseTriplanar > 0.5
          ? sampleTriNormal(uPbrNrm, vWorld, N, tw, uPbrScale, uPbrNrmStr)
          : normalize(N + (texture2D(uPbrNrm, wp * uPbrScale).xyz * 2.0 - 1.0) * 0.4);
        // Subtle macro tint break-up (no grid repetition across mountains)
        gAlb *= mix(vec3(0.84, 0.90, 0.78), vec3(1.12, 1.06, 0.92), big);
        float gRough = clamp(mix(0.55, 0.98, gMask.r), 0.35, 0.99);
        float gAo = mix(1.0, gMask.g, uPbrAoStr);
        if (uPbr2On > 0.5 && rockMask > 0.01) {
          vec3 rw = triWeights(N, 5.5);
          vec3 rAlb = sampleTri(uPbr2Alb, vWorld, rw, uPbr2Scale, true);
          vec3 rMask = sampleTri(uPbr2Mask, vWorld, rw, uPbr2Scale, false);
          vec3 rN = sampleTriNormal(uPbr2Nrm, vWorld, N, rw, uPbr2Scale, uPbr2NrmStr);
          base = mix(gAlb, rAlb, rockMask);
          rough = mix(gRough, clamp(mix(0.46, 0.96, rMask.r), 0.3, 0.98), rockMask);
          ao = mix(gAo, mix(1.0, rMask.g, 0.9), rockMask);
          N = normalize(mix(gN, rN, rockMask));
        } else {
          vec3 procRock = mix(vec3(0.095, 0.090, 0.085), vec3(0.230, 0.215, 0.195), vnoise(wp * 0.33));
          base = mix(gAlb, procRock, rockMask);
          rough = gRough; ao = gAo; N = gN;
        }
        // Subtle sandy shoreline & sakura petal tint
        if (vWorld.y < -2.2) base = mix(vec3(0.30, 0.24, 0.15), vec3(0.44, 0.37, 0.25), n2);
        base *= (1.0 - 0.28 * uWet);
        rough = mix(rough, 0.36, uWet * 0.7);
      }
      ` : ''}
      if (!usedExtLand) {
        float fade = 1.0 - smoothstep(18.0, 110.0, dist);
        float fine = vnoise(wp * 2.3);
        float blade = vnoise(wp * vec2(9.0, 7.0));
        vec3 grass = mix(vec3(0.030, 0.075, 0.018), vec3(0.105, 0.165, 0.040), big);
        grass = mix(grass, vec3(0.230, 0.190, 0.075), smoothstep(0.52, 0.82, mid) * 0.75);
        vec3 soil = mix(vec3(0.105, 0.068, 0.040), vec3(0.190, 0.135, 0.085), fine);
        vec3 ground = mix(grass, soil, smoothstep(0.66, 0.84, vnoise(wp * 0.057 + 41.0) * 0.75 + mid * 0.25));
        vec3 rock = mix(vec3(0.095, 0.090, 0.085), vec3(0.230, 0.215, 0.195), vnoise(wp * 0.33) * 0.6 + fine * 0.4);
        ground = mix(ground, rock, smoothstep(0.10, 0.30, slope + (mid - 0.5) * 0.10));
        if (vWorld.y < -2.2) ground = mix(vec3(0.33, 0.27, 0.17), vec3(0.46, 0.39, 0.26), fine);
        base = ground * (1.0 + fade * ((fine - 0.5) * 0.55 + (blade - 0.5) * 0.70) + (mid - 0.5) * 0.22);
        N = normalize(N + vec3(vnoise(wp * 1.3 + 3.0) - 0.5, 0.0, vnoise(wp * 1.3 + 29.0) - 0.5) * 0.55 * fade);
        rough = mix(0.93, 0.45, uWet);
        base *= 1.0 - 0.25 * uWet;
      }
    } else if (mat >= 0.035 && mat < 0.05) {
      // Dedicated Poly Haven Triplanar ROCK (0.038: Mt. Fuji / cliffs / boulders) & WOOD (0.045: torii / timber / bark)
      bool usedExtTri = false;
      ${GFX_CAPS.multiMat ? `
      if (uPbrOn > 0.5) {
        usedExtTri = true;
        vec3 tw = triWeights(N, uPbrSharp);
        vec3 alb = uUseTriplanar > 0.5
          ? sampleTri(uPbrAlb, vWorld, tw, uPbrScale, true)
          : srgbToLin(texture2D(uPbrAlb, vWorld.xz * uPbrScale).rgb);
        vec3 mask = uUseTriplanar > 0.5
          ? sampleTri(uPbrMask, vWorld, tw, uPbrScale, false)
          : texture2D(uPbrMask, vWorld.xz * uPbrScale).rgb;
        N = uUseTriplanar > 0.5
          ? sampleTriNormal(uPbrNrm, vWorld, N, tw, uPbrScale, uPbrNrmStr)
          : N;
        float isSnow = smoothstep(0.68, 0.85, dot(vCol.rgb, vec3(0.333))) * step(mat, 0.042);
        vec3 tinted = alb * mix(vCol.rgb * 1.45, vec3(1.0), 0.35);
        base = mix(tinted, vCol.rgb, isSnow);
        rough = mix(clamp(mix(0.45, 0.96, mask.r), 0.28, 0.98), 0.55, isSnow);
        ao = mix(1.0, mask.g, uPbrAoStr);
        base *= (1.0 - 0.24 * uPbrWetResp * uWet);
        rough = mix(rough, 0.28, uPbrWetResp * uWet * 0.65);
      }
      ` : ''}
      if (!usedExtTri) {
        base = clamp(base + grain, 0.0, 1.0);
        rough = (uWet > 0.05) ? mix(0.80, 0.38, uWet) : 0.80;
        if (uWet > 0.05) base *= (1.0 - 0.16 * uWet);
        ao = mix(0.82, 1.0, clamp(N.y * 0.5 + 0.5, 0.0, 1.0));
      }
    } else if (isFoliage > 0.5) {
      // Blossom / Pine Foliage with delicate noise mottling + soft subsurface wrap
      base = clamp(base + grain * 0.65, 0.0, 1.0);
      rough = 0.76;
    } else {
      // Concrete, steel guardrails, bridge piers, grandstands, retaining walls
      bool usedExtConc = false;
      ${GFX_CAPS.multiMat ? `
      if (uPbrOn > 0.5) {
        usedExtConc = true;
        vec3 tw = triWeights(N, uPbrSharp);
        vec3 alb = uUseTriplanar > 0.5
          ? sampleTri(uPbrAlb, vWorld, tw, uPbrScale, true)
          : srgbToLin(texture2D(uPbrAlb, vWorld.xz * uPbrScale).rgb);
        vec3 mask = uUseTriplanar > 0.5
          ? sampleTri(uPbrMask, vWorld, tw, uPbrScale, false)
          : texture2D(uPbrMask, vWorld.xz * uPbrScale).rgb;
        N = uUseTriplanar > 0.5
          ? sampleTriNormal(uPbrNrm, vWorld, N, tw, uPbrScale, uPbrNrmStr)
          : N;
        base = alb * mix(vec3(1.0), vCol.rgb * 1.35, 0.72);
        rough = clamp(mix(0.42, 0.94, mask.r), 0.28, 0.96);
        ao = mix(1.0, mask.g, uPbrAoStr);
        base *= (1.0 - 0.26 * uPbrWetResp * uWet);
        rough = mix(rough, 0.24, uPbrWetResp * uWet * 0.68);
      }
      ` : ''}
      if (!usedExtConc) {
        base = clamp(base + grain, 0.0, 1.0);
        rough = (uWet > 0.05) ? mix(0.76, 0.34, uWet) : 0.76;
        if (uWet > 0.05) base *= (1.0 - 0.16 * uWet);
        float near = 1.0 - smoothstep(30.0, 190.0, dist);
        if (abs(N.y) < 0.6) {
          vec2 q = vec2(dot(vWorld.xz, normalize(vec2(-N.z, N.x) + 0.0001)), vWorld.y);
          vec2 cell = q / vec2(2.2, 1.25);
          vec2 e = min(fract(cell), 1.0 - fract(cell)) * vec2(2.2, 1.25);
          float seam = 1.0 - smoothstep(0.012, 0.045, min(e.x, e.y));
          float panel = hash21(floor(cell)) - 0.5;
          float streak = smoothstep(0.55, 0.9, vnoise(q * vec2(3.1, 0.22)));
          float grit = vnoise(q * 9.0) - 0.5;
          base *= 1.0 + near * (panel * 0.16 + grit * 0.22 - seam * 0.45 - streak * 0.22);
        } else {
          base *= 1.0 + near * ((vnoise(vWorld.xz * 7.0) - 0.5) * 0.24 - smoothstep(0.55, 0.85, vnoise(vWorld.xz * 0.6)) * 0.16);
        }
        ao = mix(0.84, 1.0, clamp(N.y * 0.5 + 0.5, 0.0, 1.0));
      }
    }

    // Real-time directional shadow factor
    float sh = sampleShadow(vWorld, N, uSunDir);

    // Direct Cook-Torrance PBR Sun Lighting
    vec3 direct = vec3(0.0);
    if (isFoliage > 0.5) {
      float ndl = max((dot(N, uSunDir) + 0.75) / 1.75, 0.34);
      direct = base * uSunColor * ndl * (0.45 + 0.55 * sh) * (1.0 - 0.58 * uNight);
    } else {
      direct = evalPBR(N, V, uSunDir, base, metallic, rough, uSunColor * 1.95 * (1.0 - 0.60 * uNight)) * sh;
    }

    // Hemisphere IBL Ambient + Environmental Reflection on Glossy Surfaces
    float hemiMix = isFoliage > 0.5 ? (N.y * 0.25 + 0.72) : (N.y * 0.5 + 0.5);
    vec3 hemi = mix(uGroundAmbient, uSkyHorizon * 0.52 + uSkyTop * 0.36, hemiMix);
    if (isFoliage > 0.5) hemi = max(hemi, mix(vec3(0.44, 0.35, 0.39), vec3(0.10, 0.12, 0.20), uNight));
    vec3 ambient = base * (1.0 - metallic * 0.6) * hemi * ao;
    if (rough < 0.45) {
      vec3 refl = sampleSky(reflect(-V, N), 0.0);
      vec3 F0 = mix(vec3(0.04), base, metallic);
      vec3 F = fresnelSchlickRoughness(max(dot(N, V), 0.0), F0, rough);
      ambient += refl * F * (1.0 - rough) * 0.78 * ao;
    }

    // Dynamic Car Headlight Cone projected onto road & world
    vec3 headLight = vec3(0.0);
    if (uHasHead > 0.5 && uHeadOn > 0.08 && dist < 135.0) {
      vec3 toP = vWorld - uHeadPos;
      float dH = length(toP);
      if (dH > 1.0 && dH < 78.0) {
        vec3 pd = toP / dH;
        float cone = smoothstep(0.75, 0.96, dot(pd, uHeadDir));
        float att = (1.0 - smoothstep(12.0, 78.0, dH)) * (1.0 / (1.0 + dH * 0.036));
        float front = max(dot(N, -pd), 0.22);
        vec3 hCol = vec3(1.0, 0.95, 0.84) * cone * att * front * uHeadOn * 2.55;
        headLight = base * hCol + evalPBR(N, V, -pd, base, metallic, max(rough, 0.12), hCol * 0.35);
      }
    }

    vec3 col = ambient + direct + emissive + headLight;

    // Exponential squared atmospheric fog blended into horizon sky
    float fogAmt = 1.0 - exp(-pow(dist * uFogDensity * (1.0 + uWet * 0.55), 1.65));
    vec3 fogTarget = mix(uFogColor, sampleSky(normalize(vWorld - uCamPos), 0.0), 0.28);
    col = mix(col, fogTarget, clamp(fogAmt, 0.0, 0.94));

    gl_FragColor = vec4(encodeOutput(col), 1.0);
  }
`;

const worldProg = createProgram(`
  attribute vec3 aPos;
  attribute vec3 aNorm;
  attribute vec2 aUV;
  attribute vec4 aCol;
  uniform mat4 uVP;
  varying vec3 vWorld;
  varying vec3 vNorm;
  varying vec2 vUV;
  varying vec4 vCol;
  void main() {
    vWorld = aPos;
    vNorm = aNorm;
    vUV = aUV;
    vCol = aCol;
    gl_Position = uVP * vec4(aPos, 1.0);
  }
`, WORLD_FS);

// 2b) Instanced World Prop Vertex Shader (reuses WORLD_FS!)
const instProg = createProgram(`
  attribute vec3 aPos;
  attribute vec3 aNorm;
  attribute vec2 aUV;
  attribute vec4 aCol;
  attribute vec4 aInstPos;  // xyz=pos, w=scale
  attribute vec4 aInstRot;  // x=yaw, yzw=colorTint
  uniform mat4 uVP;
  varying vec3 vWorld;
  varying vec3 vNorm;
  varying vec2 vUV;
  varying vec4 vCol;
  void main() {
    float c = cos(aInstRot.x), s = sin(aInstRot.x);
    vec3 lp = aPos * aInstPos.w;
    vec3 wp = vec3(lp.x * c - lp.z * s, lp.y, lp.x * s + lp.z * c) + aInstPos.xyz;
    vec3 wn = vec3(aNorm.x * c - aNorm.z * s, aNorm.y, aNorm.x * s + aNorm.z * c);
    vWorld = wp;
    vNorm = wn;
    vUV = aUV;
    vCol = vec4(aCol.rgb * aInstRot.yzw, aCol.a);
    gl_Position = uVP * vec4(wp, 1.0);
  }
`, WORLD_FS);

// 2b) Real Poly Haven 3D Model Shader (.pmesh interleaved pos3+nrm3+uv2, GPU-instanced)
const phModelProg = createProgram(`
  attribute vec3 aPos;
  attribute vec3 aNorm;
  attribute vec2 aUV;
  attribute vec4 aInstPos; // x, y, z, uniformScale
  attribute vec4 aInstRot; // yaw, tintR, tintG, tintB
  uniform mat4 uVP;
  varying vec3 vWorld;
  varying vec3 vNorm;
  varying vec2 vUV;
  varying vec3 vTint;
  void main() {
    float c = cos(aInstRot.x), s = sin(aInstRot.x);
    vec3 p = aPos * aInstPos.w;
    vec3 wp = aInstPos.xyz + vec3(p.x * c - p.z * s, p.y, p.x * s + p.z * c);
    vec3 wn = normalize(vec3(aNorm.x * c - aNorm.z * s, aNorm.y, aNorm.x * s + aNorm.z * c));
    vWorld = wp;
    vNorm = wn;
    vUV = aUV;
    vTint = aInstRot.yzw;
    gl_Position = uVP * vec4(wp, 1.0);
  }
`, `
  #ifdef GL_FRAGMENT_PRECISION_HIGH
    precision highp float;
  #else
    precision mediump float;
  #endif
  varying vec3 vWorld;
  varying vec3 vNorm;
  varying vec2 vUV;
  varying vec3 vTint;
  uniform vec3 uCamPos;
  uniform vec3 uGroundAmbient;
  uniform sampler2D uDiff;
  uniform sampler2D uNrm;
  uniform float uRoughness;
  uniform float uMetallic;
  uniform float uIsFoliage;
  uniform float uHasDiff;
  uniform float uHasNrm;
  uniform float uAlphaCut;
  uniform float uHasHead;
  uniform vec3 uHeadPos;
  uniform vec3 uHeadDir;
  uniform float uHeadOn;
  ${SKY_GLSL}
  ${SHADOW_GLSL}
  void main() {
    vec3 N = normalize(vNorm);
    vec3 V = normalize(uCamPos - vWorld);
    float dist = length(uCamPos - vWorld);
    vec4 dTex = texture2D(uDiff, vUV);
    if (uAlphaCut > 0.5 && dTex.a < 0.4) discard;
    if (dot(N, V) < 0.0) N = -N;
    vec3 base = uHasDiff > 0.5 ? pow(max(dTex.rgb, vec3(0.0)), vec3(2.2)) : vec3(0.32, 0.34, 0.32);
    base *= vTint;
    if (uHasNrm > 0.5 && dist < 180.0) {
      vec3 tn = texture2D(uNrm, vUV).xyz * 2.0 - 1.0;
      vec3 upRef = abs(N.y) > 0.92 ? vec3(1.0, 0.0, 0.0) : vec3(0.0, 1.0, 0.0);
      vec3 T = normalize(cross(upRef, N));
      vec3 B = cross(N, T);
      float nStr = mix(0.65, 0.0, smoothstep(80.0, 180.0, dist));
      N = normalize(N + (T * tn.x + B * tn.y) * nStr);
    }
    float rough = clamp(mix(uRoughness, uRoughness * 0.48, uWet), 0.14, 0.96);
    base *= (1.0 - 0.28 * uWet);
    float sh = sampleShadow(vWorld, N, uSunDir);
    vec3 direct;
    if (uIsFoliage > 0.5) {
      float ndl = max((dot(N, uSunDir) + 0.65) / 1.65, 0.28);
      direct = base * uSunColor * ndl * (0.45 + 0.55 * sh) * (1.0 - 0.55 * uNight);
    } else {
      direct = evalPBR(N, V, uSunDir, base, uMetallic, rough, uSunColor * 1.9 * (1.0 - 0.58 * uNight)) * sh;
    }
    float hemiMix = uIsFoliage > 0.5 ? (N.y * 0.25 + 0.72) : (N.y * 0.5 + 0.5);
    vec3 hemi = mix(uGroundAmbient, uSkyHorizon * 0.52 + uSkyTop * 0.36, hemiMix);
    float ao = mix(0.62, 1.0, clamp(N.y * 0.5 + 0.5, 0.0, 1.0));
    vec3 col = base * (1.0 - uMetallic * 0.55) * hemi * ao + direct;
    if (uHasHead > 0.5 && uHeadOn > 0.08 && dist < 110.0) {
      vec3 toP = vWorld - uHeadPos;
      float dH = length(toP);
      if (dH > 1.0 && dH < 68.0) {
        vec3 pd = toP / dH;
        float cone = smoothstep(0.75, 0.96, dot(pd, uHeadDir));
        float att = (1.0 - smoothstep(10.0, 68.0, dH)) / (1.0 + dH * 0.04);
        col += base * vec3(1.0, 0.95, 0.84) * cone * att * max(dot(N, -pd), 0.25) * uHeadOn * 2.2;
      }
    }
    float fogAmt = 1.0 - exp(-pow(dist * uFogDensity * (1.0 + uWet * 0.55), 1.65));
    vec3 fogTarget = mix(uFogColor, sampleSky(normalize(vWorld - uCamPos), 0.0), 0.28);
    col = mix(col, fogTarget, clamp(fogAmt, 0.0, 0.94));
    gl_FragColor = vec4(encodeOutput(col), 1.0);
  }
`);

const phShadowInstProg = createProgram(`
  attribute vec3 aPos;
  attribute vec2 aUV;
  attribute vec4 aInstPos;
  attribute vec4 aInstRot;
  uniform mat4 uVP;
  varying vec2 vUV;
  void main() {
    float c = cos(aInstRot.x), s = sin(aInstRot.x);
    vec3 p = aPos * aInstPos.w;
    vec3 wp = aInstPos.xyz + vec3(p.x * c - p.z * s, p.y, p.x * s + p.z * c);
    vUV = aUV;
    gl_Position = uVP * vec4(wp, 1.0);
  }
`, `
  precision mediump float;
  varying vec2 vUV;
  uniform sampler2D uDiff;
  uniform float uAlphaCut;
  void main() {
    if (uAlphaCut > 0.5 && texture2D(uDiff, vUV).a < 0.4) discard;
    gl_FragColor = vec4(1.0);
  }
`);

// 3) Car Full Cook-Torrance GGX Clearcoat PBR Shader (with GT3 Livery, Drilled Rotors, Center-Locks & Interior)
const carProg = createProgram(`
  attribute vec3 aPos;
  attribute vec3 aNorm;
  attribute float aMat; // 0=paint, 1=glass, 2=carbon, 3=chrome/alloy, 4=headlight, 5=taillight, 6=tire, 7=caliper-red, 8=rotor, 9=centerlock, 10=interior, 11=gunmetal-rim, 12=fia-rain-led
  uniform mat4 uVP;
  uniform mat4 uModel;
  varying vec3 vWorld;
  varying vec3 vNorm;
  varying float vMat;
  varying float vAO;
  varying float vLocalY;
  varying vec3 vLocalPos;
  void main() {
    vLocalPos = aPos;
    vLocalY = aPos.y;
    vec4 wpos = uModel * vec4(aPos, 1.0);
    vWorld = wpos.xyz;
    vNorm = normalize(mat3(uModel) * aNorm);
    vAO = min(length(aNorm), 1.0);
    vMat = aMat;
    gl_Position = uVP * wpos;
  }
`, `
  precision mediump float;
  varying vec3 vWorld;
  varying vec3 vNorm;
  varying float vMat;
  varying float vAO;
  varying float vLocalY;
  varying vec3 vLocalPos;
  uniform vec3 uCamPos;
  uniform vec3 uPaint;
  uniform vec3 uGroundAmbient;
  uniform float uBrake;
  uniform float uHeadOn;
  uniform float uEV;
  uniform float uLivery;
  uniform float uAlpha;
  ${SKY_GLSL}
  ${SHADOW_GLSL}
  void main() {
    vec3 N = normalize(vNorm);
    vec3 V = normalize(uCamPos - vWorld);
    vec3 R = reflect(-V, N);
    float ndv = max(dot(N, V), 0.001);
    vec3 envRefl = sampleSky(R, 1.0);
    // Road + treeline below the horizon gives paint and glass their contrast line
    float skyline = smoothstep(-0.02, 0.09, R.y);
    vec3 roadRefl = mix(vec3(0.018, 0.019, 0.021), vec3(0.085, 0.078, 0.070), smoothstep(-0.05, -0.55, R.y)) * (1.0 - 0.7 * uNight);
    envRefl = mix(roadRefl, envRefl, skyline);
    // Long soft highlight that runs along the body panels
    envRefl += (uSkyHorizon + uSunColor) * 0.18 * smoothstep(0.16, 0.24, R.y) * (1.0 - smoothstep(0.30, 0.46, R.y)) * (1.0 - 0.7 * uNight);
    vec3 hemi = mix(uGroundAmbient, uSkyHorizon * 0.56 + uSkyTop * 0.36, N.y * 0.5 + 0.5);
    float sh = sampleShadow(vWorld, N, uSunDir);
    float ao = mix(0.46, 1.0, smoothstep(0.08, 0.72, vLocalY));
    vec3 col = vec3(0.0);
    float outAlpha = uAlpha > 0.01 ? uAlpha : 1.0;

    if (vMat < 0.5) {
      // Metallic Clearcoat Car Paint + optional GT3 Cup Diagonal Racing Livery
      float flake = fract(sin(dot(floor(vLocalPos * 160.0), vec3(12.9898, 78.233, 37.719))) * 43758.5453);
      vec3 base = pow(max(uPaint, vec3(0.001)), vec3(1.18)) * (0.975 + 0.05 * flake);
      if (uLivery > 0.5) {
        // Sweeping diagonal chevron racing stripes across doors/hood/roof (inspired by GT3 Cup reference)
        float diag = abs(vLocalPos.x) * 1.1 + vLocalPos.z * 0.72 - vLocalPos.y * 0.55;
        float stripeA = smoothstep(0.32, 0.36, fract(diag * 1.15)) * (1.0 - smoothstep(0.50, 0.54, fract(diag * 1.15)));
        float thinLines = step(0.52, fract(diag * 9.5)) * smoothstep(-1.4, 0.2, vLocalPos.z) * (1.0 - smoothstep(0.45, 0.9, vLocalPos.z));
        float hoodCenter = (1.0 - smoothstep(0.07, 0.09, abs(vLocalPos.x))) * smoothstep(0.45, 1.0, vLocalPos.z);
        float rearBand = (1.0 - smoothstep(-1.85, -1.75, vLocalPos.z)) * smoothstep(0.28, 0.42, vLocalPos.y) * (1.0 - smoothstep(0.60, 0.68, vLocalPos.y));
        vec3 accent = mix(vec3(1.0, 0.32, 0.04), vec3(1.0, 0.76, 0.08), clamp(abs(vLocalPos.x) * 0.4, 0.0, 1.0));
        float warmth = uPaint.r - uPaint.b;
        if (warmth < 0.15) accent = vec3(0.96, 0.14, 0.32);
        float mask = clamp(stripeA * 0.85 + thinLines * 0.38 + hoodCenter * 0.90 + rearBand * 0.82, 0.0, 1.0);
        base = mix(base, accent, mask);
      }
      float rough = mix(0.22, 0.12, uWet);
      float metallic = 0.48;
      vec3 direct = evalPBR(N, V, uSunDir, base, metallic, rough, uSunColor * 1.85 * (1.0 - 0.5 * uNight)) * sh;
      vec3 coatDirect = evalPBR(N, V, uSunDir, vec3(1.0), 0.0, 0.048, uSunColor * 1.35 * (1.0 - 0.5 * uNight)) * sh;
      vec3 Fcoat = fresnelSchlickRoughness(ndv, vec3(0.04), 0.045);
      vec3 diffuseIBL = base * hemi * ao * mix(0.55, 1.0, pow(ndv, 0.6));
      vec3 specIBL = envRefl * (0.035 + Fcoat * 0.72 + uWet * 0.08) * mix(0.6, 1.0, ao);
      col = diffuseIBL * mix(1.0, 0.72, uEnvOn) + specIBL * mix(1.0, 0.42, uEnvOn) + direct * mix(0.85, 0.45, uEnvOn) + coatDirect * mix(0.45, 0.16, uEnvOn);
    } else if (vMat < 1.5) {
      // Dark Motorsport Tinted Windshield & Glass (sleek glossy Fresnel reflection)
      vec3 tint = vec3(0.012, 0.016, 0.024);
      vec3 direct = evalPBR(N, V, uSunDir, tint, 0.0, 0.036, uSunColor * 2.4) * sh;
      vec3 F = fresnelSchlickRoughness(ndv, vec3(0.05), 0.036);
      col = mix(tint * (hemi * 0.8 + 0.1), envRefl * 0.68, clamp(0.18 + F.r * 0.58, 0.0, 0.72)) + direct;
    } else if (vMat < 2.5) {
      // Satin Woven Carbon Fiber (3D weave — clean on flat wing endplates, splitters & louvers)
      float w1 = sin((vLocalPos.x + vLocalPos.y + vLocalPos.z) * 58.0);
      float w2 = sin((vLocalPos.x - vLocalPos.y + vLocalPos.z) * 58.0);
      float weave = (w1 * w2 * 0.5 + 0.5) * 0.016;
      vec3 c = vec3(0.034, 0.036, 0.042) + weave;
      vec3 direct = evalPBR(N, V, uSunDir, c, 0.25, 0.34, uSunColor * 1.65) * sh;
      vec3 F = fresnelSchlickRoughness(ndv, vec3(0.04), 0.34);
      col = c * hemi * ao + envRefl * F * 0.24 * ao + direct;
    } else if (vMat < 3.5) {
      // Brushed Forged Alloy / Titanium Exhaust Tips
      vec3 metal = vec3(0.78, 0.80, 0.85);
      vec3 direct = evalPBR(N, V, uSunDir, metal, 0.95, 0.17, uSunColor * 2.2) * sh;
      vec3 F = fresnelSchlickRoughness(ndv, metal, 0.17);
      col = metal * hemi * 0.36 * ao + envRefl * F * 0.90 * ao + direct;
    } else if (vMat < 4.5) {
      // HDR LED Headlights (4-point GT3 DRL signature!)
      vec3 hc = mix(vec3(1.0, 0.96, 0.88), vec3(0.45, 0.94, 1.0), uEV);
      col = hc * (1.8 + uHeadOn * 3.6);
    } else if (vMat < 5.5) {
      // HDR LED Taillights / Continuous Rear Lightbar (progressive via uBrake!)
      vec3 tc = mix(vec3(1.0, 0.04, 0.11), vec3(0.12, 0.85, 1.0), uEV * (1.0 - uBrake * 0.85));
      col = tc * (1.25 + uBrake * 4.4 + uNight * 1.4);
    } else if (vMat < 6.5) {
      // Low-Profile Slick Rubber Tire + Crisp Yellow Racing Sidewall Accent!
      float rad = length(vLocalPos.yz);
      float isSidewall = smoothstep(0.42, 0.72, abs(N.x));
      float ang = atan(vLocalPos.y, vLocalPos.z);
      float band = step(0.296, rad) * (1.0 - step(0.316, rad)) * step(0.42, sin(ang * 2.0) * 0.5 + 0.5);
      vec3 tire = mix(vec3(0.032, 0.034, 0.038), vec3(0.95, 0.80, 0.14), band * isSidewall * 0.85);
      vec3 direct = evalPBR(N, V, uSunDir, tire, 0.0, 0.86, uSunColor * 1.25) * sh;
      col = tire * hemi * ao + direct;
    } else if (vMat < 7.5) {
      // Anodized Brembo Brake Caliper (Gold/Bronze racing metallic look from reference!)
      vec3 cal = vec3(0.76, 0.68, 0.50);
      vec3 direct = evalPBR(N, V, uSunDir, cal, 0.78, 0.28, uSunColor * 2.1) * sh;
      col = cal * hemi * 0.72 + direct;
    } else if (vMat < 8.5) {
      // Cross-Drilled & Slotted Metallic Brake Rotor Disc!
      float r = length(vLocalPos.yz);
      float ang = atan(vLocalPos.y, vLocalPos.z);
      float drill = step(0.65, sin(r * 130.0)) * step(0.72, sin(ang * 22.0));
      float slot = step(0.93, sin(ang * 8.0 + r * 28.0));
      float sheen = 0.88 + 0.12 * sin(r * 190.0);
      vec3 rotor = mix(vec3(0.64, 0.66, 0.70) * sheen, vec3(0.07, 0.07, 0.08), max(drill, slot * 0.8));
      vec3 direct = evalPBR(N, V, uSunDir, rotor, 0.92, 0.22, uSunColor * 2.1) * sh;
      col = rotor * hemi * 0.55 + envRefl * 0.35 + direct;
    } else if (vMat < 9.5) {
      // Anodized Red Center-Lock Wheel Hub Nut!
      vec3 hub = vec3(0.92, 0.10, 0.12);
      vec3 direct = evalPBR(N, V, uSunDir, hub, 0.88, 0.20, uSunColor * 2.2) * sh;
      col = hub * hemi * 0.65 + direct;
    } else if (vMat < 10.5) {
      // Interior Dark Alcantara / Roll Cage Steel / Dashboard
      vec3 intC = vec3(0.055, 0.058, 0.066);
      vec3 direct = evalPBR(N, V, uSunDir, intC, 0.05, 0.88, uSunColor * 1.1) * sh;
      col = intC * hemi * 0.8 + direct;
    } else if (vMat < 11.5) {
      // Satin Gunmetal Forged Racing Rim (GT3 Cup Reference Wheel Finish!)
      vec3 gun = vec3(0.24, 0.26, 0.30);
      vec3 direct = evalPBR(N, V, uSunDir, gun, 0.90, 0.24, uSunColor * 2.15) * sh;
      vec3 F = fresnelSchlickRoughness(ndv, gun, 0.24);
      col = gun * hemi * 0.45 * ao + envRefl * F * 0.75 * ao + direct;
    } else {
      // Center Rear FIA Rain / Brake Flashing LED Strip
      float flash = (uBrake > 0.2) ? (0.65 + 0.35 * sin(uTime * 22.0)) : 0.25;
      col = vec3(1.0, 0.06, 0.10) * (1.2 + flash * 3.8);
    }

    float dist = length(uCamPos - vWorld);
    float fogAmt = 1.0 - exp(-pow(dist * uFogDensity * 0.9, 1.65));
    col = mix(col, uFogColor, clamp(fogAmt, 0.0, 0.8));

    col *= vMat > 3.5 && vMat < 5.5 ? 1.0 : mix(0.25, 1.0, vAO);
    gl_FragColor = vec4(encodeOutput(col), outAlpha);
  }
`);

// 4) Soft Particle / Decal / Shadow / Flare Shader
const fxProg = createProgram(`
  attribute vec3 aPos;
  attribute vec2 aUV;
  attribute vec4 aCol;
  uniform mat4 uVP;
  varying vec2 vUV;
  varying vec4 vCol;
  void main() {
    vUV = aUV;
    vCol = aCol;
    gl_Position = uVP * vec4(aPos, 1.0);
  }
`, `
  precision mediump float;
  varying vec2 vUV;
  varying vec4 vCol;
  uniform sampler2D uTex;
  void main() {
    vec4 t = texture2D(uTex, vUV);
    float a = t.a * vCol.a;
    if (a < 0.015) discard;
    gl_FragColor = vec4(t.rgb * vCol.rgb, a);
  }
`);

// 5) Post-Processing Shaders (Bright-Pass, Separable Gaussian Blur, ACES + FXAA + Color Grade + Motion Blur Composite)
const QUAD_VS = `
  attribute vec2 aPos;
  varying vec2 vUV;
  void main() {
    vUV = aPos * 0.5 + 0.5;
    gl_Position = vec4(aPos, 0.0, 1.0);
  }
`;

const brightProg = createProgram(QUAD_VS, `
  precision mediump float;
  varying vec2 vUV;
  uniform sampler2D uScene;
  vec3 decodeHDR(vec3 s) { return pow(s, vec3(2.2)) / 0.42; }
  void main() {
    vec3 col = decodeHDR(texture2D(uScene, vUV).rgb);
    float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
    // Soft knee bloom threshold — catches sun, headlights, brake lights, neon skyline!
    float knee = smoothstep(0.95, 1.85, lum);
    gl_FragColor = vec4(clamp(col * knee * 0.35, 0.0, 1.0), 1.0);
  }
`);

const blurProg = createProgram(QUAD_VS, `
  precision mediump float;
  varying vec2 vUV;
  uniform sampler2D uTex;
  uniform vec2 uDir;
  void main() {
    vec3 c = texture2D(uTex, vUV).rgb * 0.227027;
    c += texture2D(uTex, vUV + uDir * 1.384615).rgb * 0.316216;
    c += texture2D(uTex, vUV - uDir * 1.384615).rgb * 0.316216;
    c += texture2D(uTex, vUV + uDir * 3.230769).rgb * 0.070270;
    c += texture2D(uTex, vUV - uDir * 3.230769).rgb * 0.070270;
    gl_FragColor = vec4(c, 1.0);
  }
`);

const compositeProg = createProgram(QUAD_VS, `
  precision mediump float;
  #ifdef GL_FRAGMENT_PRECISION_HIGH
  #define DEPTH_P highp
  #else
  #define DEPTH_P mediump
  #endif
  varying vec2 vUV;
  uniform DEPTH_P sampler2D uDepth;
  uniform float uSSAO;
  uniform float uDofFocus;
  uniform sampler2D uScene;
  uniform sampler2D uBloom;
  uniform vec2 uInvRes;
  uniform float uBloomStr;
  uniform float uFxaaOn;
  uniform float uMotionBlur;
  uniform float uNight;
  uniform vec3 uGradeTint;
  uniform float uVignette;
  uniform float uRain;
  uniform float uTime;

  // xy = refraction offset, z = drop rim mask
  vec3 rainDrops(vec2 uv, float cells, float speed) {
    vec2 g = uv * vec2(cells * 1.8, cells);
    g.y += uTime * speed;
    vec2 id = floor(g), f = fract(g) - 0.5;
    float h = fract(sin(dot(mod(id, 64.0), vec2(12.99, 78.23))) * 437.58);
    if (h < 0.88) return vec3(0.0);
    vec2 d = f - (vec2(fract(h * 17.0), fract(h * 31.0)) - 0.5) * 0.4;
    float r = 0.16 + 0.14 * fract(h * 53.0);
    float m = smoothstep(r, r * 0.6, length(d));
    return vec3(-d * m * 0.11, m * smoothstep(r * 0.4, r, length(d)));
  }

  // view-space distance from the depth buffer (near 0.35, far 3200)
  float viewZ(vec2 uv) {
    DEPTH_P float d = texture2D(uDepth, uv).r;
    DEPTH_P float z = 2240.0 / (3200.35 - (d * 2.0 - 1.0) * 3199.65);
    return z;
  }
  // Screen-space ambient occlusion: 1/z is linear across a flat surface, so only real creases darken
  float ssao(vec2 uv) {
    float z = viewZ(uv);
    if (z > 80.0) return 1.0;
    float rad = clamp(0.55 / (z * uInvRes.y), 2.0, 26.0);
    float turn = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) * 0.785;
    float occ = 0.0;
    for (int i = 0; i < 4; i++) {
      float a = float(i) * 0.785398 + turn;
      vec2 o = vec2(cos(a), sin(a)) * uInvRes * rad * (i < 2 ? 1.0 : 0.55);
      float za = viewZ(uv + o), zb = viewZ(uv - o);
      float dz = z - 2.0 / (1.0 / za + 1.0 / zb);
      occ += smoothstep(0.03 + z * 0.001, 0.40, dz) * (1.0 - smoothstep(0.9, 2.4, dz));
    }
    return 1.0 - occ * 0.19 * (1.0 - smoothstep(55.0, 80.0, z));
  }

  vec3 decodeHDR(vec3 s) { return pow(max(s, 0.0), vec3(2.2)) / 0.42; }
  vec3 sampleScene(vec2 uv) { return decodeHDR(texture2D(uScene, clamp(uv, 0.0, 1.0)).rgb); }

  void main() {
    vec3 drop = vec3(0.0);
    if (uRain > 0.5) drop = rainDrops(vUV, 9.0, 0.10) + rainDrops(vUV, 17.0, 0.04);
    vec2 uv = vUV + drop.xy;
    vec3 col;
    if (uFxaaOn > 0.5) {
      // Lightweight FXAA-style luminance edge smoothing
      vec3 cM = sampleScene(uv);
      vec3 cN = sampleScene(uv + vec2(0.0, -uInvRes.y));
      vec3 cS = sampleScene(uv + vec2(0.0,  uInvRes.y));
      vec3 cW = sampleScene(uv + vec2(-uInvRes.x, 0.0));
      vec3 cE = sampleScene(uv + vec2( uInvRes.x, 0.0));
      vec3 lw = vec3(0.299, 0.587, 0.114);
      float lM = dot(cM, lw), lN = dot(cN, lw), lS = dot(cS, lw), lW = dot(cW, lw), lE = dot(cE, lw);
      float lMin = min(lM, min(min(lN, lS), min(lW, lE)));
      float lMax = max(lM, max(max(lN, lS), max(lW, lE)));
      float edge = smoothstep(0.06, 0.24, lMax - lMin);
      vec3 avg = (cN + cS + cW + cE) * 0.25;
      col = mix(cM, avg, edge * 0.42) + clamp(cM - avg, -0.12, 0.12) * (1.0 - edge) * 0.45;
      col = max(col, 0.0);
    } else {
      col = sampleScene(uv);
    }

    // Subtle radial speed motion blur (only active at high speed / Nitro on HIGH!)
    if (uMotionBlur > 0.01) {
      vec2 dir = (vUV - 0.5) * uMotionBlur * 0.022;
      vec3 mb = col * 0.40;
      mb += sampleScene(uv - dir * 0.5) * 0.25;
      mb += sampleScene(uv - dir * 1.0) * 0.20;
      mb += sampleScene(uv - dir * 1.6) * 0.15;
      col = mb;
    }

    if (uSSAO > 0.5) col *= ssao(uv);

    // Depth of field: blur only what lies well beyond the focused car
    if (uDofFocus > 0.0) {
      float coc = smoothstep(uDofFocus * 1.7, uDofFocus * 7.0, viewZ(uv));
      if (coc > 0.02) {
        vec3 sum = col;
        for (int i = 0; i < 8; i++) {
          float a = float(i) * 0.785398;
          sum += sampleScene(uv + vec2(cos(a), sin(a)) * uInvRes * 4.5 * coc);
        }
        col = sum / 9.0;
      }
    }

    col += drop.z * 0.03;

    // Add soft multi-pass Bloom
    if (uBloomStr > 0.01) {
      col += texture2D(uBloom, uv).rgb * uBloomStr;
    }

    // ACES Filmic Tone Mapping
    const float a = 2.51, b = 0.03, c = 2.43, d = 0.59, e = 0.14;
    col = clamp((col * (a * col + b)) / (col * (c * col + d) + e), 0.0, 1.0);

    // Cinematic Color Grading (time-of-day tint + subtle contrast + vibrance)
    col *= uGradeTint;
    float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
    col = mix(vec3(lum), col, mix(1.12, 1.18, 1.0 - uNight));
    col = clamp(col, 0.0, 1.0);
    col = mix(col, col * col * (3.0 - 2.0 * col), 0.22);

    // Subtle cinematic vignette
    float distC = length(vUV - 0.5);
    col *= 1.0 - smoothstep(0.42, 0.88, distC) * uVignette;

    // Final sRGB encode
    gl_FragColor = vec4(pow(col, vec3(1.0 / 2.2)), 1.0);
  }
`);

/* =====================================================================
   5. PROCEDURAL PBR TEXTURES (ALBEDO + NORMAL + ROUGHNESS/METAL/AO)
   ===================================================================== */
function makeTexture(canvasEl, repeat = true) {
  const tex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, canvasEl);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, repeat ? gl.REPEAT : gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, repeat ? gl.REPEAT : gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  if (anisoExt) gl.texParameterf(gl.TEXTURE_2D, anisoExt.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(GFX_PRESETS[gfxQuality].aniso, maxAniso));
  gl.generateMipmap(gl.TEXTURE_2D);
  return tex;
}

function createRoadPBRMaps() {
  const W = 512, H = 512;
  const cAlb = document.createElement('canvas'); cAlb.width = W; cAlb.height = H;
  const ctx = cAlb.getContext('2d');
  const cRMA = document.createElement('canvas'); cRMA.width = W; cRMA.height = H;
  const ctxR = cRMA.getContext('2d');
  const cNrm = document.createElement('canvas'); cNrm.width = W; cNrm.height = H;
  const ctxN = cNrm.getContext('2d');

  // Heightfield buffer for true derivative-based asphalt Normal map!
  const hBuf = new Float32Array(W * H);
  const rng = mulberry32(4211);

  // Base tarmac
  ctx.fillStyle = '#24262c';
  ctx.fillRect(0, 0, W, H);
  // Subtle rubber tire tracks in both lanes
  const g1 = ctx.createLinearGradient(0, 0, W, 0);
  g1.addColorStop(0.0, 'rgba(16,17,21,0.52)');
  g1.addColorStop(0.16, 'rgba(42,44,50,0.0)');
  g1.addColorStop(0.28, 'rgba(11,12,15,0.46)');
  g1.addColorStop(0.42, 'rgba(42,44,50,0.0)');
  g1.addColorStop(0.58, 'rgba(42,44,50,0.0)');
  g1.addColorStop(0.72, 'rgba(11,12,15,0.46)');
  g1.addColorStop(0.84, 'rgba(42,44,50,0.0)');
  g1.addColorStop(1.0, 'rgba(16,17,21,0.52)');
  ctx.fillStyle = g1;
  ctx.fillRect(0, 0, W, H);

  // Multi-scale aggregate grain + height + roughness/AO
  const imgA = ctx.getImageData(0, 0, W, H);
  const imgR = ctxR.createImageData(W, H);
  const da = imgA.data, dr = imgR.data;
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const idx = y * W + x;
      const i = idx * 4;
      const fine = (rng() - 0.5);
      const med = Math.sin(x * 0.14 + Math.cos(y * 0.08) * 1.4) * Math.cos(y * 0.11);
      const h = clamp(0.5 + fine * 0.36 + med * 0.08, 0, 1);
      hBuf[idx] = h;
      const n = fine * 30 + med * 6;
      da[i]   = clamp(da[i] + n, 0, 255);
      da[i+1] = clamp(da[i+1] + n, 0, 255);
      da[i+2] = clamp(da[i+2] + n + 1, 0, 255);
      // Tire-wear lanes slightly smoother (lower roughness) & darker AO
      const laneDist = Math.min(Math.abs(x - 144), Math.abs(x - 368));
      const wear = Math.exp(-laneDist * laneDist / 2600);
      const edgeAO = smoothstep(0, 28, Math.min(x, W - 1 - x));
      const rough = clamp(0.78 - wear * 0.24 + fine * 0.12, 0.28, 0.96);
      const ao = clamp(0.68 + edgeAO * 0.26 + (h - 0.5) * 0.18, 0.48, 1.0);
      dr[i] = Math.round(rough * 255);
      dr[i+1] = 0; // non-metallic
      dr[i+2] = Math.round(ao * 255);
      dr[i+3] = 255;
    }
  }
  ctx.putImageData(imgA, 0, 0);
  ctxR.putImageData(imgR, 0, 0);

  // Subtle horizontal asphalt expansion tar joint
  ctx.fillStyle = 'rgba(12, 13, 16, 0.58)';
  ctx.fillRect(0, 254, W, 3);
  ctxR.fillStyle = 'rgb(75, 0, 145)'; // glossier tar, recessed AO
  ctxR.fillRect(0, 254, W, 3);

  // Crisp Japanese outer solid white shoulder lines + shoulder rumble strips
  ctx.fillStyle = 'rgba(238, 240, 236, 0.92)';
  ctx.fillRect(20, 0, 11, H);
  ctx.fillRect(W - 31, 0, 11, H);
  ctx.fillStyle = 'rgba(205, 205, 210, 0.30)';
  ctx.fillRect(9, 0, 4, H);
  ctx.fillRect(W - 13, 0, 4, H);
  // Subtle road-paint smoothness in roughness map
  ctxR.fillStyle = 'rgb(96, 0, 250)';
  ctxR.fillRect(20, 0, 11, H);
  ctxR.fillRect(W - 31, 0, 11, H);

  // Amber Japanese center dashed highway lane line
  ctx.fillStyle = 'rgba(250, 216, 128, 0.94)';
  for (let y = 16; y < H; y += 128) {
    ctx.fillRect(250, y, 12, 68);
    ctxR.fillRect(250, y, 12, 68);
  }
  // Subtle white lane-guide chevrons / subtle cat-eye studs
  ctx.fillStyle = 'rgba(255, 248, 220, 0.85)';
  for (let y = 104; y < H; y += 128) {
    ctx.fillRect(254, y, 4, 8);
  }

  // Convert heightfield to tangent-space Normal map
  const imgN = ctxN.createImageData(W, H);
  const dn = imgN.data;
  const strength = 2.4;
  for (let y = 0; y < H; y++) {
    const ym = (y - 1 + H) % H, yp = (y + 1) % H;
    for (let x = 0; x < W; x++) {
      const xm = (x - 1 + W) % W, xp = (x + 1) % W;
      const dx = (hBuf[y * W + xp] - hBuf[y * W + xm]) * strength;
      const dy = (hBuf[yp * W + x] - hBuf[ym * W + x]) * strength;
      const l = Math.hypot(dx, dy, 1.0);
      const i = (y * W + x) * 4;
      dn[i]   = Math.round(((-dx / l) * 0.5 + 0.5) * 255);
      dn[i+1] = Math.round(((-dy / l) * 0.5 + 0.5) * 255);
      dn[i+2] = Math.round(((1.0 / l) * 0.5 + 0.5) * 255);
      dn[i+3] = 255;
    }
  }
  ctxN.putImageData(imgN, 0, 0);

  return {
    albedo: makeTexture(cAlb, true),
    normal: makeTexture(cNrm, true),
    rma: makeTexture(cRMA, true)
  };
}

function createCityPBRMaps() {
  const W = 512, H = 512;
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const ctx = c.getContext('2d');
  const cN = document.createElement('canvas'); cN.width = W; cN.height = H;
  const ctxN = cN.getContext('2d');
  const rng = mulberry32(8871);
  const cols = 6, rows = 8, cw = W / cols, ch = H / rows;
  ctx.fillStyle = '#8d8f91'; ctx.fillRect(0, 0, W, H);
  ctxN.fillStyle = 'rgb(128,128,255)'; ctxN.fillRect(0, 0, W, H);
  for (let i = 0; i < 2600; i++) { // concrete grain
    const g = 128 + Math.floor(rng() * 30);
    ctx.fillStyle = `rgb(${g},${g+1},${g+3})`; ctx.fillRect(rng() * W, rng() * H, 2, 2);
  }
  for (let r = 0; r < rows; r++) {
    const y = r * ch;
    ctx.fillStyle = '#a9aaab'; ctx.fillRect(0, y, W, 7);      // floor slab
    ctx.fillStyle = '#55585c'; ctx.fillRect(0, y + 7, W, 3);  // shadow under slab
    ctxN.fillStyle = 'rgb(128,176,246)'; ctxN.fillRect(0, y, W, 4);
    ctxN.fillStyle = 'rgb(128,80,246)'; ctxN.fillRect(0, y + 6, W, 4);
    for (let k = 0; k < cols; k++) {
      const x = k * cw + 9, wy = y + 14, ww = cw - 18, wh = ch - 22;
      ctx.fillStyle = '#4b4e53'; ctx.fillRect(x - 3, wy - 3, ww + 6, wh + 6); // frame
      if (rng() > 0.80) {
        ctx.fillStyle = rng() > 0.3 ? '#d6b878' : '#e0c9a0';
      } else {
        const g = ctx.createLinearGradient(0, wy, 0, wy + wh);
        const t = Math.floor(rng() * 10);
        g.addColorStop(0, `rgb(${34+t},${46+t},${58+t})`);
        g.addColorStop(1, `rgb(${18+t},${25+t},${34+t})`);
        ctx.fillStyle = g;
      }
      ctx.fillRect(x, wy, ww, wh);
      ctx.fillStyle = '#44474c'; ctx.fillRect(x + ww / 2 - 1, wy, 3, wh);  // centre mullion
      ctx.fillRect(x, wy + wh * 0.3, ww, 2);
      ctxN.fillStyle = 'rgb(188,128,238)'; ctxN.fillRect(x - 3, wy, 3, wh);
      ctxN.fillStyle = 'rgb(68,128,238)'; ctxN.fillRect(x + ww, wy, 3, wh);
      ctxN.fillStyle = 'rgb(128,68,238)'; ctxN.fillRect(x, wy - 3, ww, 3);
      ctxN.fillStyle = 'rgb(128,188,238)'; ctxN.fillRect(x, wy + wh, ww, 3);
    }
  }
  return { albedo: makeTexture(c, true), normal: makeTexture(cN, true) };
}

function createSoftCircleTexture() {
  const c = document.createElement('canvas');
  c.width = 128; c.height = 128;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(64, 64, 2, 64, 64, 62);
  g.addColorStop(0, 'rgba(255,255,255,1.0)');
  g.addColorStop(0.35, 'rgba(255,255,255,0.68)');
  g.addColorStop(0.75, 'rgba(255,255,255,0.16)');
  g.addColorStop(1, 'rgba(255,255,255,0.0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  return makeTexture(c, false);
}

function createPetalTexture() {
  const c = document.createElement('canvas');
  c.width = 64; c.height = 64;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 64, 64);
  ctx.fillStyle = '#ffc0d6';
  ctx.beginPath();
  ctx.moveTo(32, 56);
  ctx.bezierCurveTo(6, 40, 8, 12, 26, 12);
  ctx.lineTo(32, 20);
  ctx.lineTo(38, 12);
  ctx.bezierCurveTo(56, 12, 58, 40, 32, 56);
  ctx.fill();
  return makeTexture(c, false);
}

function createSolidTexture() {
  const c = document.createElement('canvas');
  c.width = 4; c.height = 4;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, 4, 4);
  return makeTexture(c, false);
}

const ROAD_MAPS = createRoadPBRMaps();
const TEX_ROAD = ROAD_MAPS.albedo;
const TEX_ROAD_NRM = ROAD_MAPS.normal;
const TEX_ROAD_RMA = ROAD_MAPS.rma;
const CITY_MAPS = createCityPBRMaps();
const TEX_CITY = CITY_MAPS.albedo;
const TEX_CITY_NRM = CITY_MAPS.normal;
const TEX_SMOKE = createSoftCircleTexture();
const TEX_PETAL = createPetalTexture();
const TEX_WHITE = createSolidTexture();

/* =====================================================================
   6. MESH BUILDER HELPERS
   ===================================================================== */
class MeshBuilder {
  constructor() { this.data = []; }
  vert(x, y, z, nx, ny, nz, u, v, r, g, b, a) {
    this.data.push(x, y, z, nx, ny, nz, u, v, r, g, b, a);
  }
  tri(p0, p1, p2, n, uvs, col, mat) {
    const nn = n || normalize3(cross3(sub3(p1, p0), sub3(p2, p0)));
    this.vert(p0[0], p0[1], p0[2], nn[0], nn[1], nn[2], uvs[0][0], uvs[0][1], col[0], col[1], col[2], mat);
    this.vert(p1[0], p1[1], p1[2], nn[0], nn[1], nn[2], uvs[1][0], uvs[1][1], col[0], col[1], col[2], mat);
    this.vert(p2[0], p2[1], p2[2], nn[0], nn[1], nn[2], uvs[2][0], uvs[2][1], col[0], col[1], col[2], mat);
  }
  quad(p0, p1, p2, p3, uvs, col, mat, n=null) {
    const nn = n || normalize3(cross3(sub3(p1, p0), sub3(p2, p0)));
    this.tri(p0, p1, p2, nn, [uvs[0], uvs[1], uvs[2]], col, mat);
    this.tri(p0, p2, p3, nn, [uvs[0], uvs[2], uvs[3]], col, mat);
  }
  box(cx, cy, cz, sx, sy, sz, yaw, col, mat, uvScaleX=1, uvScaleY=1) {
    const hx = sx*0.5, hy = sy*0.5, hz = sz*0.5;
    const c = Math.cos(yaw), s = Math.sin(yaw);
    const xf = (lx, ly, lz) => [cx + lx*c - lz*s, cy + ly, cz + lx*s + lz*c];
    const p = [
      xf(-hx,-hy,-hz), xf( hx,-hy,-hz), xf( hx, hy,-hz), xf(-hx, hy,-hz),
      xf(-hx,-hy, hz), xf( hx,-hy, hz), xf( hx, hy, hz), xf(-hx, hy, hz)
    ];
    const uv = [[0,0],[uvScaleX,0],[uvScaleX,uvScaleY],[0,uvScaleY]];
    const uvTop = [[0,0],[1,0],[1,1],[0,1]];
    this.quad(p[4], p[5], p[6], p[7], uv, col, mat); // +Z
    this.quad(p[1], p[0], p[3], p[2], uv, col, mat); // -Z
    this.quad(p[5], p[1], p[2], p[6], uv, col, mat); // +X
    this.quad(p[0], p[4], p[7], p[3], uv, col, mat); // -X
    this.quad(p[7], p[6], p[2], p[3], uvTop, col, mat); // +Y
  }
  cylinder(cx, cy, cz, rBot, rTop, h, segs, col, mat) {
    for (let i = 0; i < segs; i++) {
      const a0 = (i / segs) * Math.PI * 2;
      const a1 = ((i+1) / segs) * Math.PI * 2;
      const c0=Math.cos(a0), s0=Math.sin(a0), c1=Math.cos(a1), s1=Math.sin(a1);
      const p0 = [cx + c0*rBot, cy, cz + s0*rBot];
      const p1 = [cx + c1*rBot, cy, cz + s1*rBot];
      const p2 = [cx + c1*rTop, cy + h, cz + s1*rTop];
      const p3 = [cx + c0*rTop, cy + h, cz + s0*rTop];
      this.quad(p0, p1, p2, p3, [[0,0],[1,0],[1,1],[0,1]], col, mat);
    }
  }
  icosphere(cx, cy, cz, rx, ry, rz, col, mat) {
    // Smooth organic foliage puff with true outward radial vertex normals
    const lat = 6, lon = 10;
    const pt = (t, ph) => [
      cx + Math.sin(t)*Math.cos(ph)*rx,
      cy + Math.cos(t)*ry,
      cz + Math.sin(t)*Math.sin(ph)*rz
    ];
    const nrm = (p) => normalize3([(p[0]-cx)/rx, (p[1]-cy)/ry*0.85 + 0.25, (p[2]-cz)/rz]);
    for (let i = 0; i < lat; i++) {
      const t0 = (i / lat) * Math.PI, t1 = ((i+1) / lat) * Math.PI;
      for (let j = 0; j < lon; j++) {
        const p0 = (j / lon) * Math.PI * 2, p1 = ((j+1) / lon) * Math.PI * 2;
        const a = pt(t0,p0), b = pt(t1,p0), c = pt(t1,p1), d = pt(t0,p1);
        const shade0 = 0.88 + 0.12 * Math.cos(t0);
        const shade1 = 0.88 + 0.12 * Math.cos(t1);
        const na = nrm(a), nb = nrm(b), nc = nrm(c), nd = nrm(d);
        this.vert(a[0],a[1],a[2], na[0],na[1],na[2], 0,0, col[0]*shade0, col[1]*shade0, col[2]*shade0, mat);
        this.vert(b[0],b[1],b[2], nb[0],nb[1],nb[2], 0,1, col[0]*shade1, col[1]*shade1, col[2]*shade1, mat);
        this.vert(c[0],c[1],c[2], nc[0],nc[1],nc[2], 1,1, col[0]*shade1, col[1]*shade1, col[2]*shade1, mat);
        this.vert(a[0],a[1],a[2], na[0],na[1],na[2], 0,0, col[0]*shade0, col[1]*shade0, col[2]*shade0, mat);
        this.vert(c[0],c[1],c[2], nc[0],nc[1],nc[2], 1,1, col[0]*shade1, col[1]*shade1, col[2]*shade1, mat);
        this.vert(d[0],d[1],d[2], nd[0],nd[1],nd[2], 1,0, col[0]*shade0, col[1]*shade0, col[2]*shade0, mat);
      }
    }
  }
  upload() {
    const arr = new Float32Array(this.data);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, arr, gl.STATIC_DRAW);
    return { buf, count: arr.length / 12, stride: 48 };
  }
}

/* =====================================================================
   7. BUILD SKY DOME & ENTIRE JAPAN WORLD MESHES
   ===================================================================== */
function buildSkyMesh() {
  const b = [];
  const lat = 16, lon = 28;
  for (let i = 0; i < lat; i++) {
    const t0 = (i / lat) * Math.PI, t1 = ((i+1) / lat) * Math.PI;
    for (let j = 0; j < lon; j++) {
      const p0 = (j / lon) * Math.PI * 2, p1 = ((j+1) / lon) * Math.PI * 2;
      const pt = (t, p) => [Math.sin(t)*Math.cos(p), Math.cos(t), Math.sin(t)*Math.sin(p)];
      const a=pt(t0,p0), c=pt(t1,p0), d=pt(t1,p1), e=pt(t0,p1);
      b.push(...a, ...c, ...d, ...a, ...d, ...e);
    }
  }
  const arr = new Float32Array(b);
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, arr, gl.STATIC_DRAW);
  return { buf, count: arr.length / 3 };
}

let TERRAIN = null;
const towerSolids = [];
function buildWorldMeshes() {
  const roadMB = new MeshBuilder();
  const staticMB = new MeshBuilder();
  const woodMB = new MeshBuilder();
  const rockMB = new MeshBuilder();
  const cityMB = new MeshBuilder();
  const waterMB = new MeshBuilder();
  const landMB = new MeshBuilder();
  const railMB = new MeshBuilder();   // race-track guardrails, hidden in Free Roam
  const propInstances = { sakura: [], pine: [], toro: [], shrub: [], chevron: [], grass: [], rock: [], house: [], pole: [] };
  const pts = TRACK.pts, N = TRACK.N;
  const rng = mulberry32(202606);

  // A) Road Ribbon + Shoulders + Apex Curbs + Guardrails + Bridge Supports
  let uvV = 0;
  for (let i = 0; i < N; i++) {
    const a = pts[i];
    const b = pts[(i+1) % N];
    const segLen = len3(sub3(b.pos, a.pos));
    const v0 = uvV, v1 = uvV + segLen * 0.055;
    uvV = v1;

    const lA = add3(a.pos, scale3(a.rgt, -a.hw));
    const rA = add3(a.pos, scale3(a.rgt,  a.hw));
    const lB = add3(b.pos, scale3(b.rgt, -b.hw));
    const rB = add3(b.pos, scale3(b.rgt,  b.hw));
    roadMB.quad(lA, rA, rB, lB, [[0,v0],[1,v0],[1,v1],[0,v1]], [1,1,1], 0.25, a.up);

    // Painted Start/Finish Checkered Line & Festival Strip
    if (i === 0 || i === 1) {
      const nSq = 12;
      for (let q = 0; q < nSq; q++) {
        const t0 = -1 + (q / nSq) * 2;
        const t1 = -1 + ((q+1) / nSq) * 2;
        const isW = (q + i) % 2 === 0;
        const cc = isW ? [0.95, 0.95, 0.95] : [0.06, 0.06, 0.08];
        const lift = 0.03;
        const p0 = add3(add3(a.pos, scale3(a.rgt, a.hw*t0)), [0,lift,0]);
        const p1 = add3(add3(a.pos, scale3(a.rgt, a.hw*t1)), [0,lift,0]);
        const p2 = add3(add3(b.pos, scale3(b.rgt, b.hw*t1)), [0,lift,0]);
        const p3 = add3(add3(b.pos, scale3(b.rgt, b.hw*t0)), [0,lift,0]);
        staticMB.quad(p0, p1, p2, p3, [[0,0],[1,0],[1,1],[0,1]], cc, 0.0, a.up);
      }
    }

    // Road Deck Sides & Bridge Underside
    const deckDrop = 0.95;
    const isBridge = (a.biome === 1);
    const sideCol = isBridge ? [0.76, 0.77, 0.80] : [0.34, 0.36, 0.38];
    staticMB.quad(lB, lA, add3(lA,[0,-deckDrop,0]), add3(lB,[0,-deckDrop,0]), [[0,0],[1,0],[1,1],[0,1]], sideCol, 0.0);
    staticMB.quad(rA, rB, add3(rB,[0,-deckDrop,0]), add3(rA,[0,-deckDrop,0]), [[0,0],[1,0],[1,1],[0,1]], sideCol, 0.0);
    if (isBridge && i % 10 === 0) {
      // Concrete bridge piers plunging into the bay
      staticMB.box(lA[0], a.pos[1]*0.5 - 3.5, lA[2], 1.8, a.pos[1] + 9, 1.8, 0, [0.68,0.7,0.74], 0.0);
      staticMB.box(rA[0], a.pos[1]*0.5 - 3.5, rA[2], 1.8, a.pos[1] + 9, 1.8, 0, [0.68,0.7,0.74], 0.0);
    }

    // Red/White Apex Rumble Curbs on curves!
    const curbW = 1.25;
    const curbCol = (i % 2 === 0) ? [0.88, 0.12, 0.16] : [0.92, 0.92, 0.94];
    const hasCurbL = a.curv < -0.025 || a.biome === 0 || a.biome === 4;
    const hasCurbR = a.curv >  0.025 || a.biome === 0 || a.biome === 4;
    if (hasCurbL) {
      staticMB.quad(
        add3(lA, scale3(a.rgt, -curbW)), lA, lB, add3(lB, scale3(b.rgt, -curbW)),
        [[0,0],[1,0],[1,1],[0,1]], curbCol, 0.0, a.up
      );
    }
    if (hasCurbR) {
      staticMB.quad(
        rA, add3(rA, scale3(a.rgt, curbW)), add3(rB, scale3(b.rgt, curbW)), rB,
        [[0,0],[1,0],[1,1],[0,1]], curbCol, 0.0, a.up
      );
    }

    // Grass verge sloping from the road edge down to the terrain (drivable in Free Roam)
    if (a.biome !== 1) {
      for (const side of [-1, 1]) {
        const e0 = add3(a.pos, scale3(a.rgt, side * a.hw)), e1 = add3(b.pos, scale3(b.rgt, side * b.hw));
        const o0 = add3(a.pos, scale3(a.rgtFlat, side * (a.hw + 8))), o1 = add3(b.pos, scale3(b.rgtFlat, side * (b.hw + 8)));
        e0[1] -= 0.07; e1[1] -= 0.07; o0[1] = a.pos[1] - 1.4; o1[1] = b.pos[1] - 1.4;
        staticMB.quad(e0, e1, o1, o0, [[0,0],[1,0],[1,1],[0,1]], a.biome === 2 ? [0.25, 0.27, 0.27] : [0.17, 0.29, 0.14], a.biome === 2 ? 0.0 : 0.02, [0, 1, 0]);
      }
    }

    // Continuous Steel Guardrail outside track edge
    const rmb = a.biome === 1 ? staticMB : railMB;
    const gOff = a.hw + 1.85;
    const gOffB = b.hw + 1.85;
    const railH0 = 0.42, railH1 = 0.96;
    const railCol = (a.biome === 2) ? [0.76, 0.80, 0.86] : [0.82, 0.83, 0.86];
    for (const side of [-1, 1]) {
      const p0 = add3(a.pos, scale3(a.rgt, side * gOff));
      const p1 = add3(b.pos, scale3(b.rgt, side * gOffB));
      rmb.quad(
        add3(p0,[0,railH0,0]), add3(p1,[0,railH0,0]), add3(p1,[0,railH1,0]), add3(p0,[0,railH1,0]),
        [[0,0],[1,0],[1,1],[0,1]], railCol, 0.0
      );
      if (i % 2 === 0) {
        rmb.box(p0[0], p0[1]+0.45, p0[2], 0.22, 0.9, 0.22, 0, [0.35,0.36,0.4], 0.0);
      }
      // Subtle glowing reflector cats-eyes on rail at curves
      if (i % 4 === 0 && (Math.abs(a.curv) > 0.02 || a.biome === 2)) {
        const refCol = side > 0 ? [1.0, 0.72, 0.2] : [1.0, 0.22, 0.3];
        rmb.box(p0[0] - side*a.rgt[0]*0.12, p0[1]+0.72, p0[2] - side*a.rgt[2]*0.12, 0.16, 0.2, 0.38, Math.atan2(a.fwd[0],a.fwd[2]), refCol, 0.5);
      }
    }

    // Highway Streetlamps (Bridge & Expressway & Festival) — clear of gantries!
    const nearGantry = (i <= 14 || i >= N - 14 || Math.abs(i - 256) < 12 || Math.abs(i - 512) < 12 || Math.abs(i - 768) < 12);
    if (!nearGantry && (a.biome === 0 || a.biome === 1 || a.biome === 2) && i % 10 === 0) {
      for (const side of [-1, 1]) {
        if (a.biome === 0 && i > 29 && i < 992 && side < 0 && i % 20 !== 0) continue;
        const base = add3(a.pos, scale3(a.rgt, side * (a.hw + 2.6)));
        const top = add3(base, [0, 8.2, 0]);
        const lamp = add3(top, scale3(a.rgt, -side * 2.8));
        staticMB.box(base[0], base[1]+4.1, base[2], 0.28, 8.2, 0.28, 0, [0.32,0.35,0.40], 0.0);
        const yaw = Math.atan2(a.fwd[0], a.fwd[2]);
        staticMB.box((top[0]+lamp[0])*0.5, top[1], (top[2]+lamp[2])*0.5, 3.0, 0.22, 0.26, -yaw, [0.34,0.36,0.42], 0.0);
        const lCol = a.biome === 2 ? [1.0, 0.78, 0.48] : [0.95, 0.96, 1.0];
        staticMB.box(lamp[0], lamp[1]-0.18, lamp[2], 1.15, 0.14, 0.48, -yaw, lCol, 0.5);
      }
    }

    // Iconic Vermilion Japanese Torii Gates arching over Sakura / Touge road!
    if ((a.biome === 3 || a.biome === 4) && (i % 46 === 18)) {
      const yaw = Math.atan2(a.fwd[0], a.fwd[2]);
      const span = a.hw + 2.6;
      const vermilion = [0.88, 0.14, 0.11];
      const darkCap = [0.09, 0.09, 0.11];
      const lp = add3(a.pos, scale3(a.rgt, -span));
      const rp = add3(a.pos, scale3(a.rgt,  span));
      woodMB.cylinder(lp[0], lp[1]-0.5, lp[2], 0.62, 0.52, 11.2, 8, vermilion, 0.045);
      woodMB.cylinder(rp[0], rp[1]-0.5, rp[2], 0.62, 0.52, 11.2, 8, vermilion, 0.045);
      // Cross beams (Nuki & Kasagi)
      woodMB.box(a.pos[0], a.pos[1]+8.7, a.pos[2], span*2.32, 0.85, 0.72, -yaw, vermilion, 0.045);
      woodMB.box(a.pos[0], a.pos[1]+10.6, a.pos[2], span*2.65, 0.95, 1.15, -yaw, vermilion, 0.045);
      woodMB.box(a.pos[0], a.pos[1]+11.15, a.pos[2], span*2.75, 0.36, 1.32, -yaw, darkCap, 0.045);
      // Center tablet glowing warm gold at night
      woodMB.box(a.pos[0], a.pos[1]+9.65, a.pos[2], 1.1, 1.45, 0.4, -yaw, [0.1,0.08,0.08], 0.045);
      staticMB.box(a.pos[0], a.pos[1]+9.65, a.pos[2], 0.7, 1.0, 0.46, -yaw, [1.0,0.82,0.45], 0.5);
    }

    // Horizon Festival Starting Gantry & Checkpoint Arches
    if (i === 0 || i === 256 || i === 512 || i === 768) {
      const yaw = Math.atan2(a.fwd[0], a.fwd[2]);
      const span = a.hw + 2.75;
      const lp = add3(a.pos, scale3(a.rgt, -span));
      const rp = add3(a.pos, scale3(a.rgt,  span));
      const archCol = i === 0 ? [0.12, 0.14, 0.20] : [0.96, 0.96, 0.99];
      const glowCol = i === 0 ? [1.0, 0.22, 0.46] : [0.08, 0.84, 1.0];
      staticMB.box(lp[0], lp[1]+4.8, lp[2], 1.35, 10.2, 1.35, -yaw, archCol, 0.0);
      staticMB.box(rp[0], rp[1]+4.8, rp[2], 1.35, 10.2, 1.35, -yaw, archCol, 0.0);
      staticMB.box(a.pos[0], a.pos[1]+9.2, a.pos[2], span*2.2, 1.7, 1.4, -yaw, archCol, 0.0);
      staticMB.box(a.pos[0], a.pos[1]+9.2, a.pos[2], span*2.05, 0.45, 1.55, -yaw, glowCol, 0.5);
      // Glowing vertical flag strips
      staticMB.box(lp[0], lp[1]+5.2, lp[2], 0.45, 8.0, 1.48, -yaw, glowCol, 0.5);
      staticMB.box(rp[0], rp[1]+5.2, rp[2], 0.45, 8.0, 1.48, -yaw, glowCol, 0.5);
    }

    // Highway Overhead Gantry Signs (Shuto Expressway)
    if (a.biome === 2 && i % 40 === 20) {
      const yaw = Math.atan2(a.fwd[0], a.fwd[2]);
      const span = a.hw + 2.5;
      const lp = add3(a.pos, scale3(a.rgt, -span));
      const rp = add3(a.pos, scale3(a.rgt,  span));
      staticMB.box(lp[0], lp[1]+4.3, lp[2], 0.5, 8.6, 0.5, -yaw, [0.42,0.45,0.50], 0.0);
      staticMB.box(rp[0], rp[1]+4.3, rp[2], 0.5, 8.6, 0.5, -yaw, [0.42,0.45,0.50], 0.0);
      staticMB.box(a.pos[0], a.pos[1]+8.2, a.pos[2], span*2.1, 0.55, 0.55, -yaw, [0.45,0.48,0.52], 0.0);
      // Green expressway signboards
      staticMB.box(a.pos[0]-a.rgt[0]*4, a.pos[1]+8.2, a.pos[2]-a.rgt[2]*4, 6.2, 2.2, 0.7, -yaw, [0.04,0.42,0.24], 0.0);
      staticMB.box(a.pos[0]+a.rgt[0]*4.5, a.pos[1]+8.2, a.pos[2]+a.rgt[2]*4.5, 5.2, 1.9, 0.7, -yaw, [0.06,0.28,0.62], 0.0);
    }

    // Detailed Festival Grandstands (stepped tiers + canopy roof + LED sponsor fascia)
    if (a.biome === 0 && i % 16 === 4 && (i < 80 || i > 944)) {
      const yaw = Math.atan2(a.fwd[0], a.fwd[2]);
      const gs = add3(a.pos, scale3(a.rgt, -a.hw - 12.5));
      // Back wall & stepped concrete seating tiers
      staticMB.box(gs[0]-a.rgt[0]*3.4, gs[1]+3.5, gs[2]-a.rgt[2]*3.4, 1.4, 7.2, 22.0, -yaw, [0.16,0.19,0.26], 0.0);
      const tierCols = [[0.24,0.26,0.34], [0.76,0.18,0.32], [0.22,0.25,0.33], [0.85,0.85,0.90]];
      for (let t = 0; t < 4; t++) {
        const tx = gs[0] + a.rgt[0] * (2.6 - t * 1.85);
        const tz = gs[2] + a.rgt[2] * (2.6 - t * 1.85);
        const th = 1.0 + t * 1.2;
        staticMB.box(tx, gs[1] + th*0.5, tz, 1.9, th, 21.8, -yaw, tierCols[t], 0.0);
      }
      // Seated crowd, safety rails and exposed steel roof frame
      const cr = mulberry32(5100 + i);
      const shirts = [[0.75,0.08,0.08],[0.08,0.2,0.6],[0.85,0.83,0.78],[0.05,0.05,0.06],[0.85,0.55,0.05],[0.1,0.35,0.18],[0.3,0.32,0.36]];
      const skins = [[0.55,0.34,0.22],[0.7,0.48,0.34],[0.36,0.21,0.13]];
      for (let t = 0; t < 4; t++) {
        const off = 2.6 - t * 1.85, top = gs[1] + 1.0 + t * 1.2;
        for (let q = -10.4; q <= 10.4; q += 0.68) {
          if (cr() < 0.2) continue;
          const j = (cr() - 0.5) * 0.3, x = gs[0] + a.rgt[0]*(off + j*0.5) + a.fwd[0]*(q + j), z = gs[2] + a.rgt[2]*(off + j*0.5) + a.fwd[2]*(q + j);
          const hh = 0.55 + cr() * 0.3;
          staticMB.box(x, top + hh*0.5, z, 0.3, hh, 0.44, -yaw, shirts[Math.floor(cr()*shirts.length)], 0.0);
          staticMB.box(x, top + hh + 0.13, z, 0.22, 0.26, 0.22, -yaw, skins[Math.floor(cr()*skins.length)], 0.0);
        }
        const rx = gs[0] + a.rgt[0]*(off + 0.92), rz = gs[2] + a.rgt[2]*(off + 0.92);
        staticMB.box(rx, top + 0.52, rz, 0.06, 0.06, 21.8, -yaw, [0.55,0.57,0.6], 0.0);
        for (let q = -10.8; q <= 10.8; q += 2.7) staticMB.box(rx + a.fwd[0]*q, top + 0.26, rz + a.fwd[2]*q, 0.06, 0.52, 0.06, -yaw, [0.55,0.57,0.6], 0.0);
      }
      for (let q = -11.5; q <= 11.5; q += 2.3) {
        staticMB.box(gs[0] + a.fwd[0]*q, gs[1]+7.18, gs[2] + a.fwd[2]*q, 10.2, 0.24, 0.16, -yaw, [0.22,0.24,0.28], 0.0);
      }
      // Cantilevered steel roof canopy + pillars
      staticMB.box(gs[0], gs[1]+7.6, gs[2], 10.6, 0.55, 24.0, -yaw, [0.92,0.94,0.98], 0.0);
      staticMB.box(gs[0]+a.rgt[0]*4.9, gs[1]+7.25, gs[2]+a.rgt[2]*4.9, 0.45, 0.65, 23.6, -yaw, [1.0,0.20,0.46], 0.5);
      for (const po of [-9.5, 0, 9.5]) {
        const px = gs[0] - a.rgt[0]*3.2 + a.fwd[0]*po;
        const pz = gs[2] - a.rgt[2]*3.2 + a.fwd[2]*po;
        staticMB.box(px, gs[1]+3.8, pz, 0.55, 7.6, 0.55, -yaw, [0.28,0.30,0.38], 0.0);
      }
      // Low glowing pitwall banner
      staticMB.box(gs[0]+a.rgt[0]*4.0, gs[1]+1.25, gs[2]+a.rgt[2]*4.0, 0.3, 0.45, 21.6, -yaw, [0.10,0.82,1.0], 0.5);
    }

    // Iconic Cable-Stayed Bayside Bridge Pylons (Yokohama / Rainbow Bridge vibe!)
    if (a.biome === 1 && (i === 192 || i === 250)) {
      const yaw = Math.atan2(a.fwd[0], a.fwd[2]);
      const span = a.hw + 2.2;
      const lp = add3(a.pos, scale3(a.rgt, -span));
      const rp = add3(a.pos, scale3(a.rgt,  span));
      const pylonCol = [0.90, 0.92, 0.95];
      staticMB.box(lp[0], a.pos[1] + 19, lp[2], 2.2, 46, 2.8, -yaw, pylonCol, 0.0);
      staticMB.box(rp[0], a.pos[1] + 19, rp[2], 2.2, 46, 2.8, -yaw, pylonCol, 0.0);
      staticMB.box(a.pos[0], a.pos[1] + 38, a.pos[2], span*2.15, 2.2, 2.4, -yaw, pylonCol, 0.0);
      staticMB.box(a.pos[0], a.pos[1] + 24, a.pos[2], span*2.10, 1.5, 1.8, -yaw, pylonCol, 0.0);
      staticMB.box(a.pos[0], a.pos[1] + 42.6, a.pos[2], 1.2, 1.2, 1.2, -yaw, [1.0, 0.16, 0.22], 0.5);
      // Angled stay cables fan on both sides
      for (const side of [-1, 1]) {
        const topP = add3(a.pos, add3(scale3(a.rgt, side * span), [0, 39.5, 0]));
        for (const cOff of [-36, -24, -12, 12, 24, 36]) {
          const deckP = add3(a.pos, add3(scale3(a.rgt, side * (a.hw + 1.9)), scale3(a.fwd, cOff)));
          const mid = scale3(add3(topP, deckP), 0.5);
          staticMB.quad(
            add3(topP, [-0.08, 0, 0]), add3(topP, [0.08, 0, 0]),
            add3(deckP, [0.10, 0, 0]), add3(deckP, [-0.10, 0, 0]),
            [[0,0],[1,0],[1,1],[0,1]], [0.88, 0.90, 0.94], 0.0
          );
          if (Math.abs(cOff) === 36) staticMB.box(mid[0], mid[1], mid[2], 0.22, 0.22, 0.22, 0, [0.95, 0.95, 1.0], 0.5);
        }
      }
    }

    // Glowing Red Japanese Chochin Festival Lanterns along Start Straight
    if (a.biome === 0 && i % 8 === 4 && (i < 83 || i > 944)) {
      for (const side of [-1, 1]) {
        if (side < 0 && (i < 77 || i > 947)) continue;
        const fp = add3(a.pos, scale3(a.rgt, side * (a.hw + 2.9)));
        staticMB.box(fp[0], fp[1] + 2.2, fp[2], 0.18, 4.4, 0.18, 0, [0.18, 0.14, 0.14], 0.0);
        staticMB.box(fp[0], fp[1] + 4.35, fp[2], 0.62, 0.88, 0.62, 0, [1.0, 0.24, 0.20], 0.5);
      }
    }

    // Curve Chevron Warning Signs on Touge Hairpins (instanced!)
    if ((a.biome === 3 || a.biome === 4) && Math.abs(a.curv) > 0.022 && i % 4 === 0) {
      const outerSide = a.curv > 0 ? 1 : -1;
      const cp = add3(a.pos, scale3(a.rgt, outerSide * (a.hw + 2.2)));
      const yaw = Math.atan2(a.fwd[0], a.fwd[2]) + (outerSide > 0 ? -0.25 : 0.25);
      propInstances.chevron.push({ x: cp[0], y: cp[1] + 0.3, z: cp[2], s: 1.0, yaw, tint: [1.0, 0.98, 0.92] });
    }

    // Grass tufts along the verges (instanced)
    if (a.biome !== 1 && a.biome !== 2) {
      const gr = mulberry32(9000 + i);
      for (const side of [-1, 1]) {
        for (let k = 0; k < 6; k++) {
          const gp = add3(a.pos, scale3(a.rgt, side * (a.hw + 2.3 + gr() * 6.0)));
          propInstances.grass.push({ x: gp[0], y: a.pos[1] - 1.4 * clamp((len3([gp[0] - a.pos[0], 0, gp[2] - a.pos[2]]) - a.hw) / 8, 0, 1) - 0.05, z: gp[2], s: 0.8 + gr() * 0.6, yaw: gr() * 6.28, tint: [1, 1, 1] });
        }
      }
    }

    // Rocks, Japanese town houses and utility poles (own RNG so the existing layout is unchanged)
    {
      const er = mulberry32(31000 + i);
      const yaw = Math.atan2(a.fwd[0], a.fwd[2]);
      const clearOf = (pt, m) => { const c = findClosestTrack(pt[0], pt[2], i); return Math.sqrt(c.d2) > TRACK.pts[c.idx].hw + m; };
      const grandstand = a.biome === 0 && (i < 93 || i > 931);
      if ((a.biome === 3 || a.biome === 4 || (a.biome === 0 && !grandstand)) && i % 4 === 1) {
        for (const side of [-1, 1]) {
          if (er() > (a.biome === 4 ? 0.8 : 0.4)) continue;
          const rp = add3(a.pos, scale3(a.rgt, side * (a.hw + 4.2 + er() * 9)));
          if (!clearOf(rp, 3.4)) continue;
          const g = 0.82 + er() * 0.3;
          propInstances.rock.push({ x: rp[0], y: a.pos[1] - 1.3, z: rp[2], s: 0.6 + er() * (a.biome === 4 ? 1.9 : 0.9), yaw: er() * 6.28, tint: [g, g, g * 0.97] });
        }
      }
      if ((a.biome === 3 || a.biome === 0) && !grandstand && i % 9 === 2) {
        for (const side of [-1, 1]) {
          if (er() > 0.55) continue;
          const hp = add3(a.pos, scale3(a.rgt, side * (a.hw + 11.5 + er() * 4)));
          if (!clearOf(hp, 9.0)) continue;
          const t = er();
          propInstances.house.push({ x: hp[0], y: a.pos[1] - 1.35, z: hp[2], s: 0.9 + er() * 0.25, yaw: yaw + (side > 0 ? 0 : Math.PI), tint: t < 0.5 ? [1, 1, 1] : (t < 0.75 ? [0.86, 0.78, 0.70] : [0.80, 0.86, 0.94]) });
        }
      }
      if (a.biome !== 1 && i % 7 === 3 && !grandstand) {
        const at = (n) => add3(n.pos, scale3(n.rgt, -(n.hw + 3.3)));
        const q = at(a);
        if (clearOf(q, 2.6)) {
          propInstances.pole.push({ x: q[0], y: a.pos[1] - 1.0, z: q[2], s: 1.0, yaw, tint: [1, 1, 1] });
          const nb = pts[(i + 7) % N], q2 = at(nb);
          if (nb.biome !== 1 && len3(sub3(q2, q)) < 60 && clearOf(q2, 2.6)) {
            // power lines between consecutive poles, sagging in 4 segments
            let prev = [q[0], a.pos[1] + 7.55, q[2]];
            for (let k = 1; k <= 4; k++) {
              const f = k / 4;
              const cur = [lerp(q[0], q2[0], f), lerp(a.pos[1], nb.pos[1], f) + 7.55 - Math.sin(f * Math.PI) * 0.55, lerp(q[2], q2[2], f)];
              staticMB.quad(prev, cur, add3(cur, [0, -0.05, 0]), add3(prev, [0, -0.05, 0]), [[0,0],[1,0],[1,1],[0,1]], [0.05, 0.05, 0.06], 0.0, [0, 1, 0]);
              prev = cur;
            }
          }
        }
      }
    }

    // Instanced Roadside Trees & Shrubs (GPU instancing + frustum culling + LOD!)
    if (i % 3 === 0) {
      for (const side of [-1, 1]) {
        if (a.biome === 1) continue; // open coastal bridge
        if (a.biome === 2 && rng() < 0.72) continue; // mostly skyline in city
        if (a.biome === 0 && side < 0 && (i < 88 || i > 936)) continue; // grandstand zone
        const distOut = a.hw + 5.8 + rng() * 14.0;
        const tp = add3(a.pos, scale3(a.rgt, side * distOut));
        const cl = findClosestTrack(tp[0], tp[2], i);
        if (Math.sqrt(cl.d2) < TRACK.pts[cl.idx].hw + 3.8) continue;
        const baseY = a.pos[1] - 0.6;
        const isSakura = (a.biome === 3) || (a.biome === 0 && rng() > 0.35) || (a.biome === 4 && rng() > 0.55);
        if (isSakura) {
          const tint = rng() > 0.5 ? [1.0, 0.96, 0.98] : [0.96, 0.84, 0.92];
          propInstances.sakura.push({ x: tp[0], y: baseY, z: tp[2], s: 0.88 + rng() * 0.42, yaw: rng() * Math.PI * 2, tint });
        } else {
          const tint = [0.85 + rng() * 0.30, 0.88 + rng() * 0.25, 0.85 + rng() * 0.25];
          propInstances.pine.push({ x: tp[0], y: baseY, z: tp[2], s: 0.85 + rng() * 0.55, yaw: rng() * Math.PI * 2, tint });
        }
        // Subtle roadside flowering bush/shrub closer to guardrail
        if (rng() > 0.45 && a.biome !== 2) {
          const sp = add3(a.pos, scale3(a.rgt, side * (a.hw + 3.6 + rng() * 1.4)));
          const isPink = (a.biome === 3 && rng() > 0.45);
          propInstances.shrub.push({ x: sp[0], y: a.pos[1] - 0.35, z: sp[2], s: 0.75 + rng() * 0.55, yaw: rng() * Math.PI * 2, tint: isPink ? [1.0, 0.74, 0.84] : [0.68, 0.92, 0.62] });
        }
      }
    }

    // Instanced Glowing Stone Lanterns (Toro) on Sakura Avenue
    if (a.biome === 3 && i % 12 === 6) {
      for (const side of [-1, 1]) {
        const lp = add3(a.pos, scale3(a.rgt, side * (a.hw + 3.0)));
        propInstances.toro.push({ x: lp[0], y: lp[1], z: lp[2], s: 1.0, yaw: Math.atan2(a.fwd[0], a.fwd[2]), tint: [1, 1, 1] });
      }
    }
  }

  // B) Tokyo Shuto Expressway Illuminated Skyline Towers
  for (let i = 0; i < 100; i++) {
    const tNode = pts[(304 + Math.floor(rng() * 232)) % N];
    const side = rng() > 0.35 ? 1 : -1;
    const dist = 34 + rng() * 155;
    const bx = tNode.pos[0] + tNode.rgtFlat[0] * side * dist + (rng()-0.5)*35;
    const bz = tNode.pos[2] + tNode.rgtFlat[2] * side * dist + (rng()-0.5)*35;
    const cl = findClosestTrack(bx, bz);
    if (Math.sqrt(cl.d2) < 28) continue;
    const bw = 16 + rng() * 26;
    const bd = 16 + rng() * 26;
    const bh = 38 + rng() * 115;
    const tint = rng();
    const bCol = tint < 0.33 ? [0.90,0.94,1.0] : (tint < 0.66 ? [1.0,0.92,0.82] : [0.82,0.80,0.80]);
    const yaw = rng()*0.3;
    // keep the footprint clear of the carriageway (all random draws above are unchanged)
    if (Math.sqrt(cl.d2) < 12 + Math.hypot(bw, bd) * 0.5) continue;
    addTower(bx, bz, bw, bd, bh, yaw, bCol, i);
    towerSolids.push({ x: bx, z: bz, r: Math.min(bw, bd) * 0.5 + 1.5 });
  }
  // second row of towers further out for skyline depth
  {
    const sr = mulberry32(6160);
    for (let i = 0; i < 70; i++) {
      const node = pts[(304 + Math.floor(sr() * 232)) % N];
      const side = sr() > 0.4 ? 1 : -1, dist = 190 + sr() * 170;
      const x = node.pos[0] + node.rgtFlat[0] * side * dist, z = node.pos[2] + node.rgtFlat[2] * side * dist;
      if (Math.sqrt(findClosestTrack(x, z).d2) < 150) continue;
      const w = 22 + sr() * 24, h = 55 + sr() * 120;
      cityMB.box(x, h * 0.5 - 6, z, w, h, w * 0.8, sr(), [0.9, 0.93, 1.0], 1.0, w / 21, h / 27);
      staticMB.box(x, h - 5.0, z, w * 0.55, 2.2, w * 0.45, 0, [0.36, 0.37, 0.39], 0.0);
    }
  }
  function addTower(bx, bz, bw, bd, bh, yaw, col, i) {
    const tr = mulberry32(7000 + i);
    const c = Math.cos(yaw), sn = Math.sin(yaw);
    const at = (lx, lz) => [bx + lx * c - lz * sn, bz + lx * sn + lz * c];
    const TRIM = [0.52, 0.52, 0.53], DARK = [0.14, 0.15, 0.17], ROOF = [0.30, 0.31, 0.33];
    const glass = (y0, h, w, d) => cityMB.box(bx, y0 + h * 0.5, bz, w, h, d, yaw, col, 1.0, Math.max(1, Math.round(w / 21)), h / 27);
    const slab = (y, w, d, t, colr) => staticMB.box(bx, y, bz, w, t, d, yaw, colr, 0.0);
    // street-level podium with entrance canopy
    slab(-2.0, bw + 1.6, bd + 1.6, 10.0, DARK);
    slab(3.3, bw + 3.0, bd + 3.0, 0.45, TRIM);
    const top = bh - 6, mid = tr() > 0.4 ? 3.5 + (top - 3.5) * (0.62 + tr() * 0.18) : top;
    glass(3.5, mid - 3.5, bw, bd);
    for (let y = 3.5 + 3.375 * 4; y < mid; y += 3.375 * 4) slab(y, bw + 0.7, bd + 0.7, 0.35, TRIM);
    slab(mid + 0.4, bw + 1.0, bd + 1.0, 0.9, TRIM);
    let w = bw, d = bd, roof = mid;
    if (mid < top) {
      w = bw * 0.68; d = bd * 0.68; roof = top;
      glass(mid + 0.8, top - mid - 0.8, w, d);
      slab(top + 0.4, w + 0.8, d + 0.8, 0.9, TRIM);
    }
    // corner columns
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      const q = at(sx * bw * 0.5, sz * bd * 0.5);
      staticMB.box(q[0], (3.5 + mid) * 0.5, q[1], 0.9, mid - 3.5, 0.9, yaw, TRIM, 0.0);
    }
    // rooftop plant rooms, tanks, mast
    for (let k = 0; k < 4; k++) {
      const q = at((tr() - 0.5) * w * 0.6, (tr() - 0.5) * d * 0.6);
      staticMB.box(q[0], roof + 1.9, q[1], 2.0 + tr() * 3.5, 2.0, 2.0 + tr() * 3.0, yaw, ROOF, 0.0);
    }
    const tk = at(w * 0.25, -d * 0.25);
    staticMB.cylinder(tk[0], roof + 0.8, tk[1], 1.6, 1.6, 2.6, 10, [0.45, 0.42, 0.38], 0.0);
    if (bh > 95) {
      staticMB.cylinder(bx, roof + 0.8, bz, 0.5, 0.15, 15, 5, [0.5, 0.52, 0.58], 0.0);
      staticMB.box(bx, roof + 16.3, bz, 0.8, 0.8, 0.8, 0, [1.0, 0.12, 0.16], 0.5);
    }
  }

  // C) Iconic Towering Snow-Capped Mt. Fuji Landmark!
  const fx = -128, fz = -1720, fBase = -12, fH = 540;
  const fSegs = 96, fRings = 22;
  const fujiRad = (t, a) => lerp(900, 80, Math.pow(t, 0.68)) *
    (1 + (Math.sin(a * 13 + t * 3) * 0.045 + Math.sin(a * 29 - t * 7) * 0.028) * (1 - t * 0.5) + Math.sin(a * 3) * 0.05);
  for (let r = 0; r < fRings; r++) {
    const t0 = r / fRings, t1 = (r+1) / fRings;
    const y0 = fBase + Math.pow(t0, 1.18) * fH;
    const y1 = fBase + Math.pow(t1, 1.18) * fH;
    for (let s = 0; s < fSegs; s++) {
      const a0 = (s/fSegs)*Math.PI*2, a1 = ((s+1)/fSegs)*Math.PI*2;
      const snowLine = 0.60 + Math.sin(a0 * 13) * 0.085 + Math.sin(a0 * 31) * 0.05 + Math.sin(a0 * 5) * 0.04;
      const snow = smoothstep(snowLine - 0.04, snowLine + 0.04, t0);
      const gully = 0.88 + 0.12 * Math.sin(a0 * 29 - t0 * 7);
      const rock = lerp3([0.11, 0.17, 0.17], [0.22, 0.20, 0.25], smoothstep(0.1, 0.55, t0));
      const col = lerp3(rock, [0.90, 0.92, 0.98], snow).map(v => v * gully);
      const p = (t, a, y) => [fx + Math.cos(a) * fujiRad(t, a), y, fz + Math.sin(a) * fujiRad(t, a)];
      rockMB.quad(p(t0, a0, y0), p(t0, a1, y0), p(t1, a1, y1), p(t1, a0, y1), [[0,0],[1,0],[1,1],[0,1]], col, 0.038);
    }
  }

  // C2) Layered distant mountain ridges (real geometry, open toward the bay)
  {
    const mr = mulberry32(5150);
    const layers = [
      { r: 1480, h: 110, col: [0.10, 0.19, 0.16] },
      { r: 1890, h: 220, col: [0.16, 0.23, 0.31] }
    ];
    for (const L of layers) {
      const seg = 120, ph = mr() * 6.28;
      const ring = [];
      for (let k = 0; k <= seg; k++) {
        const an = k / seg * Math.PI * 2;
        const n = Math.sin(an * 7 + ph) * 0.28 + Math.sin(an * 17 + ph * 2) * 0.16 + Math.sin(an * 31) * 0.07;
        const seaGap = 1 - smoothstep(0.55, 0.95, Math.cos(an - 0.8));
        const h = L.h * (0.72 + n) * seaGap;
        const c = Math.cos(an), sn = Math.sin(an);
        ring.push({
          base: [112 + c * (L.r - 90), -14, 112 + sn * (L.r - 90)],
          mid: [112 + c * (L.r - 20), h * 0.55 - 8, 112 + sn * (L.r - 20)],
          top: [112 + c * (L.r + 40), h - 8, 112 + sn * (L.r + 40)]
        });
      }
      for (let k = 0; k < seg; k++) {
        const u = ring[k], v = ring[k + 1], sh = 0.9 + mr() * 0.2;
        const col = [L.col[0] * sh, L.col[1] * sh, L.col[2] * sh];
        rockMB.quad(u.base, v.base, v.mid, u.mid, [[0,0],[1,0],[1,1],[0,1]], col, 0.038);
        rockMB.quad(u.mid, v.mid, v.top, u.top, [[0,0],[1,0],[1,1],[0,1]], [col[0] * 1.15, col[1] * 1.12, col[2] * 1.1], 0.038);
      }
    }
  }

  // C3) Open-World Interconnected Road Network Geometry (6 branch roads, Valley Gorge Bridge, 10 intersections!)
  {
    const owRng = mulberry32(202699);
    // Helper: push octagonal paved intersection plaza flush at junction elevation
    const addPlaza = (ix) => {
      const segs = 12;
      const cx = ix.pos[0], cy = ix.pos[1] + 0.015, cz = ix.pos[2];
      const r = ix.r;
      const rOuter = r + 1.8;
      for (let s = 0; s < segs; s++) {
        const a0 = (s / segs) * Math.PI * 2;
        const a1 = ((s + 1) / segs) * Math.PI * 2;
        const p1 = [cx + Math.cos(a0) * r, cy, cz + Math.sin(a0) * r];
        const p2 = [cx + Math.cos(a1) * r, cy, cz + Math.sin(a1) * r];
        roadMB.tri([cx, cy, cz], p1, p2, [0, 1, 0], [[0.5, 0.5], [0.5 + Math.cos(a0)*0.45, 0.5 + Math.sin(a0)*0.45], [0.5 + Math.cos(a1)*0.45, 0.5 + Math.sin(a1)*0.45]], [1, 1, 1], 0.25);
        // Outer concrete sidewalk apron ring sloping softly to ground
        const o1 = [cx + Math.cos(a0) * rOuter, cy - 0.12, cz + Math.sin(a0) * rOuter];
        const o2 = [cx + Math.cos(a1) * rOuter, cy - 0.12, cz + Math.sin(a1) * rOuter];
        staticMB.quad(p1, o1, o2, p2, [[0,0],[1,0],[1,1],[0,1]], ix.biome === 2 ? [0.52, 0.54, 0.56] : [0.34, 0.36, 0.34], 0.0, [0, 1, 0]);
      }
      // Subtle painted junction center ring marking
      const rm0 = 2.6, rm1 = 3.1;
      for (let s = 0; s < segs; s++) {
        const a0 = (s / segs) * Math.PI * 2, a1 = ((s + 1) / segs) * Math.PI * 2;
        staticMB.quad(
          [cx + Math.cos(a0)*rm0, cy + 0.025, cz + Math.sin(a0)*rm0],
          [cx + Math.cos(a0)*rm1, cy + 0.025, cz + Math.sin(a0)*rm1],
          [cx + Math.cos(a1)*rm1, cy + 0.025, cz + Math.sin(a1)*rm1],
          [cx + Math.cos(a1)*rm0, cy + 0.025, cz + Math.sin(a1)*rm0],
          [[0,0],[1,0],[1,1],[0,1]], [0.92, 0.90, 0.84], 0.0, [0, 1, 0]
        );
      }
    };
    for (const ix of OPEN_WORLD.intersections) addPlaza(ix);

    // Emit all 9 branch road ribbons (highways, city streets, elevated flyover, gorge bridge, mountain tunnel, dirt & gravel trails!)
    for (const rd of OPEN_WORLD.roads) {
      let uv = 0;
      const isUnpaved = (rd.surface === 'dirt' || rd.surface === 'gravel');
      const isElevated = rd.isBridge || rd.isFlyover;
      for (let i = 0; i < rd.pts.length - 1; i++) {
        const a = rd.pts[i], b = rd.pts[i + 1];
        const segLen = len3(sub3(b.pos, a.pos));
        const v0 = uv, v1 = uv + segLen * 0.055;
        uv = v1;
        const lA = add3(a.pos, scale3(a.rgtFlat, -a.hw));
        const rA = add3(a.pos, scale3(a.rgtFlat,  a.hw));
        const lB = add3(b.pos, scale3(b.rgtFlat, -b.hw));
        const rB = add3(b.pos, scale3(b.rgtFlat,  b.hw));

        if (isUnpaved) {
          // Real 3D unpaved dirt / gravel rally trail (earthy PBR texture + dusty color, NOT asphalt!)
          const tc = rd.surface === 'dirt'
            ? ((i % 2 === 0) ? [0.46, 0.34, 0.22] : [0.43, 0.31, 0.20])
            : ((i % 2 === 0) ? [0.54, 0.51, 0.46] : [0.50, 0.47, 0.42]);
          staticMB.quad(lA, rA, rB, lB, [[0,v0],[1,v0],[1,v1],[0,v1]], tc, 0.0, a.up);
          // Soft sloped earthen shoulder berms into surrounding terrain
          for (const side of [-1, 1]) {
            const e0 = add3(a.pos, scale3(a.rgtFlat, side * a.hw));
            const e1 = add3(b.pos, scale3(b.rgtFlat, side * b.hw));
            const o0 = add3(a.pos, scale3(a.rgtFlat, side * (a.hw + 4.5)));
            const o1 = add3(b.pos, scale3(b.rgtFlat, side * (b.hw + 4.5)));
            o0[1] -= 0.95; o1[1] -= 0.95;
            staticMB.quad(e0, e1, o1, o0, [[0,0],[1,0],[1,1],[0,1]], rd.surface === 'dirt' ? [0.32, 0.26, 0.16] : [0.36, 0.35, 0.30], 0.02, [0, 1, 0]);
          }
        } else {
          roadMB.quad(lA, rA, rB, lB, [[0,v0],[1,v0],[1,v1],[0,v1]], [1,1,1], 0.25, a.up);
          // Dashed center lane marking
          if (i % 2 === 0 && i > 2 && i < rd.pts.length - 4) {
            const cw = 0.14, lift = 0.022;
            const cl = (rd.biome === 5 || rd.biome === 6 || rd.isFlyover) ? [0.95, 0.78, 0.28] : [0.92, 0.93, 0.95];
            staticMB.quad(
              add3(add3(a.pos, scale3(a.rgtFlat, -cw)), [0, lift, 0]),
              add3(add3(a.pos, scale3(a.rgtFlat,  cw)), [0, lift, 0]),
              add3(add3(b.pos, scale3(b.rgtFlat,  cw)), [0, lift, 0]),
              add3(add3(b.pos, scale3(b.rgtFlat, -cw)), [0, lift, 0]),
              [[0,0],[1,0],[1,1],[0,1]], cl, 0.0, a.up
            );
          }
        }

        // Deck skirts / bridge & flyover box girders
        if (!isUnpaved) {
          const drop = isElevated ? 1.85 : 0.9;
          const sideCol = isElevated ? [0.76, 0.77, 0.80] : (rd.biome === 2 ? [0.46, 0.48, 0.50] : [0.32, 0.34, 0.32]);
          staticMB.quad(lB, lA, add3(lA, [0, -drop, 0]), add3(lB, [0, -drop, 0]), [[0,0],[1,0],[1,1],[0,1]], sideCol, 0.0);
          staticMB.quad(rA, rB, add3(rB, [0, -drop, 0]), add3(rA, [0, -drop, 0]), [[0,0],[1,0],[1,1],[0,1]], sideCol, 0.0);
        }

        if (isElevated) {
          const drop = 1.85;
          // Real concrete bridge/flyover underside, tall piers & solid parapets
          staticMB.quad(add3(rA,[0,-drop,0]), add3(lA,[0,-drop,0]), add3(lB,[0,-drop,0]), add3(rB,[0,-drop,0]), [[0,0],[1,0],[1,1],[0,1]], [0.58,0.6,0.63], 0.0, [0,-1,0]);
          if (i > 3 && i < rd.pts.length - 4 && i % (rd.isFlyover ? 7 : 8) === 0) {
            const pierTop = a.pos[1] - drop;
            const pierBot = rd.isFlyover ? -1.5 : -4.0;
            const pierH = Math.max(2.0, pierTop - pierBot);
            for (const sx of [-1, 1]) {
              const pp = add3(a.pos, scale3(a.rgtFlat, sx * (a.hw - (rd.isFlyover ? 2.2 : 1.2))));
              // Keep flyover piers clear of city_ave roadway directly beneath!
              if (rd.isFlyover && Math.abs(pp[2] - 148) < 12.0) continue;
              staticMB.box(pp[0], pierBot + pierH * 0.5, pp[2], 2.1, pierH, 2.1, 0, [0.68, 0.70, 0.73], 0.0);
            }
            if (!(rd.isFlyover && Math.abs(a.pos[2] - 148) < 12.0)) {
              staticMB.box(a.pos[0], pierTop - 0.8, a.pos[2], a.hw * 2.0, 1.5, 2.3, -Math.atan2(a.fwd[0], a.fwd[2]), [0.62, 0.64, 0.68], 0.0);
            }
          }
          for (const side of [-1, 1]) {
            const p0 = add3(a.pos, scale3(a.rgtFlat, side * (a.hw + 0.65)));
            const p1 = add3(b.pos, scale3(b.rgtFlat, side * (b.hw + 0.65)));
            staticMB.quad(add3(p0,[0,0.0,0]), add3(p1,[0,0.0,0]), add3(p1,[0,1.25,0]), add3(p0,[0,1.25,0]), [[0,0],[1,0],[1,1],[0,1]], [0.78,0.80,0.83], 0.0);
            if (i % 4 === 0) {
              staticMB.box(p0[0], p0[1] + 0.82, p0[2], 0.25, 0.22, 0.55, Math.atan2(a.fwd[0], a.fwd[2]), side > 0 ? [1.0, 0.76, 0.25] : [1.0, 0.26, 0.30], 0.5);
            }
            // Sleek overhead flyover highway lights
            if (rd.isFlyover && i % 9 === 0 && i > 4 && i < rd.pts.length - 5) {
              const lp = add3(a.pos, scale3(a.rgtFlat, side * (a.hw + 0.75)));
              staticMB.box(lp[0], lp[1] + 3.4, lp[2], 0.26, 6.8, 0.26, 0, [0.32, 0.34, 0.38], 0.0);
              staticMB.box(lp[0] - side * a.rgtFlat[0] * 1.1, lp[1] + 6.7, lp[2] - side * a.rgtFlat[2] * 1.1, 2.2, 0.22, 0.38, -Math.atan2(a.fwd[0], a.fwd[2]), [1.0, 0.88, 0.66], 0.5);
            }
          }
        } else if (!isUnpaved) {
          // Drivable concrete city sidewalk OR countryside grass verge
          for (const side of [-1, 1]) {
            const wOut = rd.biome === 2 ? 4.2 : 7.5;
            const e0 = add3(a.pos, scale3(a.rgtFlat, side * a.hw)), e1 = add3(b.pos, scale3(b.rgtFlat, side * b.hw));
            const o0 = add3(a.pos, scale3(a.rgtFlat, side * (a.hw + wOut))), o1 = add3(b.pos, scale3(b.rgtFlat, side * (b.hw + wOut)));
            e0[1] -= 0.05; e1[1] -= 0.05;
            o0[1] = a.pos[1] - (rd.biome === 2 ? 0.14 : 1.35);
            o1[1] = b.pos[1] - (rd.biome === 2 ? 0.14 : 1.35);
            const vc = rd.biome === 2 ? [0.46, 0.48, 0.51] : (rd.biome === 6 ? [0.15, 0.24, 0.12] : [0.19, 0.32, 0.15]);
            staticMB.quad(e0, e1, o1, o0, [[0,0],[1,0],[1,1],[0,1]], vc, rd.biome === 2 ? 0.0 : 0.02, [0, 1, 0]);
          }
          // Real 3D Concrete Mountain Tunnel (arch vault, portals, warm amber lights & rocky mountain ridge overburden!)
          if (a.inTunnel && b.inTunnel) {
            const tRad = a.hw + 2.0;
            const archSegs = 8;
            for (let s = 0; s < archSegs; s++) {
              const th0 = (s / archSegs) * Math.PI;
              const th1 = ((s + 1) / archSegs) * Math.PI;
              const p00 = add3(add3(a.pos, scale3(a.rgtFlat, Math.cos(th0) * tRad)), [0, Math.sin(th0) * 7.2, 0]);
              const p01 = add3(add3(a.pos, scale3(a.rgtFlat, Math.cos(th1) * tRad)), [0, Math.sin(th1) * 7.2, 0]);
              const p11 = add3(add3(b.pos, scale3(b.rgtFlat, Math.cos(th1) * tRad)), [0, Math.sin(th1) * 7.2, 0]);
              const p10 = add3(add3(b.pos, scale3(b.rgtFlat, Math.cos(th0) * tRad)), [0, Math.sin(th0) * 7.2, 0]);
              const wallCol = (s === 0 || s === archSegs - 1) ? [0.36, 0.36, 0.38] : [0.24, 0.25, 0.27];
              staticMB.quad(p00, p01, p11, p10, [[0,0],[1,0],[1,1],[0,1]], wallCol, 0.0);
            }
            // Outer sculpted rocky mountain ridge shell sitting cleanly OVER the tunnel arch
            const m0L = add3(a.pos, scale3(a.rgtFlat, -(tRad + 22)));
            const m0R = add3(a.pos, scale3(a.rgtFlat,  (tRad + 22)));
            const m1L = add3(b.pos, scale3(b.rgtFlat, -(tRad + 22)));
            const m1R = add3(b.pos, scale3(b.rgtFlat,  (tRad + 22)));
            const m0T = add3(a.pos, [0, 16.5, 0]);
            const m1T = add3(b.pos, [0, 16.5, 0]);
            rockMB.quad(m0L, m1L, m1T, m0T, [[0,0],[1,0],[1,1],[0,1]], [0.20, 0.24, 0.19], 0.038);
            rockMB.quad(m0T, m1T, m1R, m0R, [[0,0],[1,0],[1,1],[0,1]], [0.22, 0.25, 0.20], 0.038);
            // Warm glowing sodium ceiling light strips every 3rd segment
            if (i % 3 === 0) {
              staticMB.box(a.pos[0], a.pos[1] + 6.85, a.pos[2], 1.2, 0.22, 3.2, -Math.atan2(a.fwd[0], a.fwd[2]), [1.0, 0.72, 0.32], 0.5);
            }
            // Tunnel Portal concrete headwalls at start & end
            const isStart = rd.tunnelRange && i === rd.tunnelRange[0];
            const isEnd = rd.tunnelRange && i === rd.tunnelRange[1] - 1;
            if (isStart || isEnd) {
              const yaw = Math.atan2(a.fwd[0], a.fwd[2]);
              staticMB.box(a.pos[0], a.pos[1] + 8.6, a.pos[2], tRad * 2.5, 3.2, 1.8, -yaw, [0.58, 0.60, 0.62], 0.0);
              staticMB.box(a.pos[0] + a.rgtFlat[0]*(-tRad-1.2), a.pos[1] + 4.2, a.pos[2] + a.rgtFlat[2]*(-tRad-1.2), 2.8, 8.8, 2.2, -yaw, [0.54, 0.56, 0.59], 0.0);
              staticMB.box(a.pos[0] + a.rgtFlat[0]*( tRad+1.2), a.pos[1] + 4.2, a.pos[2] + a.rgtFlat[2]*( tRad+1.2), 2.8, 8.8, 2.2, -yaw, [0.54, 0.56, 0.59], 0.0);
              // Illuminated tunnel height warning sign (amber stripe)
              staticMB.box(a.pos[0], a.pos[1] + 8.2, a.pos[2], 5.6, 1.1, 2.0, -yaw, [0.95, 0.68, 0.14], 0.5);
            }
          }
          // Subtle Torii gates on Cedar Forest Pass (outside tunnel)
          if (rd.biome === 6 && !a.inTunnel && (i === 18 || i === 66 || i === 198)) {
            const yaw = Math.atan2(a.fwd[0], a.fwd[2]);
            const span = a.hw + 2.5;
            const lp = add3(a.pos, scale3(a.rgtFlat, -span));
            const rp = add3(a.pos, scale3(a.rgtFlat,  span));
            woodMB.cylinder(lp[0], lp[1]-0.5, lp[2], 0.58, 0.48, 10.6, 8, [0.85, 0.14, 0.11], 0.045);
            woodMB.cylinder(rp[0], rp[1]-0.5, rp[2], 0.58, 0.48, 10.6, 8, [0.85, 0.14, 0.11], 0.045);
            woodMB.box(a.pos[0], a.pos[1]+8.4, a.pos[2], span*2.35, 0.85, 0.72, -yaw, [0.85, 0.14, 0.11], 0.045);
            woodMB.box(a.pos[0], a.pos[1]+10.1, a.pos[2], span*2.65, 0.9, 1.1, -yaw, [0.10, 0.10, 0.12], 0.045);
          }
        }

        // Automatic 3D Curve Chevron Arrow Signs on sharper countryside / forest / rally bends
        if (!isElevated && !a.inTunnel && (rd.biome === 5 || rd.biome === 6 || isUnpaved) && i % 5 === 0 && Math.abs(a.curv || 0) > 0.095) {
          const outSide = a.curv > 0 ? 1 : -1;
          const cp = add3(a.pos, scale3(a.rgtFlat, outSide * (a.hw + 2.2)));
          propInstances.chevron.push({ x: cp[0], y: cp[1] - 0.1, z: cp[2], s: 1.0, yaw: Math.atan2(a.fwd[0], a.fwd[2]) + (outSide > 0 ? 0.35 : -0.35), tint: [1, 1, 1] });
        }
      }
    }

    // Real 3D Japanese Highway Directional Road Signs at every intersection plaza
    for (let k = 0; k < OPEN_WORLD.intersections.length; k++) {
      const ix = OPEN_WORLD.intersections[k];
      const ang = (k * 0.9) % (Math.PI * 2);
      const sx = ix.pos[0] + Math.cos(ang) * (ix.r + 2.8);
      const sz = ix.pos[2] + Math.sin(ang) * (ix.r + 2.8);
      const sy = ix.pos[1];
      staticMB.box(sx, sy + 3.0, sz, 0.28, 6.0, 0.28, 0, [0.46, 0.49, 0.54], 0.0);
      const boardCol = ix.biome === 2 ? [0.05, 0.32, 0.64] : [0.06, 0.44, 0.24];
      staticMB.box(sx, sy + 5.6, sz, 4.4, 1.85, 0.26, -ang + Math.PI * 0.5, boardCol, 0.0);
      staticMB.box(sx, sy + 5.6, sz, 4.6, 2.02, 0.18, -ang + Math.PI * 0.5, [0.92, 0.94, 0.96], 0.0);
    }

    // Real 3D mid-rise Tokyo city blocks flanking Midtown City Ave & Bayfront Cross St
    for (const rd of OPEN_WORLD.roads) {
      if (rd.biome !== 2) continue;
      for (let i = 10; i < rd.pts.length - 10; i += 9) {
        const a = rd.pts[i];
        for (const side of [-1, 1]) {
          if (owRng() < 0.25) continue;
          const bw = 16 + owRng() * 14, bd = 14 + owRng() * 14, bh = 22 + owRng() * 58;
          const bx = a.pos[0] + a.rgtFlat[0] * side * (a.hw + 14 + bw * 0.55);
          const bz = a.pos[2] + a.rgtFlat[2] * side * (a.hw + 14 + bw * 0.55);
          if (Math.sqrt(findClosestTrack(bx, bz).d2) < 28) continue;
          let hitRoad = false;
          for (const rd2 of OPEN_WORLD.roads) {
            for (let j = 0; j < rd2.pts.length; j += 3) {
              if (Math.hypot(bx - rd2.pts[j].pos[0], bz - rd2.pts[j].pos[2]) < rd2.hw + Math.max(bw, bd) * 0.55 + 6) {
                hitRoad = true; break;
              }
            }
            if (hitRoad) break;
          }
          if (hitRoad) continue;
          for (const ix of OPEN_WORLD.intersections) {
            if (Math.hypot(bx - ix.pos[0], bz - ix.pos[2]) < ix.r + Math.max(bw, bd) * 0.55 + 6) { hitRoad = true; break; }
          }
          if (hitRoad) continue;
          const yaw = Math.atan2(a.fwd[0], a.fwd[2]);
          const bCol = owRng() < 0.5 ? [0.88, 0.92, 0.98] : [0.95, 0.90, 0.84];
          addTower(bx, bz, bw, bd, bh, yaw, bCol, 900 + i * 2 + (side > 0 ? 1 : 0));
          towerSolids.push({ x: bx, z: bz, r: Math.min(bw, bd) * 0.48 + 1.4 });
        }
      }
    }

    // Real 3D mountain river water ribbon flowing through the carved Valley Gorge under west_bridge
    waterMB.quad(
      [-680, -0.6, -540], [-680, -0.6, -120], [-530, -0.6, -120], [-530, -0.6, -540],
      [[0,0],[1,0],[1,1],[0,1]], [0.06, 0.25, 0.42], 0.75, [0, 1, 0]
    );

    // Real 3D Alpine Mountain Lake water disc + wooden fishing pier!
    {
      const lx = ALPINE_LAKE.x, ly = ALPINE_LAKE.waterY, lz = ALPINE_LAKE.z, lr = ALPINE_LAKE.r + 36;
      const segs = 28;
      for (let s = 0; s < segs; s++) {
        const a0 = (s / segs) * Math.PI * 2, a1 = ((s + 1) / segs) * Math.PI * 2;
        waterMB.tri(
          [lx, ly, lz],
          [lx + Math.cos(a0) * lr * 1.12, ly, lz + Math.sin(a0) * lr * 0.94],
          [lx + Math.cos(a1) * lr * 1.12, ly, lz + Math.sin(a1) * lr * 0.94],
          [0, 1, 0], [[0.5, 0.5], [1, 0], [1, 1]], [0.06, 0.30, 0.46], 0.75
        );
      }
      // Wooden Lakeside Fishing Pier jutting out toward the Alpine Lake
      const pz0 = lz + lr * 0.88;
      woodMB.box(lx, ly + 0.55, pz0 - 16, 4.2, 0.38, 34, 0, [0.46, 0.32, 0.19], 0.045);
      for (let pk = 0; pk < 5; pk++) {
        for (const sx of [-1.8, 1.8]) {
          woodMB.cylinder(lx + sx, ly - 1.8, pz0 - 4 - pk * 7, 0.22, 0.22, 3.6, 6, [0.34, 0.22, 0.14], 0.045);
        }
      }
    }
  }

  // Helper: check clearance against TRACK + ALL 9 open-world branches + intersections + lake water
  const minDistAnyRoad = (wx, wz) => {
    const clT = findClosestTrack(wx, wz);
    let bestD = Math.sqrt(clT.d2) - TRACK.pts[clT.idx].hw;
    const clB = findClosestBranchRoad(wx, wz);
    if (clB) {
      const db = Math.sqrt(clB.d2) - clB.node.hw;
      if (db < bestD) bestD = db;
    }
    for (let i = 0; i < OPEN_WORLD.intersections.length; i++) {
      const ix = OPEN_WORLD.intersections[i];
      const di = Math.hypot(wx - ix.pos[0], wz - ix.pos[2]) - ix.r;
      if (di < bestD) bestD = di;
    }
    // Keep trees out of deep Alpine Lake center
    const lakeD = Math.hypot((wx - ALPINE_LAKE.x) / 1.12, (wz - ALPINE_LAKE.z) / 0.94) - ALPINE_LAKE.r;
    if (lakeD < bestD) bestD = lakeD;
    return bestD;
  };

  // D) Procedural Terrain Heightfield (~2.64 km x 2.64 km) stitched cleanly below ALL ground roads & junctions
  const gMin = -1320, gMax = 1320, gStep = 33;
  const gCount = Math.floor((gMax - gMin) / gStep);
  const gHeights = [];
  const gCols = [];
  for (let iz = 0; iz <= gCount; iz++) {
    gHeights[iz] = []; gCols[iz] = [];
    for (let ix = 0; ix <= gCount; ix++) {
      const wx = gMin + ix * gStep;
      const wz = gMin + iz * gStep;
      const cl = findClosestTrack(wx, wz);
      const distT = Math.sqrt(cl.d2);
      const tNode = pts[cl.idx];
      let h = terrainBaseHeight(wx, wz);

      // Nearest ground-level road (skip elevated city_flyover so city_ave stays flat beneath it!)
      let nearY = tNode.pos[1], nearHW = tNode.hw, nearDist = distT, nearBridge = (tNode.biome === 1);
      const br = findClosestBranchRoad(wx, wz, 2.0);
      if (br && !br.isFlyover) {
        const dBr = Math.sqrt(br.d2);
        if (dBr - br.node.hw < nearDist - nearHW) {
          nearDist = dBr; nearY = br.node.pos[1]; nearHW = br.node.hw; nearBridge = br.isBridge;
        }
      }
      for (let k = 0; k < OPEN_WORLD.intersections.length; k++) {
        const jx = OPEN_WORLD.intersections[k];
        const dJ = Math.hypot(wx - jx.pos[0], wz - jx.pos[2]);
        if (dJ - jx.r < nearDist - nearHW) {
          nearDist = dJ; nearY = jx.pos[1]; nearHW = jx.r; nearBridge = false;
        }
      }

      if (nearBridge && nearDist < 38) {
        h = Math.min(h, -1.8); // water bay / carved gorge beneath bridge deck!
        if (tNode.biome === 1 && distT < 35) h = -6.0;
      } else {
        const roadClear = nearHW + 6.5;
        const blend = smoothstep(roadClear, roadClear + 36, nearDist);
        const safeRoadY = nearY - 1.35;
        h = lerp(safeRoadY, Math.max(h, safeRoadY - 12), blend);
        if (nearDist < roadClear + 10) h = Math.min(h, safeRoadY);
      }
      gHeights[iz][ix] = h;
      // Rich biome terrain coloring (coastal sand, emerald countryside, dark forest floor, rocky peaks)
      let col;
      if (h < -1.8) col = [0.42, 0.40, 0.33];
      else if (h > 28) col = lerp3([0.20, 0.24, 0.20], [0.34, 0.31, 0.29], smoothstep(28, 48, h));
      else col = lerp3([0.15, 0.29, 0.13], [0.22, 0.35, 0.16], (Math.sin(wx * 0.025) + 1) * 0.5);
      if (wx < -350 && wz < -420) col = lerp3(col, [0.14, 0.22, 0.11], 0.45); // deep cedar forest floor
      if (tNode.biome === 3 && distT < 50) col = lerp3(col, [0.46, 0.34, 0.36], 0.25); // fallen sakura petals
      gCols[iz][ix] = col;
    }
  }
  for (let iz = 0; iz < gCount; iz++) {
    for (let ix = 0; ix < gCount; ix++) {
      const x0 = gMin + ix * gStep, x1 = x0 + gStep;
      const z0 = gMin + iz * gStep, z1 = z0 + gStep;
      const p00 = [x0, gHeights[iz][ix], z0];
      const p10 = [x1, gHeights[iz][ix+1], z0];
      const p11 = [x1, gHeights[iz+1][ix+1], z1];
      const p01 = [x0, gHeights[iz+1][ix], z1];
      const c = gCols[iz][ix];
      landMB.quad(p00, p01, p11, p10, [[0,0],[1,0],[1,1],[0,1]], c, 0.02);
    }
  }

  TERRAIN = { gMin, gStep, gCount, h: gHeights };
  {
    const H = (i, k) => gHeights[clamp(k, 0, gCount)][clamp(i, 0, gCount)];
    const d = landMB.data;
    for (let o = 0; o < d.length; o += 12) {
      const i = Math.round((d[o] - gMin) / gStep), k = Math.round((d[o+2] - gMin) / gStep);
      const n = normalize3([H(i-1,k) - H(i+1,k), 2 * gStep, H(i,k-1) - H(i,k+1)]);
      d[o+3] = n[0]; d[o+4] = n[1]; d[o+5] = n[2];
    }
  }

  // Countryside & Deep Forest: trees, boulders, villages + CHUNKED REAL POLY HAVEN 3D MODELS
  {
    const sc = mulberry32(8484);
    const y = (x, z) => {
      const u = clamp((x - gMin) / gStep, 0, gCount - 0.001), v = clamp((z - gMin) / gStep, 0, gCount - 0.001);
      const ix = Math.floor(u), iz = Math.floor(v), fx = u - ix, fz = v - iz;
      const h00 = gHeights[iz][ix], h10 = gHeights[iz][ix+1], h01 = gHeights[iz+1][ix], h11 = gHeights[iz+1][ix+1];
      return fz >= fx ? h00 + (h11 - h01) * fx + (h01 - h00) * fz : h00 + (h10 - h00) * fx + (h11 - h10) * fz;
    };
    const free = (x, z, m) => x > gMin + 45 && x < gMin + gCount * gStep - 45 && z > gMin + 45 && z < gMin + gCount * gStep - 45 &&
      y(x, z) > -1.2 && minDistAnyRoad(x, z) > m;
    const spread = () => gMin + 45 + sc() * (gCount * gStep - 90);

    // Tall instanced cedar/sakura tree canopies (paired with real Poly Haven understory/trunks/stumps!)
    for (let k = 0; k < 210; k++) {
      const cx = spread(), cz = spread();
      const inForest = cx < -200 && cz < -400;
      const pink = !inForest && sc() < 0.28;
      const trees = inForest ? 12 : 8;
      for (let t = 0; t < trees; t++) {
        const x = cx + (sc() - 0.5) * 52, z = cz + (sc() - 0.5) * 52;
        if (!free(x, z, 18)) continue;
        propInstances[pink ? 'sakura' : 'pine'].push({ x, y: y(x, z) - 0.35, z, s: 0.85 + sc() * 0.65, yaw: sc() * 6.28, tint: [0.88 + sc() * 0.16, 0.90 + sc() * 0.14, 0.88] });
      }
    }
    for (let k = 0; k < 220; k++) {
      const x = spread(), z = spread();
      if (free(x, z, 16)) propInstances.rock.push({ x, y: y(x, z) - 0.4, z, s: 0.7 + sc() * 1.8, yaw: sc() * 6.28, tint: [0.95, 0.95, 0.92] });
      const gx = spread(), gz = spread();
      if (free(gx, gz, 12)) propInstances.shrub.push({ x: gx, y: y(gx, gz) - 0.2, z: gz, s: 0.6 + sc(), yaw: sc() * 6.28, tint: [0.62, 0.86, 0.56] });
    }
    for (let k = 0; k < 22; k++) { // Countryside villages clear of all roads
      const cx = spread(), cz = spread(), face = sc() * 6.28;
      if (cx > 250 && cz < 400) continue; // keep Tokyo city core clear
      for (let t = 0; t < 6; t++) {
        const x = cx + (t % 3 - 1) * 16 + sc() * 4, z = cz + (t < 3 ? -10 : 10) + sc() * 4;
        if (free(x, z, 24) && Math.abs(y(x, z) - y(cx, cz)) < 3) propInstances.house.push({ x, y: y(x, z) - 0.25, z, s: 0.95 + sc() * 0.3, yaw: face, tint: [1, 0.96 - sc() * 0.15, 0.94 - sc() * 0.2] });
      }
    }

    // ---- Populate Spatial Chunk Grid with Real Poly Haven 3D Models (13 CC0 assets!) ----
    const addPH = (slug, x, py, z, s, yaw, tint = [1, 1, 1]) => {
      const ck = Math.floor(x / OW_CHUNK_SIZE) + ',' + Math.floor(z / OW_CHUNK_SIZE);
      let chunk = OPEN_WORLD.chunks.get(ck);
      if (!chunk) {
        const cx0 = (Math.floor(x / OW_CHUNK_SIZE) + 0.5) * OW_CHUNK_SIZE;
        const cz0 = (Math.floor(z / OW_CHUNK_SIZE) + 0.5) * OW_CHUNK_SIZE;
        chunk = { key: ck, cx: cx0, cz: cz0, models: {} };
        OPEN_WORLD.chunks.set(ck, chunk);
      }
      if (!chunk.models[slug]) chunk.models[slug] = [];
      chunk.models[slug].push(x, py, z, s, yaw, tint[0], tint[1], tint[2]);
    };

    // A) Roadside Real Poly Haven Props along all 6 interconnected branch roads
    for (const rd of OPEN_WORLD.roads) {
      for (let i = 4; i < rd.pts.length - 4; i++) {
        const p = rd.pts[i];
        const yaw = Math.atan2(p.fwd[0], p.fwd[2]);
        if (rd.biome === 2) {
          // City Avenue: street lamps, utility cabinets, road barriers, industrial barrels
          if (i % 6 === 0) {
            for (const side of [-1, 1]) {
              const lx = p.pos[0] + p.rgtFlat[0] * side * (p.hw + 2.4);
              const lz = p.pos[2] + p.rgtFlat[2] * side * (p.hw + 2.4);
              addPH('street_lamp_02', lx, p.pos[1] - 0.08, lz, 3.3, yaw + (side > 0 ? Math.PI * 0.5 : -Math.PI * 0.5), [1, 1, 1]);
            }
          }
          if (i % 15 === 3) {
            const side = sc() > 0.5 ? 1 : -1;
            const ux = p.pos[0] + p.rgtFlat[0] * side * (p.hw + 3.2);
            const uz = p.pos[2] + p.rgtFlat[2] * side * (p.hw + 3.2);
            addPH('utility_box_01', ux, p.pos[1] - 0.1, uz, 1.35, yaw + side * Math.PI * 0.5, [1, 1, 1]);
          }
          if (i % 19 === 7) {
            const side = sc() > 0.5 ? 1 : -1;
            const bx = p.pos[0] + p.rgtFlat[0] * side * (p.hw + 2.8);
            const bz = p.pos[2] + p.rgtFlat[2] * side * (p.hw + 2.8);
            addPH('Barrel_01', bx, p.pos[1] - 0.1, bz, 1.15, sc() * 6.28, [1, 1, 1]);
          }
        } else if (rd.isBridge && (i === 5 || i === 6 || i === rd.pts.length - 6 || i === rd.pts.length - 7)) {
          // Concrete road barriers guarding bridge approaches
          for (const side of [-1, 1]) {
            const bx = p.pos[0] + p.rgtFlat[0] * side * (p.hw + 1.1);
            const bz = p.pos[2] + p.rgtFlat[2] * side * (p.hw + 1.1);
            addPH('concrete_road_barrier_02', bx, p.pos[1], bz, 1.25, yaw + Math.PI * 0.5, [1, 1, 1]);
          }
        } else if (rd.biome === 5) {
          // Countryside Loop: shrubs, tall grass clumps, rocks & occasional roadside barrels
          if (i % 3 === 0) {
            const side = sc() > 0.5 ? 1 : -1;
            const ox = p.pos[0] + p.rgtFlat[0] * side * (p.hw + 4.5 + sc() * 6.5);
            const oz = p.pos[2] + p.rgtFlat[2] * side * (p.hw + 4.5 + sc() * 6.5);
            addPH(sc() > 0.45 ? 'shrub_03' : 'grass_medium_02', ox, y(ox, oz) - 0.08, oz, 1.8 + sc() * 0.9, sc() * 6.28, [0.95, 1.0, 0.92]);
          }
          if (i % 9 === 0) {
            const side = sc() > 0.5 ? 1 : -1;
            const rx = p.pos[0] + p.rgtFlat[0] * side * (p.hw + 6.5 + sc() * 8.0);
            const rz = p.pos[2] + p.rgtFlat[2] * side * (p.hw + 6.5 + sc() * 8.0);
            addPH('rock_07', rx, y(rx, rz) - 0.15, rz, 7.5 + sc() * 5.0, sc() * 6.28, [1, 1, 1]);
          }
        } else if (rd.biome === 6) {
          // Cedar Forest Pass: ferns, mossy rock clusters, boulders, stumps & dead trunks
          if (i % 2 === 0) {
            const side = sc() > 0.5 ? 1 : -1;
            const fx = p.pos[0] + p.rgtFlat[0] * side * (p.hw + 3.8 + sc() * 8.5);
            const fz = p.pos[2] + p.rgtFlat[2] * side * (p.hw + 3.8 + sc() * 8.5);
            addPH(sc() > 0.4 ? 'fern_02' : 'shrub_02', fx, y(fx, fz) - 0.1, fz, sc() > 0.4 ? (1.2 + sc() * 0.7) : (0.65 + sc() * 0.4), sc() * 6.28, [0.92, 0.98, 0.90]);
          }
          if (i % 7 === 0) {
            const side = sc() > 0.5 ? 1 : -1;
            const rx = p.pos[0] + p.rgtFlat[0] * side * (p.hw + 7.0 + sc() * 9.0);
            const rz = p.pos[2] + p.rgtFlat[2] * side * (p.hw + 7.0 + sc() * 9.0);
            addPH(sc() > 0.45 ? 'rock_moss_set_01' : 'boulder_01', rx, y(rx, rz) - 0.25, rz, sc() > 0.45 ? (0.85 + sc() * 0.45) : (1.7 + sc() * 1.3), sc() * 6.28, [1, 1, 1]);
          }
          if (i % 11 === 4) {
            const side = sc() > 0.5 ? 1 : -1;
            const tx = p.pos[0] + p.rgtFlat[0] * side * (p.hw + 6.0 + sc() * 10.0);
            const tz = p.pos[2] + p.rgtFlat[2] * side * (p.hw + 6.0 + sc() * 10.0);
            addPH(sc() > 0.5 ? 'tree_stump_01' : 'dead_tree_trunk', tx, y(tx, tz) - 0.1, tz, sc() > 0.5 ? (1.1 + sc() * 0.6) : (1.4 + sc() * 0.9), sc() * 6.28, [1, 1, 1]);
          }
        } else if (rd.surface === 'dirt' || rd.surface === 'gravel') {
          // Dirt Lake Trail & Fuji Gravel Ridge: natural rocks, shrubs & tall grass tufts
          if (i % 3 === 0) {
            const side = sc() > 0.5 ? 1 : -1;
            const ox = p.pos[0] + p.rgtFlat[0] * side * (p.hw + 3.2 + sc() * 5.0);
            const oz = p.pos[2] + p.rgtFlat[2] * side * (p.hw + 3.2 + sc() * 5.0);
            addPH(rd.surface === 'dirt' ? (sc() > 0.4 ? 'grass_medium_02' : 'shrub_03') : (sc() > 0.45 ? 'rock_07' : 'boulder_01'), ox, y(ox, oz) - 0.12, oz, rd.surface === 'dirt' ? (1.8 + sc() * 0.9) : (sc() > 0.45 ? (7.0 + sc() * 5.0) : (1.2 + sc() * 0.9)), sc() * 6.28, [1, 1, 1]);
          }
        }
      }
    }

    // Alpine Lake shoreline rocks, shrubs & rustic barrels near fishing pier
    for (let k = 0; k < 28; k++) {
      const ang = (k / 28) * Math.PI * 2;
      const rx = ALPINE_LAKE.x + Math.cos(ang) * (ALPINE_LAKE.r + 22 + sc() * 18) * 1.12;
      const rz = ALPINE_LAKE.z + Math.sin(ang) * (ALPINE_LAKE.r + 22 + sc() * 18) * 0.94;
      const ry = y(rx, rz);
      if (ry < ALPINE_LAKE.waterY - 0.4) continue;
      addPH(k % 3 === 0 ? 'rock_07' : (k % 3 === 1 ? 'grass_medium_02' : 'shrub_03'), rx, ry - 0.1, rz, k % 3 === 0 ? (8 + sc() * 6) : (1.9 + sc() * 0.9), sc() * 6.28, [1, 1, 1]);
    }
    addPH('Barrel_01', ALPINE_LAKE.x - 3.2, ALPINE_LAKE.waterY + 0.72, ALPINE_LAKE.z + ALPINE_LAKE.r * 0.92 + 24, 1.1, 0.4, [1, 1, 1]);
    addPH('Barrel_01', ALPINE_LAKE.x + 3.1, ALPINE_LAKE.waterY + 0.72, ALPINE_LAKE.z + ALPINE_LAKE.r * 0.92 + 22, 1.05, 1.2, [1, 1, 1]);

    // B) Main Loop Intersection Props (barriers, lamps, utility boxes, barrels)
    for (const ix of OPEN_WORLD.intersections) {
      for (let k = 0; k < 2; k++) {
        const ang = k * Math.PI + 0.65;
        const bx = ix.pos[0] + Math.cos(ang) * (ix.r + 2.2);
        const bz = ix.pos[2] + Math.sin(ang) * (ix.r + 2.2);
        addPH('street_lamp_02', bx, ix.pos[1] - 0.08, bz, 3.4, -ang, [1, 1, 1]);
      }
      addPH('concrete_road_barrier_02', ix.pos[0] + (ix.r + 1.8), ix.pos[1], ix.pos[2] - 4, 1.25, 0.4, [1, 1, 1]);
      addPH('Barrel_01', ix.pos[0] - (ix.r + 1.8), ix.pos[1], ix.pos[2] + 3.5, 1.15, sc() * 6.28, [1, 1, 1]);
    }

    // C) Wide Open-World Biome Scatter across the full 2.64 km x 2.64 km map
    for (let k = 0; k < 260; k++) {
      const rx = spread(), rz = spread();
      if (!free(rx, rz, 10)) continue;
      const ry = y(rx, rz);
      if (rx < -200 && rz < -360) {
        // Northwest Deep Forest Floor
        const rPick = sc();
        if (rPick < 0.25) addPH('rock_moss_set_01', rx, ry - 0.3, rz, 0.9 + sc() * 0.5, sc() * 6.28, [1, 1, 1]);
        else if (rPick < 0.48) addPH('fern_02', rx, ry - 0.05, rz, 1.3 + sc() * 0.9, sc() * 6.28, [0.92, 1.0, 0.88]);
        else if (rPick < 0.68) addPH('tree_stump_01', rx, ry - 0.08, rz, 1.2 + sc() * 0.7, sc() * 6.28, [1, 1, 1]);
        else if (rPick < 0.84) addPH('dead_tree_trunk', rx, ry - 0.12, rz, 1.5 + sc() * 0.9, sc() * 6.28, [1, 1, 1]);
        else addPH('boulder_01', rx, ry - 0.28, rz, 1.6 + sc() * 1.4, sc() * 6.28, [1, 1, 1]);
      } else if (rx < 150) {
        // West Countryside Hills & Meadows
        const rPick = sc();
        if (rPick < 0.32) addPH('grass_medium_02', rx, ry - 0.05, rz, 2.0 + sc() * 1.2, sc() * 6.28, [0.96, 1.0, 0.90]);
        else if (rPick < 0.60) addPH('shrub_03', rx, ry - 0.06, rz, 1.7 + sc() * 1.0, sc() * 6.28, [0.95, 1.0, 0.90]);
        else if (rPick < 0.80) addPH('shrub_02', rx, ry - 0.12, rz, 0.75 + sc() * 0.45, sc() * 6.28, [0.92, 0.98, 0.90]);
        else addPH('rock_07', rx, ry - 0.15, rz, 8.0 + sc() * 6.0, sc() * 6.28, [1, 1, 1]);
      } else if (rz < 300) {
        // East Mountains / Sakura foothills
        const rPick = sc();
        if (rPick < 0.4) addPH('boulder_01', rx, ry - 0.25, rz, 1.6 + sc() * 1.6, sc() * 6.28, [1, 1, 1]);
        else if (rPick < 0.75) addPH('shrub_02', rx, ry - 0.12, rz, 0.7 + sc() * 0.45, sc() * 6.28, [0.95, 0.98, 0.92]);
        else addPH('utility_box_01', rx, ry - 0.05, rz, 1.35, sc() * 6.28, [1, 1, 1]);
      }
    }

    // D) Real Poly Haven trees and houses stand in for every code-built one
    for (let k = 0; k < propInstances.pine.length; k++) {
      const it = propInstances.pine[k];
      addPH(k % 3 === 0 ? 'ph_tree_pine' : 'ph_tree_fir', it.x, it.y, it.z, it.s * (0.8 + (k % 5) * 0.09), it.yaw, it.tint);
    }
    for (const it of propInstances.sakura) addPH('ph_tree_sakura', it.x, it.y, it.z, it.s, it.yaw, [1, 1, 1]);
    for (const it of propInstances.house) addPH('ph_house', it.x, it.y, it.z, it.s, it.yaw, it.tint);

    let phTotal = 0;
    for (const ch of OPEN_WORLD.chunks.values()) {
      for (const slug in ch.models) phTotal += ch.models[slug].length / 8;
    }
    OPEN_WORLD.streamStats.totalChunks = OPEN_WORLD.chunks.size;
    OPEN_WORLD.streamStats.phInstances = phTotal;
  }

  // Android/Mobile Optimization: spatial 280m chunk index for ALL procedural props!
  const propChunks = new Map();
  for (const key in propInstances) {
    const arr = propInstances[key];
    for (let i = 0; i < arr.length; i++) {
      const it = arr[i];
      const cxIdx = Math.floor(it.x / OW_CHUNK_SIZE);
      const czIdx = Math.floor(it.z / OW_CHUNK_SIZE);
      const ck = cxIdx + ',' + czIdx;
      let ch = propChunks.get(ck);
      if (!ch) {
        ch = { cx: (cxIdx + 0.5) * OW_CHUNK_SIZE, cz: (czIdx + 0.5) * OW_CHUNK_SIZE, byKey: {} };
        propChunks.set(ck, ch);
      }
      if (!ch.byKey[key]) ch.byKey[key] = [];
      ch.byKey[key].push(it);
    }
  }
  OPEN_WORLD.propChunks = propChunks;

  // E) Shimmering Coastal Ocean Plane
  waterMB.quad(
    [-1900, -3.2, -1900], [-1900, -3.2, 2200], [2200, -3.2, 2200], [2200, -3.2, -1900],
    [[0,0],[1,0],[1,1],[0,1]], [0.08, 0.26, 0.42], 0.75, [0, 1, 0]
  );

  return {
    road: roadMB.upload(),
    stat: staticMB.upload(),
    wood: woodMB.upload(),
    rock: rockMB.upload(),
    rails: railMB.upload(),
    land: landMB.upload(),
    city: cityMB.upload(),
    water: waterMB.upload(),
    props: propInstances
  };
}

/* =====================================================================
   8. ADVANCED 3D VEHICLE SYSTEM — SCULPTED GT3 CUP, LOD, PARTS & GLB 2.0
   ===================================================================== */
function uploadCarBuf(mb) {
  const src = mb.data;
  const out = new Float32Array((src.length / 12) * 7);
  let j = 0;
  for (let i = 0; i < src.length; i += 12) {
    out[j++] = src[i];   out[j++] = src[i+1]; out[j++] = src[i+2];
    out[j++] = src[i+3]; out[j++] = src[i+4]; out[j++] = src[i+5];
    out[j++] = src[i+11]; // material ID
  }
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, out, gl.STATIC_DRAW);
  return { buf, count: out.length / 7 };
}

function uploadCarArrays(arr) {
  const out = arr instanceof Float32Array ? arr : new Float32Array(arr);
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, out, gl.STATIC_DRAW);
  return { buf, count: out.length / 7 };
}

// Helper: emit a quad with smooth vertex normals per corner (for organic metallic reflections!)
function pushSmoothQuad(mb, p0, p1, p2, p3, n0, n1, n2, n3, mat) {
  mb.vert(p0[0], p0[1], p0[2], n0[0], n0[1], n0[2], 0, 0, 1, 1, 1, mat);
  mb.vert(p1[0], p1[1], p1[2], n1[0], n1[1], n1[2], 1, 0, 1, 1, 1, mat);
  mb.vert(p2[0], p2[1], p2[2], n2[0], n2[1], n2[2], 1, 1, 1, 1, 1, mat);
  mb.vert(p0[0], p0[1], p0[2], n0[0], n0[1], n0[2], 0, 0, 1, 1, 1, mat);
  mb.vert(p2[0], p2[1], p2[2], n2[0], n2[1], n2[2], 1, 1, 1, 1, 1, mat);
  mb.vert(p3[0], p3[1], p3[2], n3[0], n3[1], n3[2], 0, 1, 1, 1, 1, mat);
}

// Helper: add a curved widebody fender arch hugging the tire cleanly
function addWheelArch(mb, sx, wz, rad, width, flare, maxH, mat) {
  const segs = 12;
  const rLip = rad + 0.02;
  const rOut = rad + 0.055;
  const rOuterLip = rad + 0.09;
  const xIn = sx * (width * 0.5 - 0.10);
  const xOut = sx * (width * 0.5 + flare * 0.72);
  const xFace = sx * (width * 0.5 + flare * 0.68);
  for (let i = 0; i < segs; i++) {
    const a0 = -0.18 + (i / segs) * (Math.PI + 0.36);
    const a1 = -0.18 + ((i + 1) / segs) * (Math.PI + 0.36);
    const y0 = Math.min(maxH, Math.max(0.20, 0.36 + Math.sin(a0) * rOut));
    const z0 = wz + Math.cos(a0) * rOut;
    const y1 = Math.min(maxH, Math.max(0.20, 0.36 + Math.sin(a1) * rOut));
    const z1 = wz + Math.cos(a1) * rOut;
    const ly0 = Math.min(maxH - 0.03, Math.max(0.20, 0.36 + Math.sin(a0) * rLip));
    const lz0 = wz + Math.cos(a0) * rLip;
    const ly1 = Math.min(maxH - 0.03, Math.max(0.20, 0.36 + Math.sin(a1) * rLip));
    const lz1 = wz + Math.cos(a1) * rLip;
    const oy0 = Math.min(maxH + 0.01, Math.max(0.20, 0.36 + Math.sin(a0) * rOuterLip));
    const oz0 = wz + Math.cos(a0) * rOuterLip;
    const oy1 = Math.min(maxH + 0.01, Math.max(0.20, 0.36 + Math.sin(a1) * rOuterLip));
    const oz1 = wz + Math.cos(a1) * rOuterLip;
    const nOut0 = normalize3([sx * 0.78, Math.sin(a0) * 0.58, Math.cos(a0) * 0.22]);
    const nOut1 = normalize3([sx * 0.78, Math.sin(a1) * 0.58, Math.cos(a1) * 0.22]);
    pushSmoothQuad(mb, [xOut, ly0, lz0], [xOut, ly1, lz1], [xIn, y1, z1], [xIn, y0, z0], nOut0, nOut1, nOut1, nOut0, mat);
    pushSmoothQuad(mb, [xFace, ly0, lz0], [xFace, ly1, lz1], [xOut, oy1, oz1], [xOut, oy0, oz0],
      [sx, 0, 0], [sx, 0, 0], nOut1, nOut0, mat);
    // Dark recessed wheel well liner behind tire
    mb.quad([xIn, ly0, lz0], [xIn, ly1, lz1], [xOut * 0.88, ly1, lz1], [xOut * 0.88, ly0, lz0],
      [[0,0],[1,0],[1,1],[0,1]], [1,1,1], 2);
  }
}

// Helper: add tilted strut/bar box (e.g. swan-neck wing pylons, roll cage X-brace)
function addTubeBar(mb, p0, p1, r, colMat) {
  const dir = sub3(p1, p0);
  const len = Math.hypot(dir[0], dir[1], dir[2]);
  if (len < 0.001) return;
  const f = scale3(dir, 1 / len);
  const up = Math.abs(f[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0];
  const u = normalize3(cross3(f, up));
  const v = normalize3(cross3(f, u));
  const segs = 6;
  for (let i = 0; i < segs; i++) {
    const a0 = (i / segs) * Math.PI * 2;
    const a1 = ((i + 1) / segs) * Math.PI * 2;
    const o0 = add3(scale3(u, Math.cos(a0) * r), scale3(v, Math.sin(a0) * r));
    const o1 = add3(scale3(u, Math.cos(a1) * r), scale3(v, Math.sin(a1) * r));
    const n0 = normalize3(o0), n1 = normalize3(o1);
    pushSmoothQuad(mb, add3(p0, o0), add3(p0, o1), add3(p1, o1), add3(p1, o0), n0, n1, n1, n0, colMat);
  }
}

function buildCarMeshes(spec) {
  const s = spec.style;
  const isGT3 = !!s.gt3;
  const hw = s.width * 0.5;
  const hl = s.length * 0.5;
  const rY = s.roofH;

  // Higher-resolution sculpted cross-sections for smooth organic curves
  const slices = isGT3 ? [
    [-hl,        hw*0.84, hw*0.92, hw*0.76, 0.28, 0.78, 0.86],
    [-hl+0.28,   hw*0.97, hw*1.04, hw*0.82, 0.23, 0.85, 0.93],
    [-hl+0.70,   hw*1.01, hw*1.05, hw*0.78, 0.21, 0.88, 0.95],
    [s.cabStart, hw*1.00, hw*1.02, hw*0.66, 0.21, 0.86, rY-0.08],
    [-0.18,      hw*0.94, hw*0.96, hw*0.60, 0.21, 0.82, rY],
    [0.36,       hw*0.94, hw*0.96, hw*0.60, 0.21, 0.80, rY-0.02],
    [s.cabEnd,   hw*0.98, hw*1.00, hw*0.80, 0.21, 0.76, 0.81],
    [hl-0.88,    hw*1.00, hw*1.02, hw*0.84, 0.21, 0.71, 0.74],
    [hl-0.42,    hw*0.95, hw*0.94, hw*0.79, 0.22, 0.62, 0.64],
    [hl-0.12,    hw*0.86, hw*0.84, hw*0.72, 0.24, 0.50, 0.53],
    [hl,         hw*0.74, hw*0.70, hw*0.58, 0.28, 0.42, 0.44]
  ] : [
    [-hl,        hw*0.86, hw*0.92, hw*0.78, 0.28, 0.78, 0.88],
    [-hl+0.34,   hw*0.98, hw*1.02, hw*0.85, 0.23, 0.86, 0.95],
    [s.cabStart, hw*1.00, hw*1.02, hw*0.72, 0.22, 0.88, rY-0.06],
    [s.cabStart*0.35, hw*0.96, hw*0.98, hw*0.64, 0.22, 0.84, rY],
    [s.cabEnd*0.35,   hw*0.96, hw*0.98, hw*0.64, 0.22, 0.82, rY-0.02],
    [s.cabEnd,   hw*1.00, hw*1.00, hw*0.84, 0.22, 0.78, 0.82],
    [hl-0.65,    hw*0.98, hw*0.96, hw*0.82, 0.22, 0.66, 0.72],
    [hl-0.15,    hw*0.90, hw*0.86, hw*0.72, 0.24, 0.52, 0.56],
    [hl,         hw*0.76, hw*0.72, hw*0.60, 0.28, 0.44, 0.46]
  ];

  function ringPts(sl) {
    const [z, wb, wm, wt, yb, ym, yt] = sl;
    return [
      [-wb, yb, z], [-wm, ym, z], [-wt, yt, z],
      [ wt, yt, z], [ wm, ym, z], [ wb, yb, z]
    ];
  }
  function ringNorms(sl) {
    const [z, wb, wm, wt, yb, ym, yt] = sl;
    return [
      normalize3([-0.92, -0.35, 0]),
      normalize3([-0.95, 0.30, 0]),
      normalize3([-0.42, 0.90, 0]),
      normalize3([ 0.42, 0.90, 0]),
      normalize3([ 0.95, 0.30, 0]),
      normalize3([ 0.92, -0.35, 0])
    ];
  }

  // Smooth lofted body shell: many cross-sections, curved sides, real wheel openings
  function buildSmoothShell(body) {
    const n = slices.length;
    function at(z) {
      let i = 0;
      while (i < n - 2 && z > slices[i+1][0]) i++;
      const a = slices[Math.max(0, i-1)], b = slices[i], c = slices[i+1], d = slices[Math.min(n-1, i+2)];
      const t = clamp((z - b[0]) / Math.max(1e-4, c[0] - b[0]), 0, 1);
      const out = [z];
      for (let k = 1; k < 7; k++) {
        const v = catmullRom(a[k], b[k], c[k], d[k], t);
        out.push(clamp(v, Math.min(b[k], c[k]) - 0.025, Math.max(b[k], c[k]) + 0.025));
      }
      return out;
    }
    const zF = s.length * 0.30, zR = -zF, R = 0.44, SUB = 4, NZ = 64;
    const grid = [], info = [];
    for (let j = 0; j <= NZ; j++) {
      const z = -hl + (2 * hl) * j / NZ;
      const [, wb, wm, wt, yb, ym, yt] = at(z);
      const cabin = yt - ym;
      const half = [
        [wb*0.93, yb], [wb*1.00, yb+0.10], [wm*1.02, lerp(yb, ym, 0.62)],
        [wm*1.00, ym-0.04], [wm*0.93, ym+0.015],
        [lerp(wm*0.93, wt, 0.62), lerp(ym, yt, 0.70)],
        [wt*0.96, yt-0.022], [wt*0.62, yt+0.012], [0, yt+0.028]
      ];
      // Raise the lower body over each tyre to cut an arch opening
      let arch = 0;
      for (const wz of [zF, zR]) {
        const dz = z - wz;
        if (Math.abs(dz) < R) arch = Math.max(arch, 0.36 + Math.sqrt(R*R - dz*dz));
      }
      const dense = [];
      for (let k = 0; k < half.length - 1; k++) {
        const a = half[Math.max(0, k-1)], b = half[k], c = half[k+1], d = half[Math.min(half.length-1, k+2)];
        for (let m = 0; m < SUB; m++) {
          const t = m / SUB;
          dense.push([catmullRom(a[0], b[0], c[0], d[0], t), catmullRom(a[1], b[1], c[1], d[1], t), k + t]);
        }
      }
      dense.push([0, half[8][1], 8]);
      const right = dense.map(q => {
        let y = q[1];
        if (arch && q[2] < 3.5) y = Math.max(y, Math.min(arch, ym - 0.015) + q[2] * 0.004);
        return [-q[0], y, z];
      });
      const ring = right.slice();
      for (let k = right.length - 2; k >= 0; k--) ring.push([-right[k][0], right[k][1], z]);
      grid.push(ring);
      info.push({ z, cabin, q: dense.map(q => q[2]) });
    }
    const M = grid[0].length, H = (M - 1) / 2;
    const nrm = grid.map((ring, j) => ring.map((pt, k) => {
      const du = sub3(ring[Math.min(M-1, k+1)], ring[Math.max(0, k-1)]);
      const dv = sub3(grid[Math.min(NZ, j+1)][k], grid[Math.max(0, j-1)][k]);
      let v = cross3(dv, du);
      if (v[0]*pt[0] + v[1]*(pt[1]-0.55) < 0) v = scale3(v, -1);
      return len3(v) > 1e-6 ? normalize3(v) : [0, 1, 0];
    }));
    for (let j = 0; j < NZ; j++) {
      const z = (info[j].z + info[j+1].z) * 0.5;
      const cabin = (info[j].cabin + info[j+1].cabin) * 0.5;
      for (let k = 0; k < M - 1; k++) {
        const hk = k < H ? k : M - 2 - k;
        const q = (info[j].q[hk] + info[j].q[Math.min(H, hk+1)]) * 0.5;
        let mat = 0;
        if (cabin > 0.14) {
          const sideWin = q > 4.25 && q < 5.9 && z > s.cabStart + 0.12 && Math.abs(z + 0.16) > 0.045;
          const screen = q >= 6.0 && (z > 0.34 || z < -0.42);
          if (sideWin || screen) mat = 1;
        }
        pushSmoothQuad(body, grid[j][k], grid[j+1][k], grid[j+1][k+1], grid[j][k+1],
          nrm[j][k], nrm[j+1][k], nrm[j+1][k+1], nrm[j][k+1], mat);
      }
    }
    // Close nose and tail
    for (const [j, dir] of [[0, -1], [NZ, 1]]) {
      const ring = grid[j], c = [0, (ring[0][1] + ring[H][1]) * 0.5, ring[0][2]];
      for (let k = 0; k < M; k++) {
        body.tri(c, ring[k], ring[(k+1) % M], [0, 0, dir], [[0,0],[1,0],[1,1]], [1,1,1], 0);
      }
    }
  }

  function buildBody(hiDetail) {
    const body = new MeshBuilder();
    const useSlices = hiDetail ? slices : [
      slices[0], slices[Math.floor(slices.length * 0.28)],
      slices[Math.floor(slices.length * 0.46)], slices[Math.floor(slices.length * 0.64)],
      slices[slices.length - 1]
    ];
    if (hiDetail) buildSmoothShell(body);
    else {
    for (let i = 0; i < useSlices.length - 1; i++) {
      const a = ringPts(useSlices[i]), b = ringPts(useSlices[i+1]);
      const na = ringNorms(useSlices[i]), nb = ringNorms(useSlices[i+1]);
      // Side doors/fenders (smooth metallic reflections!)
      pushSmoothQuad(body, a[0], b[0], b[1], a[1], na[0], nb[0], nb[1], na[1], 0);
      pushSmoothQuad(body, a[4], b[4], b[5], a[5], na[4], nb[4], nb[5], na[5], 0);
      const isRearWin = hiDetail ? (isGT3 ? i === 2 : i === 1) : (i === 1);
      const isSideWin = hiDetail ? (isGT3 ? (i === 3 || i === 4 || i === 5) : (i === 2 || i === 3 || i === 4)) : (i === 1 || i === 2);
      const isFrontWin = hiDetail ? (isGT3 ? i === 5 : i === 4) : (i === 2);
      const sideMat = isSideWin ? 1 : 0;
      const topMat = (isRearWin || isFrontWin) ? 1 : 0;
      const nTop0 = normalize3([0, 0.96, isFrontWin ? 0.26 : (isRearWin ? -0.26 : 0)]);
      const nTop1 = nTop0;
      pushSmoothQuad(body, a[1], b[1], b[2], a[2], na[1], nb[1], na[2], na[2], sideMat);
      pushSmoothQuad(body, a[3], b[3], b[4], a[4], na[3], nb[3], nb[4], na[4], sideMat);
      pushSmoothQuad(body, a[2], b[2], b[3], a[3], nTop0, nTop1, nTop1, nTop0, topMat);
    }
    // Close rear & front bumpers cleanly
    const rp = ringPts(useSlices[0]);
    body.quad(rp[0], rp[1], rp[4], rp[5], [[0,0],[1,0],[1,1],[0,1]], [1,1,1], 0, [0, 0, -1]);
    body.quad(rp[1], rp[2], rp[3], rp[4], [[0,0],[1,0],[1,1],[0,1]], [1,1,1], 0, [0, 0.12, -0.99]);
    const fp = ringPts(useSlices[useSlices.length - 1]);
    body.quad(fp[5], fp[4], fp[1], fp[0], [[0,0],[1,0],[1,1],[0,1]], [1,1,1], 0, [0, -0.05, 1]);
    body.quad(fp[4], fp[3], fp[2], fp[1], [[0,0],[1,0],[1,1],[0,1]], [1,1,1], 0, [0, 0.2, 0.98]);

    }

    // Underbody tray, flush carbon front splitter + side skirts + rear diffuser
    body.box(0, 0.20, 0, s.width*0.92, 0.10, s.length*0.90, 0, [1,1,1], 2);
    body.box(0, 0.18, hl - 0.16, s.width*0.90, 0.045, 0.34, 0, [1,1,1], 2); // Flush front splitter
    for (const sx of [-1, 1]) {
      body.box(sx * hw * 0.94, 0.19, 0, 0.12, 0.075, s.length*0.50, 0, [1,1,1], 2); // Side skirts
      if (hiDetail) {
        // Side skirt rear aero flick / winglet
        body.box(sx * hw * 0.98, 0.26, -0.80, 0.036, 0.15, 0.24, 0, [1,1,1], 2);
        // Sculpted aero wing mirrors attached cleanly to door shoulder
        body.box(sx * (hw * 0.90), 0.85, s.cabEnd * 0.62, 0.22, 0.08, 0.14, sx * 0.14, [1,1,1], 2);
        body.box(sx * (hw * 0.80), 0.82, s.cabEnd * 0.64, 0.14, 0.04, 0.07, 0, [1,1,1], 2);
      }
    }

    // Rear diffuser with multi-fin carbon strakes (inspired by GT3 Cup dead-rear ref!)
    body.box(0, 0.24, -hl + 0.06, s.width*0.84, 0.20, 0.24, 0, [1,1,1], 2);
    if (hiDetail) {
      for (const fx of [-0.62, -0.35, -0.14, 0.14, 0.35, 0.62]) {
        body.box(fx, 0.24, -hl - 0.02, 0.028, 0.19, 0.26, 0, [1,1,1], 2);
      }
      // Corner rear bumper vent slits
      for (const sx of [-1, 1]) {
        body.box(sx * hw * 0.78, 0.50, -hl + 0.03, 0.16, 0.18, 0.07, sx * 0.18, [1,1,1], 2);
      }
    }

    const wzF = s.length * 0.30, wzR = -s.length * 0.30;
    if (hiDetail) {
      // Flush sculpted widebody wheel arches (clamped under hood/beltline!)
      for (const sx of [-1, 1]) {
        addWheelArch(body, sx, wzF, 0.365, s.width * 0.92, isGT3 ? 0.12 : 0.09, 0.74, 0);
        addWheelArch(body, sx, wzR, 0.37,  s.width * 0.94, isGT3 ? 0.14 : 0.10, 0.82, 0);
      }
      // Twin front bumper side intakes + center radiator grille
      body.box(0, 0.31, hl - 0.06, s.width*0.44, 0.15, 0.10, 0, [1,1,1], 2);
      for (const sx of [-1, 1]) {
        body.box(sx * hw * 0.60, 0.31, hl - 0.10, 0.30, 0.14, 0.12, sx * 0.22, [1,1,1], 2);
        // Subtle front bumper aero corner dive planes / canards (GT3!)
        if (isGT3) {
          body.box(sx * hw * 0.84, 0.30, hl - 0.26, 0.12, 0.024, 0.22, sx * -0.18, [1,1,1], 2);
        }
      }

      // GT3 Cup Signature Details (hood ducts, fender louvers, ducktail vent, center exhausts, FIA rain LED!)
      if (isGT3) {
        for (const sx of [-1, 1]) {
          // Twin recessed hood aero extraction ducts (flush with hood slope)
          body.box(sx * 0.26, 0.65, hl - 0.88, 0.24, 0.026, 0.38, 0, [1,1,1], 2);
          // Front fender top carbon louver vents (flush across outer fender arch crown!)
          for (let lv = 0; lv < 4; lv++) {
            body.box(sx * hw * 0.82, 0.725 - lv * 0.008, wzF + 0.14 - lv * 0.09, 0.20, 0.022, 0.045, sx * 0.10, [1,1,1], 2);
          }
        }
        // Subtle integrated ducktail lip & dark decklid cooling vent grille
        body.box(0, 0.90, -hl + 0.28, s.width * 0.72, 0.045, 0.26, 0, [1,1,1], 2);
        body.box(0, 0.92, -hl + 0.12, s.width * 0.80, 0.055, 0.12, 0, [1,1,1], 0);
        // Center-exit twin titanium exhaust tips (reference image 3!)
        body.box(-0.11, 0.26, -hl - 0.05, 0.095, 0.095, 0.16, 0, [1,1,1], 3);
        body.box( 0.11, 0.26, -hl - 0.05, 0.095, 0.095, 0.16, 0, [1,1,1], 3);
        // Center rear vertical FIA rain / brake LED strip
        body.box(0, 0.44, -hl - 0.03, 0.04, 0.18, 0.035, 0, [1,1,1], 12);
        // Rear bumper red racing tow hook ring
        body.box(0.54, 0.36, -hl - 0.05, 0.08, 0.08, 0.03, 0, [1,1,1], 9);
      } else {
        if (!s.ev) {
          for (const ex of [-0.52, -0.34, 0.34, 0.52]) {
            body.box(ex, 0.29, -hl - 0.05, 0.11, 0.11, 0.18, 0, [1,1,1], 3);
          }
        }
      }

      // Interior roll-cage cross-bracing & bucket seats (visible through rear/side glass!)
      addTubeBar(body, [-0.52, 0.64, -0.82], [ 0.52, 1.08, -0.26], 0.028, 10);
      addTubeBar(body, [ 0.52, 0.64, -0.82], [-0.52, 1.08, -0.26], 0.028, 10);
      addTubeBar(body, [-0.52, 0.64, -0.26], [-0.52, 1.12, -0.26], 0.030, 10);
      addTubeBar(body, [ 0.52, 0.64, -0.26], [ 0.52, 1.12, -0.26], 0.030, 10);
      addTubeBar(body, [-0.52, 1.12, -0.26], [ 0.52, 1.12, -0.26], 0.030, 10);
      body.box(-0.36, 0.68, -0.06, 0.38, 0.56, 0.14, 0, [1,1,1], 10);
      body.box( 0.36, 0.68, -0.06, 0.38, 0.56, 0.14, 0, [1,1,1], 10);
    } else {
      for (const sx of [-1, 1]) {
        for (const wz of [wzF, wzR]) {
          body.box(sx * hw * 0.94, 0.48, wz, 0.18, 0.34, 0.84, 0, [1,1,1], 0);
        }
      }
      body.box(0, 0.34, hl - 0.02, s.width*0.50, 0.18, 0.12, 0, [1,1,1], 2);
    }

    // Iconic HDR LED Headlight Signatures (mat=4) — flush recessed into sloped front fenders!
    if (s.head === 'evbar') {
      body.box(0, 0.48, hl - 0.06, s.width*0.72, 0.06, 0.09, 0, [1,1,1], 4);
    } else if (s.head === 'gt3') {
      for (const sx of [-1, 1]) {
        body.box(sx * hw * 0.62, 0.51, hl - 0.30, 0.28, 0.075, 0.34, sx * 0.15, [1,1,1], 2);
        body.box(sx * hw * 0.63, 0.515, hl - 0.20, 0.20, 0.055, 0.18, sx * 0.15, [1,1,1], 4);
        body.box(sx * hw * 0.58, 0.535, hl - 0.32, 0.09, 0.036, 0.07, 0, [1,1,1], 4);
      }
    } else {
      for (const sx of [-1, 1]) {
        body.box(sx * hw * 0.64, 0.52, hl - 0.16, 0.34, 0.075, 0.24, sx * 0.18, [1,1,1], 4);
      }
    }

    // Iconic HDR LED Taillight Signatures (mat=5)
    if (s.tail === 'quad') {
      for (const tx of [-0.66, -0.44, 0.44, 0.66]) {
        body.box(tx, 0.72, -hl - 0.02, 0.16, 0.16, 0.08, 0, [1,1,1], 5);
      }
    } else if (s.tail === 'bar' || s.tail === 'evbar') {
      body.box(0, 0.72, -hl - 0.02, s.width * 0.84, 0.065, 0.08, 0, [1,1,1], 5);
      if (isGT3 && hiDetail) {
        body.box(0, 0.72, -hl - 0.005, s.width * 0.88, 0.11, 0.06, 0, [1,1,1], 2); // Smoked housing
      }
    } else {
      for (const sx of [-1, 1]) {
        body.box(sx * hw * 0.60, 0.70, -hl - 0.02, 0.46, 0.09, 0.08, 0, [1,1,1], 5);
      }
    }
    return uploadCarBuf(body);
  }

  const wzF = s.length * 0.30, wzR = -s.length * 0.30;
  return {
    bodyHi: buildBody(true),
    bodyLo: buildBody(false),
    body: null, // assigned below for legacy compatibility
    hw, hl,
    wheelOffsets: [
      [-hw*0.92, 0.36, wzF, true],  // front right
      [ hw*0.92, 0.36, wzF, true],  // front left
      [-hw*0.92, 0.36, wzR, false], // rear right
      [ hw*0.92, 0.36, wzR, false]  // rear left
    ]
  };
}

// Build 4 swappable wheel styles (each includes spinning tire, rim, red center-lock hub, AND cross-drilled rotor disc!)
function buildWheelStyle(styleIdx) {
  const wheel = new MeshBuilder();
  const rad = 0.36, wid = 0.30, rRim = rad * 0.70, segs = 22;
  const rimMat = (styleIdx === 0 || styleIdx === 2) ? 11 : (styleIdx === 3 ? 7 : 3);
  const lipMat = styleIdx === 3 ? 3 : 3;

  for (let i = 0; i < segs; i++) {
    const a0 = (i/segs)*Math.PI*2, a1 = ((i+1)/segs)*Math.PI*2;
    const c0=Math.cos(a0), s0=Math.sin(a0), c1=Math.cos(a1), s1=Math.sin(a1);
    const nT0 = [0, s0, c0], nT1 = [0, s1, c1];
    // Smooth rubber slick tire tread
    pushSmoothQuad(wheel,
      [-wid*0.5, s0*rad, c0*rad], [wid*0.5, s0*rad, c0*rad],
      [wid*0.5, s1*rad, c1*rad], [-wid*0.5, s1*rad, c1*rad],
      nT0, nT0, nT1, nT1, 6
    );
    // Sidewalls + machined rim barrel lip
    for (const sx of [-1, 1]) {
      const rLip = rRim * 0.90;
      wheel.quad(
        [sx*wid*0.5, s0*rRim, c0*rRim], [sx*wid*0.5, s0*rad, c0*rad],
        [sx*wid*0.5, s1*rad, c1*rad], [sx*wid*0.5, s1*rRim, c1*rRim],
        [[0,0],[1,0],[1,1],[0,1]], [1,1,1], 6, [sx, 0, 0]
      );
      wheel.quad(
        [sx*(wid*0.48), s0*rLip, c0*rLip], [sx*(wid*0.51), s0*rRim, c0*rRim],
        [sx*(wid*0.51), s1*rRim, c1*rRim], [sx*(wid*0.48), s1*rLip, c1*rLip],
        [[0,0],[1,0],[1,1],[0,1]], [1,1,1], lipMat, [sx, 0, 0]
      );
    }
    // Deep recessed dark inner barrel
    wheel.quad(
      [-wid*0.36, s0*rRim*0.92, c0*rRim*0.92], [wid*0.36, s0*rRim*0.92, c0*rRim*0.92],
      [wid*0.36, s1*rRim*0.92, c1*rRim*0.92], [-wid*0.36, s1*rRim*0.92, c1*rRim*0.92],
      [[0,0],[1,0],[1,1],[0,1]], [1,1,1], 2
    );
  }

  // Spinning cross-drilled & slotted metallic brake rotor disc (mat=8) inside barrel!
  const rDisc = rRim * 0.78;
  for (const sx of [-1, 1]) {
    const xd = sx * (wid * 0.14);
    for (let i = 0; i < 18; i++) {
      const a0 = (i / 18) * Math.PI * 2, a1 = ((i + 1) / 18) * Math.PI * 2;
      wheel.tri([xd, 0, 0], [xd, Math.sin(a0)*rDisc, Math.cos(a0)*rDisc],
                [xd, Math.sin(a1)*rDisc, Math.cos(a1)*rDisc], [sx, 0, 0], [[0,0],[1,0],[1,1]], [1,1,1], 8);
    }
  }

  // Spokes & Center-Lock Nut per style
  for (const sx of [-1, 1]) {
    const xf = sx * (wid * (styleIdx === 3 ? 0.30 : 0.43));
    const xb = sx * (wid * 0.22);
    if (styleIdx === 0) {
      // GT3 Cup Forged Y-Spoke (10 split branches in satin gunmetal!)
      for (let sp = 0; sp < 5; sp++) {
        const baseAng = (sp / 5) * Math.PI * 2;
        for (const fork of [-0.21, 0.21]) {
          const aIn = baseAng + fork * 0.26;
          const aOut = baseAng + fork;
          const r0 = 0.055, r1 = rRim * 0.92, sw = 0.017;
          const ci = Math.cos(aIn), si = Math.sin(aIn), co = Math.cos(aOut), so = Math.sin(aOut);
          const p0 = [xf, ci*r0 - si*sw, si*r0 + ci*sw];
          const p1 = [xf, ci*r0 + si*sw, si*r0 - ci*sw];
          const p2 = [xf, co*r1 + so*sw*0.8, so*r1 - co*sw*0.8];
          const p3 = [xf, co*r1 - so*sw*0.8, so*r1 + co*sw*0.8];
          wheel.quad(p0, p1, p2, p3, [[0,0],[1,0],[1,1],[0,1]], [1,1,1], rimMat, [sx, 0, 0]);
          wheel.quad([xb,p0[1],p0[2]], p0, p3, [xb,p3[1],p3[2]], [[0,0],[1,0],[1,1],[0,1]], [1,1,1], rimMat);
          wheel.quad(p1, [xb,p1[1],p1[2]], [xb,p2[1],p2[2]], p2, [[0,0],[1,0],[1,1],[0,1]], [1,1,1], rimMat);
        }
      }
    } else if (styleIdx === 1) {
      // Classic Forged 5-Spoke
      for (let sp = 0; sp < 5; sp++) {
        const ang = (sp / 5) * Math.PI * 2;
        const ca = Math.cos(ang), sa = Math.sin(ang), ty = -sa, tz = ca;
        const r0 = 0.05, r1 = rRim * 0.92, sw = 0.032;
        const p0 = [xf, ca*r0 - ty*sw, sa*r0 - tz*sw];
        const p1 = [xf, ca*r0 + ty*sw, sa*r0 + tz*sw];
        const p2 = [xf, ca*r1 + ty*sw*0.65, sa*r1 + tz*sw*0.65];
        const p3 = [xf, ca*r1 - ty*sw*0.65, sa*r1 - tz*sw*0.65];
        wheel.quad(p0, p1, p2, p3, [[0,0],[1,0],[1,1],[0,1]], [1,1,1], rimMat, [sx, 0, 0]);
        wheel.quad([xb,p0[1],p0[2]], p0, p3, [xb,p3[1],p3[2]], [[0,0],[1,0],[1,1],[0,1]], [1,1,1], rimMat);
      }
    } else if (styleIdx === 2) {
      // Aero Turbofan Disc Wheel with radial cooling vanes
      for (let i = 0; i < 16; i++) {
        const a0 = (i / 16) * Math.PI * 2, a1 = ((i + 1) / 16) * Math.PI * 2;
        const r0 = 0.06, r1 = rRim * 0.90;
        wheel.quad(
          [xf, Math.sin(a0)*r0, Math.cos(a0)*r0], [xf, Math.sin(a0)*r1, Math.cos(a0)*r1],
          [xf, Math.sin(a1)*r1, Math.cos(a1)*r1], [xf, Math.sin(a1)*r0, Math.cos(a1)*r0],
          [[0,0],[1,0],[1,1],[0,1]], [1,1,1], (i % 2 === 0) ? 11 : 2, [sx, 0, 0]
        );
      }
    } else {
      // Deep-Dish 6-Spoke Gold/Bronze Drift Wheel
      for (let sp = 0; sp < 6; sp++) {
        const ang = (sp / 6) * Math.PI * 2;
        const ca = Math.cos(ang), sa = Math.sin(ang), ty = -sa, tz = ca;
        const r0 = 0.05, r1 = rRim * 0.88, sw = 0.028;
        const p0 = [xf, ca*r0 - ty*sw, sa*r0 - tz*sw];
        const p1 = [xf, ca*r0 + ty*sw, sa*r0 + tz*sw];
        const p2 = [xf, ca*r1 + ty*sw*0.72, sa*r1 + tz*sw*0.72];
        const p3 = [xf, ca*r1 - ty*sw*0.72, sa*r1 - tz*sw*0.72];
        wheel.quad(p0, p1, p2, p3, [[0,0],[1,0],[1,1],[0,1]], [1,1,1], rimMat, [sx, 0, 0]);
      }
    }
    // Anodized Red Center-Lock Hub Nut (reference image 2!)
    const xHub = sx * (wid * (styleIdx === 3 ? 0.34 : 0.46));
    for (let i = 0; i < 6; i++) {
      const a0 = (i / 6) * Math.PI * 2, a1 = ((i + 1) / 6) * Math.PI * 2;
      wheel.tri([xHub, 0, 0], [xHub, Math.sin(a0)*0.054, Math.cos(a0)*0.054],
                [xHub, Math.sin(a1)*0.054, Math.cos(a1)*0.054], [sx, 0, 0], [[0,0],[1,0],[1,1]], [1,1,1], 9);
    }
  }
  return uploadCarBuf(wheel);
}

// Separate stationary Brembo caliper (turns with front steering ONLY — does NOT spin with wheel!)
function buildCaliperMesh() {
  const mb = new MeshBuilder();
  for (const sx of [-1, 1]) {
    // Multi-piston curved gold/bronze Brembo caliper body straddling the rear arc of the drilled rotor
    mb.box(sx * 0.072, 0.04, -0.155, 0.095, 0.17, 0.085, 0.16, [1,1,1], 7);
    mb.box(sx * 0.072, 0.11, -0.125, 0.088, 0.07, 0.075, -0.18, [1,1,1], 7);
    mb.box(sx * 0.072, -0.04, -0.155, 0.088, 0.06, 0.075, 0.25, [1,1,1], 7);
  }
  return uploadCarBuf(mb);
}

// Build 4 swappable rear spoilers (drawn attached to chassis bodyMat & shadow pass!)
function buildSpoilerStyle(styleIdx) {
  const mb = new MeshBuilder();
  if (styleIdx === 0) {
    // SWAN-NECK GT3 Cup Wing (top-mounted swept carbon struts + airfoil blade + swept endplates!)
    for (const sx of [-1, 1]) {
      addTubeBar(mb, [sx * 0.42, 0.90, -0.02], [sx * 0.42, 1.32, -0.22], 0.028, 2);
      addTubeBar(mb, [sx * 0.42, 1.32, -0.22], [sx * 0.42, 1.29, -0.08], 0.026, 2);
      // Swept vertical GT3 endplates
      mb.box(sx * 1.01, 1.24, -0.10, 0.032, 0.28, 0.48, 0, [1,1,1], 2);
      mb.box(sx * 1.022, 1.24, -0.14, 0.015, 0.10, 0.34, 0, [1,1,1], 0); // paint accent stripe
    }
    mb.box(0, 1.26, -0.10, 2.02, 0.055, 0.40, 0, [1,1,1], 2); // Main carbon airfoil
    mb.box(0, 1.30, -0.24, 2.00, 0.032, 0.12, 0, [1,1,1], 2); // Gurney flap / rear lip
  } else if (styleIdx === 1) {
    // STREET GT lower dual-upright carbon wing
    for (const sx of [-1, 1]) {
      mb.box(sx * 0.56, 1.02, -0.04, 0.055, 0.26, 0.20, 0, [1,1,1], 2);
      mb.box(sx * 0.95, 1.15, -0.08, 0.035, 0.22, 0.38, 0, [1,1,1], 0);
    }
    mb.box(0, 1.15, -0.08, 1.90, 0.06, 0.34, 0, [1,1,1], 2);
  } else if (styleIdx === 2) {
    // Clean Ducktail / Carbon Lip Spoiler
    mb.box(0, 0.95, 0.02, 1.72, 0.09, 0.22, 0, [1,1,1], 2);
  }
  // styleIdx === 3: NONE (empty buffer!)
  return uploadCarBuf(mb);
}

// Cockpit interior mesh (Japan RHD dash, carbon cluster, A-pillars, rearview mirror & sloped hood!)
function buildCockpitMesh() {
  const mb = new MeshBuilder();
  // Low-slung Alcantara racing dashboard spanning across cabin
  mb.box(0, 0.72, 0.68, 1.68, 0.24, 0.48, 0, [1,1,1], 10);
  // Subtle curved dash cowl lip right behind steering wheel
  mb.box(-0.34, 0.86, 0.62, 0.34, 0.04, 0.22, 0, [1,1,1], 2);
  // Center carbon console + sequential shift stalk
  mb.box(0, 0.64, 0.30, 0.22, 0.24, 0.68, 0, [1,1,1], 2);
  mb.box(0, 0.85, 0.48, 0.022, 0.22, 0.022, 0, [1,1,1], 3);
  // Compact motorsport digital telemetry display (dark bezel + subtle red/orange shift LED)
  mb.box(-0.34, 0.82, 0.52, 0.22, 0.075, 0.025, 0, [1,1,1], 2);
  mb.box(-0.34, 0.848, 0.506, 0.14, 0.012, 0.012, 0, [1,1,1], 5);
  // Twin swept A-pillars framing the windshield view cleanly edge-to-edge
  addTubeBar(mb, [-0.76, 0.82, 0.78], [-0.62, 1.28, 0.24], 0.036, 10);
  addTubeBar(mb, [ 0.76, 0.82, 0.78], [ 0.62, 1.28, 0.24], 0.036, 10);
  // Top windshield header bar + rearview mirror
  addTubeBar(mb, [-0.64, 1.28, 0.24], [ 0.64, 1.28, 0.24], 0.030, 10);
  mb.box(0, 1.20, 0.32, 0.18, 0.055, 0.035, 0, [1,1,1], 2);
  // Visible painted hood & front fender crests sloping ahead
  mb.quad([-0.78, 0.84, 0.82], [0.78, 0.84, 0.82], [0.66, 0.68, 2.08], [-0.66, 0.68, 2.08],
    [[0,0],[1,0],[1,1],[0,1]], [1,1,1], 0, [0, 0.98, 0.18]);
  for (const sx of [-1, 1]) {
    mb.box(sx * 0.76, 0.78, 1.48, 0.26, 0.12, 1.22, 0, [1,1,1], 0);
    mb.box(sx * 0.92, 0.86, 0.68, 0.22, 0.09, 0.12, 0, [1,1,1], 2);
  }
  // Hood twin carbon extraction vents visible from driver seat
  mb.box(-0.26, 0.79, 1.38, 0.24, 0.024, 0.36, 0, [1,1,1], 2);
  mb.box( 0.26, 0.79, 1.38, 0.24, 0.024, 0.36, 0, [1,1,1], 2);
  return uploadCarBuf(mb);
}

// Flat-bottom GT3 Alcantara Steering Wheel (centered at origin, rotates around Z axis!)
function buildSteerWheelMesh() {
  const mb = new MeshBuilder();
  const r = 0.155, segs = 16;
  for (let i = 0; i < segs; i++) {
    const a0 = (i / segs) * Math.PI * 2;
    const a1 = ((i + 1) / segs) * Math.PI * 2;
    // Slight flat bottom for motorsport look
    const y0 = Math.max(-r * 0.82, Math.sin(a0) * r);
    const y1 = Math.max(-r * 0.82, Math.sin(a1) * r);
    const isTopStripe = Math.abs(Math.cos((a0 + a1) * 0.5)) < 0.22 && (y0 + y1) > 0;
    addTubeBar(mb, [Math.cos(a0)*r, y0, 0], [Math.cos(a1)*r, y1, 0], 0.017, isTopStripe ? 9 : 10);
  }
  // 3 metallic/carbon spokes + center hub + red shift LED bar
  addTubeBar(mb, [-r*0.92, 0, 0], [r*0.92, 0, 0], 0.015, 2);
  addTubeBar(mb, [0, 0, 0], [0, -r*0.80, 0], 0.016, 2);
  mb.box(0, 0, 0.01, 0.095, 0.075, 0.03, 0, [1,1,1], 2);
  mb.box(0, 0.055, 0.02, 0.09, 0.016, 0.01, 0, [1,1,1], 5);
  return uploadCarBuf(mb);
}

const WHEEL_MESHES = [0, 1, 2, 3].map(buildWheelStyle);
const CALIPER_MESH = buildCaliperMesh();
const SPOILER_MESHES = [0, 1, 2, 3].map(buildSpoilerStyle);
const COCKPIT_MESH = buildCockpitMesh();
const STEER_WHEEL_MESH = buildSteerWheelMesh();

const SKY_MESH = buildSkyMesh();
const WORLD_MESHES = buildWorldMeshes();

/* ---- Free Roam: ground height and solid scenery ---- */
function terrainAt(x, z) {
  const t = TERRAIN, n = t.gCount;
  const u = clamp((x - t.gMin) / t.gStep, 0, n - 0.001), v = clamp((z - t.gMin) / t.gStep, 0, n - 0.001);
  const ix = Math.floor(u), iz = Math.floor(v), fx = u - ix, fz = v - iz;
  const h00 = t.h[iz][ix], h10 = t.h[iz][ix+1], h01 = t.h[iz+1][ix], h11 = t.h[iz+1][ix+1];
  return fz >= fx ? h00 + (h11 - h01) * fx + (h01 - h00) * fz : h00 + (h10 - h00) * fx + (h11 - h10) * fz;
}
function groundAt(x, z, hint, refY = null) {
  const surf = getOpenWorldSurfaceAt(x, z, hint, refY);
  const d = Math.abs(surf.lateral);
  if (surf.inIntersection || d <= surf.hw + 0.15) return surf.y;
  if (d <= surf.hw + 8 && !surf.isBridge && !surf.isFlyover) return lerp(surf.y - 0.06, surf.node.pos[1] - 1.35, (d - surf.hw) / 8);
  return terrainAt(x, z);
}
const SOLIDS = new Map();
{
  const add = (o) => { const k = Math.floor(o.x / 24) + ',' + Math.floor(o.z / 24); if (!SOLIDS.has(k)) SOLIDS.set(k, []); SOLIDS.get(k).push(o); };
  const radius = { sakura: 0.5, pine: 0.55, toro: 0.6, rock: 1.0, house: 3.6, pole: 0.25 };
  for (const key in radius) for (const it of WORLD_MESHES.props[key]) add({ x: it.x, z: it.z, r: radius[key] * (key === 'rock' || key === 'house' ? it.s : 1) });
  for (const t of towerSolids) add(t);
}
function collideScenery(r) {
  const cx = Math.floor(r.pos[0] / 24), cz = Math.floor(r.pos[2] / 24);
  for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) {
    const list = SOLIDS.get((cx + i) + ',' + (cz + j));
    if (!list) continue;
    for (const o of list) {
      const dx = r.pos[0] - o.x, dz = r.pos[2] - o.z, d = Math.hypot(dx, dz), min = o.r + 1.1;
      if (d >= min || d < 0.001) continue;
      const nx = dx / d, nz = dz / d;
      r.pos[0] = o.x + nx * min; r.pos[2] = o.z + nz * min;
      const vn = r.vx * nx + r.vz * nz;
      if (vn < 0) {
        r.vx -= nx * vn * 1.25; r.vz -= nz * vn * 1.25; r.vx *= 0.8; r.vz *= 0.8; r.yawRate *= 0.5;
        if (vn < -6) { state.camShake = Math.min(1, state.camShake + 0.35); audio.playPop(); }
      }
    }
  }
}
const CAR_MESHES = CARS.map(c => {
  const m = buildCarMeshes(c);
  m.body = m.bodyHi;
  return m;
});

/* ---- Strada car models (MIT) replace the code-built cars once decoded ---- */
const STRADA_SLOT = { gt3: 0, gtr: 2, solaris: 1, rx9: 2, voltx: 1 };
async function readStrada(name) {
  const bytes = new Uint8Array(await (await fetch(window.GAME_ASSETS.cars[name])).arrayBuffer());
  const buf = await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
  const [offset, radius, frontRadius, rear, front] = new Float32Array(buf, 4, 6);
  let p = 28;
  function group() {
    const [n, i] = new Uint32Array(buf, p, 2); p += 8;
    const v = new Int16Array(buf, p, n * 8); p += n * 16;
    const idx = new Uint32Array(buf, p, i); p += i * 4;
    return { v, idx };
  }
  return { offset, radius, frontRadius, rear, front, body: group(), wheel: group() };
}
// Strada faces -Z; this game faces +Z, so turn 180 degrees. side=-1 mirrors a wheel.
function stradaMesh(g, isBody, side, scale) {
  const { v, idx } = g;
  const out = new Float32Array(idx.length * 7);
  let j = 0;
  for (let n = 0; n < idx.length; n++) {
    const k = idx[n] * 8, x = v[k] / 12000, y = v[k+1] / 12000, z = v[k+2] / 12000;
    const m = v[k+6], occ = 0.4 + 0.6 * (v[k+7] / 255);
    const len = Math.hypot(v[k+3], v[k+4], v[k+5]) || 1;
    let mat = [0,1,2,2,3,3,6,9,5,5,3,3,2,7,2,11,9,8,10,2,10][m];
    if (mat === undefined) mat = 2;
    if (isBody) {
      if ((m === 10 || m === 11) && z < -1.38) mat = 4;
      if (m === 16 && z > 1.0) mat = 5;
    }
    const sx = isBody ? -1 : side, sz = isBody ? -1 : side;
    out[j++] = x * sx * scale; out[j++] = y * scale; out[j++] = z * sz * scale;
    out[j++] = v[k+3] / len * sx * occ; out[j++] = v[k+4] / len * occ; out[j++] = v[k+5] / len * sz * occ;
    out[j++] = mat;
  }
  return uploadCarArrays(out);
}
async function loadStradaCars() {
  if (typeof DecompressionStream !== 'function') return;
  const built = [];
  for (let i = 0; i < 3; i++) {
    const hi = await readStrada(String(i)), lo = await readStrada(i + '-lite');
    const places = [[-1, hi.front, hi.frontRadius], [1, hi.front, hi.frontRadius], [-1, hi.rear, hi.radius], [1, hi.rear, hi.radius]];
    const wheelsFor = d => places.map(([side, , r]) => stradaMesh(d.wheel, false, side, r / d.radius));
    built.push({
      strada: true, bodyHi: stradaMesh(hi.body, true, 1, 1), bodyLo: stradaMesh(lo.body, true, 1, 1),
      wheels: wheelsFor(hi), wheelsLo: wheelsFor(lo),
      wheelOffsets: places.map(([side, z, r], w) => [side * hi.offset, r, -z, w < 2])
    });
  }
  CARS.forEach((c, i) => { CAR_MESHES[i] = built[STRADA_SLOT[c.id]]; });
  // Wheel and wing options only fit the old code-built bodies.
  for (const id of ['wheel-group', 'spoiler-group', 'livery-group']) document.getElementById(id).style.display = 'none';
}
loadStradaCars().catch(e => console.error('Strada cars failed to load', e));

/* ---- Zero-Dependency GLB 2.0 Binary Loader Pipeline ----
   Expected optional model files if hosting externally:
     ./models/gt3.glb, ./models/gtr.glb, ./models/solaris.glb, ./models/rx9.glb, ./models/voltx.glb
   Expected optional node names for animation separation:
     Wheel_FL, Wheel_FR, Wheel_RL, Wheel_RR (auto-detected case-insensitively)
     Body meshes stay unified; material names auto-map to PBR IDs (paint, glass, tire, rim, rotor, caliper, headlight, taillight, carbon, interior).
*/
function mapGltfMatToId(name) {
  const n = (name || '').toLowerCase();
  if (/head|drl|front.?light/.test(n)) return 4;
  if (/tail|brake.?light|stop.?light|rear.?light/.test(n)) return 5;
  if (/glass|windshield|window|clear/.test(n)) return 1;
  if (/tire|tyre|rubber/.test(n)) return 6;
  if (/caliper|brembo/.test(n)) return 7;
  if (/rotor|disc|brake.?disc/.test(n)) return 8;
  if (/center.?lock|hub.?nut/.test(n)) return 9;
  if (/carbon|splitter|diffuser|wing|spoiler|skirt/.test(n)) return 2;
  if (/interior|cockpit|seat|dash|cage|alcantara/.test(n)) return 10;
  if (/rim|wheel/.test(n)) return 11;
  if (/paint|body|chassis|carpaint|exterior/.test(n)) return 0;
  if (/chrome|exhaust|alloy|silver|\bmetal\b/.test(n)) return 3;
  return 0; // metallic clearcoat car paint
}

function mat4FromQuatTRS(t, q, s) {
  const x = q[0], y = q[1], z = q[2], w = q[3];
  const x2=x+x, y2=y+y, z2=z+z;
  const xx=x*x2, xy=x*y2, xz=x*z2, yy=y*y2, yz=y*z2, zz=z*z2;
  const wx=w*x2, wy=w*y2, wz=w*z2;
  const m = new Float32Array(16);
  m[0]=(1-(yy+zz))*s[0]; m[1]=(xy+wz)*s[0]; m[2]=(xz-wy)*s[0]; m[3]=0;
  m[4]=(xy-wz)*s[1]; m[5]=(1-(xx+zz))*s[1]; m[6]=(yz+wx)*s[1]; m[7]=0;
  m[8]=(xz+wy)*s[2]; m[9]=(yz-wx)*s[2]; m[10]=(1-(xx+yy))*s[2]; m[11]=0;
  m[12]=t[0]; m[13]=t[1]; m[14]=t[2]; m[15]=1;
  return m;
}

function parseGLB(arrayBuffer) {
  const dv = new DataView(arrayBuffer);
  if (arrayBuffer.byteLength < 20) throw new Error('File too small to be a valid .GLB');
  const magic = dv.getUint32(0, true);
  if (magic !== 0x46546C67) throw new Error('Invalid GLB header (expected binary glTF 2.0)');
  const version = dv.getUint32(4, true);
  if (version !== 2) throw new Error(`Unsupported glTF version ${version} (need 2.0)`);

  let off = 12, json = null, bin = null;
  while (off + 8 <= arrayBuffer.byteLength) {
    const chunkLen = dv.getUint32(off, true);
    const chunkType = dv.getUint32(off + 4, true);
    const chunkStart = off + 8;
    if (chunkStart + chunkLen > arrayBuffer.byteLength) break;
    if (chunkType === 0x4E4F534A) { // JSON
      json = JSON.parse(new TextDecoder().decode(new Uint8Array(arrayBuffer, chunkStart, chunkLen)));
    } else if (chunkType === 0x004E4942) { // BIN
      bin = new Uint8Array(arrayBuffer, chunkStart, chunkLen);
    }
    off = chunkStart + chunkLen;
  }
  if (!json || !bin) throw new Error('Missing JSON or BIN chunk inside .GLB');

  function readAccessor(accIdx) {
    const acc = json.accessors[accIdx];
    const bv = json.bufferViews[acc.bufferView];
    const stride = bv.byteStride || 0;
    const base = (bv.byteOffset || 0) + (acc.byteOffset || 0);
    const compSize = acc.componentType === 5126 ? 4 : (acc.componentType === 5125 ? 4 : (acc.componentType === 5123 ? 2 : 1));
    const numComp = acc.type === 'VEC3' ? 3 : (acc.type === 'VEC2' ? 2 : (acc.type === 'VEC4' ? 4 : 1));
    const step = stride || (compSize * numComp);
    const out = new Float32Array(acc.count * numComp);
    for (let i = 0; i < acc.count; i++) {
      const p = base + i * step;
      for (let c = 0; c < numComp; c++) {
        const o = p + c * compSize;
        if (acc.componentType === 5126) out[i*numComp+c] = dv.getFloat32(bin.byteOffset + o, true);
        else if (acc.componentType === 5125) out[i*numComp+c] = dv.getUint32(bin.byteOffset + o, true);
        else if (acc.componentType === 5123) out[i*numComp+c] = dv.getUint16(bin.byteOffset + o, true);
        else out[i*numComp+c] = dv.getUint8(bin.byteOffset + o);
      }
    }
    return out;
  }

  const bodyVerts = [];
  const wheelVerts = [[], [], [], []]; // FL, FR, RL, RR
  let foundWheels = [false, false, false, false];
  const minB = [Infinity, Infinity, Infinity], maxB = [-Infinity, -Infinity, -Infinity];

  function visitNode(nodeIdx, parentMat, wheelSlot) {
    const node = json.nodes[nodeIdx];
    const localMat = node.matrix
      ? new Float32Array(node.matrix)
      : mat4FromQuatTRS(node.translation || [0,0,0], node.rotation || [0,0,0,1], node.scale || [1,1,1]);
    const worldMat = mat4Multiply(parentMat, localMat);
    const nm = (node.name || '').toLowerCase();
    let wSlot = wheelSlot;
    if (wSlot === -1 && /wheel|tyre|tire|rim/.test(nm)) {
      if (/_?fl|front.?l/.test(nm)) wSlot = 1;
      else if (/_?fr|front.?r/.test(nm)) wSlot = 0;
      else if (/_?rl|rear.?l/.test(nm)) wSlot = 3;
      else if (/_?rr|rear.?r/.test(nm)) wSlot = 2;
    }
    if (node.mesh !== undefined && json.meshes && json.meshes[node.mesh]) {
      const mesh = json.meshes[node.mesh];
      for (const prim of mesh.primitives) {
        if ((prim.mode !== undefined && prim.mode !== 4) || prim.attributes.POSITION === undefined) continue;
        const posArr = readAccessor(prim.attributes.POSITION);
        const nrmArr = prim.attributes.NORMAL !== undefined ? readAccessor(prim.attributes.NORMAL) : null;
        const idxArr = prim.indices !== undefined ? readAccessor(prim.indices) : null;
        const matName = (prim.material !== undefined && json.materials && json.materials[prim.material])
          ? json.materials[prim.material].name : (mesh.name || node.name || '');
        const matId = mapGltfMatToId(matName);
        const count = idxArr ? idxArr.length : (posArr.length / 3);
        const target = (wSlot >= 0) ? wheelVerts[wSlot] : bodyVerts;
        if (wSlot >= 0) foundWheels[wSlot] = true;

        for (let k = 0; k + 2 < count; k += 3) {
          const i0 = idxArr ? idxArr[k] : k;
          const i1 = idxArr ? idxArr[k+1] : k+1;
          const i2 = idxArr ? idxArr[k+2] : k+2;
          const p0 = mat4MulPoint(worldMat, [posArr[i0*3], posArr[i0*3+1], posArr[i0*3+2]]);
          const p1 = mat4MulPoint(worldMat, [posArr[i1*3], posArr[i1*3+1], posArr[i1*3+2]]);
          const p2 = mat4MulPoint(worldMat, [posArr[i2*3], posArr[i2*3+1], posArr[i2*3+2]]);
          for (const pp of [p0, p1, p2]) {
            for (let a = 0; a < 3; a++) {
              if (pp[a] < minB[a]) minB[a] = pp[a];
              if (pp[a] > maxB[a]) maxB[a] = pp[a];
            }
          }
          const fn = normalize3(cross3(sub3(p1, p0), sub3(p2, p0)));
          const pts = [p0, p1, p2], idxs = [i0, i1, i2];
          for (let v = 0; v < 3; v++) {
            const p = pts[v];
            let n = fn;
            if (nrmArr) {
              const ii = idxs[v];
              const rn = mat4MulDir(worldMat, [nrmArr[ii*3], nrmArr[ii*3+1], nrmArr[ii*3+2]]);
              n = normalize3(rn);
            }
            target.push(p[0], p[1], p[2], n[0], n[1], n[2], matId);
          }
        }
      }
    }
    if (node.children) {
      for (const ch of node.children) visitNode(ch, worldMat, wSlot);
    }
  }

  const scene = json.scenes ? json.scenes[json.scene || 0] : { nodes: [0] };
  for (const rIdx of (scene.nodes || [])) visitNode(rIdx, IDENTITY_MAT, -1);
  if (bodyVerts.length === 0) throw new Error('No triangle mesh geometry found in .GLB');

  // Normalize scale so vehicle length ≈ 4.62m, centered on X/Z, resting on Y=0
  const spanX = Math.max(0.01, maxB[0] - minB[0]);
  const spanY = Math.max(0.01, maxB[1] - minB[1]);
  const spanZ = Math.max(0.01, maxB[2] - minB[2]);
  const longest = Math.max(spanX, spanZ);
  const scale = 4.62 / longest;
  const cx = (minB[0] + maxB[0]) * 0.5;
  const cz = (minB[2] + maxB[2]) * 0.5;
  const minY = minB[1];
  const swapXZ = spanX > spanZ; // rotate 90° if model faces ±X instead of ±Z

  function normVerts(arr) {
    const out = new Float32Array(arr.length);
    for (let i = 0; i < arr.length; i += 7) {
      let lx = (arr[i] - cx) * scale;
      let ly = (arr[i+1] - minY) * scale;
      let lz = (arr[i+2] - cz) * scale;
      let nx = arr[i+3], ny = arr[i+4], nz = arr[i+5];
      if (swapXZ) { const tx = lx; lx = -lz; lz = tx; const tnx = nx; nx = -nz; nz = tnx; }
      out[i] = lx; out[i+1] = ly; out[i+2] = lz;
      out[i+3] = nx; out[i+4] = ny; out[i+5] = nz;
      out[i+6] = arr[i+6];
    }
    return out;
  }

  const bodyNorm = normVerts(bodyVerts);
  const wheelMeshes = [];
  const wheelOffsets = [];
  for (let wi = 0; wi < 4; wi++) {
    if (foundWheels[wi] && wheelVerts[wi].length > 0) {
      const wn = normVerts(wheelVerts[wi]);
      let wx = 0, wy = 0, wz = 0, cnt = wn.length / 7;
      for (let i = 0; i < wn.length; i += 7) { wx += wn[i]; wy += wn[i+1]; wz += wn[i+2]; }
      wx /= cnt; wy /= cnt; wz /= cnt;
      for (let i = 0; i < wn.length; i += 7) { wn[i] -= wx; wn[i+1] -= wy; wn[i+2] -= wz; }
      wheelMeshes.push(wn);
      wheelOffsets.push([wx, wy, wz, wi < 2]);
    } else {
      wheelMeshes.push(null);
      wheelOffsets.push([wi % 2 === 0 ? -0.94 : 0.94, 0.36, wi < 2 ? 1.38 : -1.38, wi < 2]);
    }
  }
  return {
    bodyNorm,
    wheelMeshes,
    wheelOffsets,
    triCount: (bodyVerts.length + wheelVerts.reduce((s, w) => s + w.length, 0)) / 21,
    detectedWheels: foundWheels.filter(Boolean).length,
    dims: [spanX * scale, spanY * scale, spanZ * scale]
  };
}

function loadVehicleGLBFromFile(file) {
  const statusEl = document.getElementById('glb-status');
  if (!file) return;
  statusEl.textContent = 'Parsing GLB...';
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = parseGLB(reader.result);
      const bodyGpu = uploadCarArrays(parsed.bodyNorm);
      const wGpus = parsed.wheelMeshes.map(w => w ? uploadCarArrays(w) : null);
      state.customGLB = {
        name: file.name,
        bodyHi: bodyGpu,
        bodyLo: bodyGpu,
        body: bodyGpu,
        wheels: wGpus,
        wheelOffsets: parsed.wheelOffsets,
        triCount: Math.round(parsed.triCount),
        detectedWheels: parsed.detectedWheels
      };
      statusEl.textContent = `✓ ${file.name} (${Math.round(parsed.triCount).toLocaleString()} tris, ${parsed.detectedWheels} wheels)`;
      showBanner(`LOADED: ${file.name.toUpperCase()}`);
    } catch (err) {
      statusEl.textContent = `✕ ${err.message}`;
      showBanner('GLB LOAD FAILED');
    }
  };
  reader.onerror = () => { statusEl.textContent = '✕ Could not read file'; };
  reader.readAsArrayBuffer(file);
}

/* Build High & Low LOD templates for GPU-instanced Japanese props */
function buildPropTemplates() {
  // Leafy trees: a small dark core wrapped in many individual leaf cards
  const leafRng = mulberry32(7741);
  function leaves(mb, cx, cy, cz, rx, ry, count, size, col) {
    for (let i = 0; i < count; i++) {
      const u = leafRng() * 2 - 1, ang = leafRng() * Math.PI * 2, q = Math.sqrt(1 - u*u);
      const k = 0.72 + leafRng() * 0.38;
      const d = [q * Math.cos(ang), u, q * Math.sin(ang)];
      const c = [cx + d[0]*rx*k, cy + d[1]*ry*k, cz + d[2]*rx*k];
      const t = normalize3([leafRng()-0.5, leafRng()-0.5, leafRng()-0.5]);
      const b2 = normalize3(cross3(t, d));
      const shade = 0.72 + 0.28 * (u * 0.5 + 0.5) + (leafRng() - 0.5) * 0.16;
      const lc = [Math.min(1, col[0]*shade), Math.min(1, col[1]*shade), Math.min(1, col[2]*shade)];
      const n = normalize3([d[0], d[1] + 0.35, d[2]]);
      mb.tri(add3(c, scale3(t, size)), add3(c, scale3(b2, size*0.62)), sub3(c, scale3(b2, size*0.62)),
        n, [[0,0],[1,0],[1,1]], lc, 0.08);
    }
  }
  const BARK = [0.24, 0.17, 0.14];
  const puffs = [[0, 6.6, 0, 2.7, 1.8], [1.7, 5.7, 0.9, 1.8, 1.35], [-1.6, 5.8, -1.0, 1.75, 1.3], [0.2, 5.5, -1.7, 1.5, 1.1], [-0.6, 7.6, 0.9, 1.5, 1.1]];
  const sakHi = new MeshBuilder();
  sakHi.cylinder(0, 0, 0, 0.42, 0.20, 5.4, 8, BARK, 0.045);
  for (const [x, y, z, r, h] of puffs) {
    addTrunkLimb(sakHi, x*0.75, y-0.4, z*0.75);
    sakHi.icosphere(x, y, z, r*0.45, h*0.45, r*0.45, [0.80, 0.50, 0.62], 0.08);
    leaves(sakHi, x, y, z, r, h, Math.round(r*85), 0.34, [1.0, 0.74, 0.85]);
  }
  function addTrunkLimb(mb, x, y, z) {
    addTubeBar(mb, [0, 3.6, 0], [x, y, z], 0.09, 0.045);
  }
  const sakLo = new MeshBuilder();
  sakLo.cylinder(0, 0, 0, 0.44, 0.24, 5.4, 4, BARK, 0.045);
  sakLo.icosphere(0, 6.4, 0, 2.2, 1.5, 2.2, [0.90, 0.62, 0.74], 0.08);
  leaves(sakLo, 0, 6.4, 0, 3.3, 2.2, 90, 0.85, [1.0, 0.74, 0.85]);

  const pineHi = new MeshBuilder();
  pineHi.cylinder(0, 0, 0, 0.46, 0.10, 11.0, 7, BARK, 0.045);
  for (let t = 0; t < 11; t++) {
    const y = 2.6 + t * 0.85, r = 3.1 * (1 - t / 12.5);
    for (let k = 0; k < 8; k++) {
      const ang = k / 8 * Math.PI * 2 + t * 0.55 + leafRng() * 0.3, reach = r * (0.8 + leafRng() * 0.4);
      leaves(pineHi, Math.cos(ang)*reach*0.62, y - reach*0.10, Math.sin(ang)*reach*0.62, reach*0.46, 0.34, 9, 0.36, [0.13, 0.31, 0.17]);
    }
  }
  leaves(pineHi, 0, 11.7, 0, 0.4, 0.8, 24, 0.3, [0.15, 0.34, 0.19]);
  const pineLo = new MeshBuilder();
  pineLo.cylinder(0, 0, 0, 0.46, 0.2, 5.2, 4, BARK, 0.045);
  pineLo.cylinder(0, 2.8, 0, 2.2, 0.1, 8.2, 7, [0.10, 0.25, 0.14], 0.08);
  leaves(pineLo, 0, 5.2, 0, 2.5, 3.2, 80, 0.8, [0.13, 0.31, 0.17]);

  const grass = new MeshBuilder();
  for (let i = 0; i < 30; i++) {
    const x = (leafRng()-0.5)*1.6, z = (leafRng()-0.5)*1.6, ang = leafRng()*Math.PI*2;
    const h = 0.28 + leafRng()*0.42, w = 0.028, lean = (leafRng()-0.5)*0.35;
    grass.tri([x - Math.cos(ang)*w, 0, z - Math.sin(ang)*w], [x + Math.cos(ang)*w, 0, z + Math.sin(ang)*w],
      [x + lean, h, z + lean], [0, 1, 0], [[0,0],[1,0],[1,1]], [0.040 + leafRng()*0.045, 0.110 + leafRng()*0.070, 0.028], 0.08);
  }

  // Stone Lantern (Toro) on Sakura Avenue
  const toro = new MeshBuilder();
  toro.box(0, 0.75, 0, 0.46, 1.5, 0.46, 0, [0.56, 0.55, 0.53], 0.0);
  toro.box(0, 1.65, 0, 0.54, 0.48, 0.54, 0, [1.0, 0.76, 0.34], 0.5);
  toro.box(0, 2.08, 0, 1.15, 0.28, 1.15, 0, [0.48, 0.47, 0.46], 0.0);

  // Flowering Roadside Shrub
  const shrub = new MeshBuilder();
  shrub.icosphere(0, 0.75, 0, 1.4, 0.95, 1.4, [0.95, 0.95, 0.95], 0.08);

  // Touge Curve Chevron Sign (Yellow / Dark Steel)
  const chev = new MeshBuilder();
  chev.box(0, 0.85, 0, 0.12, 1.7, 0.12, 0, [0.35, 0.37, 0.42], 0.0);
  chev.box(0, 1.55, 0, 0.92, 0.72, 0.12, 0, [0.10, 0.11, 0.14], 0.0);
  chev.box(0, 1.55, 0.07, 0.78, 0.56, 0.05, 0, [1.0, 0.82, 0.12], 0.5);

  // Faceted boulder: jittered sphere with flat per-face normals
  function boulder(mb, lat, lon) {
    const rr = mulberry32(4242);
    const grid = [];
    for (let i = 0; i <= lat; i++) {
      grid[i] = [];
      const t = i / lat * Math.PI;
      for (let j = 0; j < lon; j++) {
        const f = j / lon * Math.PI * 2, k = 0.72 + rr() * 0.55;
        const pole = (i === 0 || i === lat);
        const kk = pole ? 1 : k;
        grid[i][j] = [Math.sin(t) * Math.cos(f) * 1.25 * kk, Math.cos(t) * 0.85 * kk + 0.45, Math.sin(t) * Math.sin(f) * kk];
      }
    }
    for (let i = 0; i < lat; i++) for (let j = 0; j < lon; j++) {
      const a = grid[i][j], b = grid[i+1][j], c = grid[i+1][(j+1)%lon], d = grid[i][(j+1)%lon];
      const sh = 0.85 + rr() * 0.3, col = [0.34 * sh, 0.33 * sh, 0.31 * sh];
      if (i < lat - 1) mb.tri(a, c, b, null, [[0,0],[1,1],[0,1]], col, 0.038);
      if (i > 0) mb.tri(a, d, c, null, [[0,0],[1,0],[1,1]], col, 0.038);
    }
  }
  const rockHi = new MeshBuilder(); boulder(rockHi, 6, 9);
  const rockLo = new MeshBuilder(); boulder(rockLo, 3, 5);

  // Two-storey Japanese house: plaster walls, timber frame, tiled gable roof. Front faces local -X.
  function house(mb, detail) {
    const WALL = [0.82, 0.79, 0.72], WOOD = [0.20, 0.13, 0.09], TILE = [0.13, 0.15, 0.19], GLASS = [0.07, 0.10, 0.15];
    const uv4 = [[0,0],[1,0],[1,1],[0,1]];
    mb.box(0, 1.5, 0, 5.2, 3.0, 7.0, 0, WALL, 0.0);
    mb.box(0, 4.2, 0, 4.6, 2.4, 6.2, 0, WALL, 0.0);
    const gable = (y0, hx, hz, rise, col) => {
      mb.quad([-hx, y0, -hz], [-hx, y0, hz], [0, y0 + rise, hz], [0, y0 + rise, -hz], uv4, col, 0.0);
      mb.quad([hx, y0, hz], [hx, y0, -hz], [0, y0 + rise, -hz], [0, y0 + rise, hz], uv4, col, 0.0);
      for (const z of [-hz + 0.45, hz - 0.45]) mb.tri([-hx + 0.5, y0, z], [hx - 0.5, y0, z], [0, y0 + rise - 0.15, z], null, [[0,0],[1,0],[0.5,1]], WALL, 0.0);
    };
    gable(5.35, 3.15, 3.8, 1.75, TILE);
    mb.box(0, 7.12, 0, 0.34, 0.22, 7.7, 0, TILE, 0.0);
    // lower eave skirt along the street front
    mb.quad([-3.5, 2.75, -3.8], [-3.5, 2.75, 3.8], [-2.2, 3.35, 3.8], [-2.2, 3.35, -3.8], uv4, TILE, 0.0);
    if (!detail) return;
    for (let k = -3.7; k <= 3.7; k += 0.46) { // raised tile ribs
      for (const sd of [-1, 1]) mb.quad([sd*3.17, 5.39, k], [sd*3.17, 5.39, k+0.09], [0, 7.15, k+0.09], [0, 7.15, k], uv4, [0.20, 0.23, 0.28], 0.0);
    }
    for (const z of [-3.45, -1.15, 1.15, 3.45]) mb.box(-2.62, 1.5, z, 0.14, 3.0, 0.16, 0, WOOD, 0.045);
    for (const z of [-2.3, 0, 2.3]) {
      mb.box(-2.62, 1.35, z, 0.08, 1.7, 1.7, 0, GLASS, 0.0);
      for (const o of [-0.45, 0, 0.45]) mb.box(-2.68, 1.35, z + o, 0.04, 1.7, 0.06, 0, WOOD, 0.045);
    }
    for (const z of [-1.7, 1.7]) {
      mb.box(-2.33, 4.3, z, 0.08, 1.0, 1.5, 0, GLASS, 0.0);
      mb.box(-2.38, 4.3, z, 0.04, 1.0, 0.07, 0, WOOD, 0.045);
      mb.box(-2.38, 3.74, z, 0.16, 0.1, 1.7, 0, WOOD, 0.045);
    }
    mb.box(-2.75, 2.45, 0, 0.14, 0.55, 2.4, 0, [0.55, 0.07, 0.09], 0.0); // shop sign
    mb.box(-2.9, 2.1, 3.1, 0.34, 0.5, 0.34, 0, [0.85, 0.20, 0.12], 0.5); // paper lantern
  }
  const houseHi = new MeshBuilder(); house(houseHi, true);
  const houseLo = new MeshBuilder(); house(houseLo, false);

  // Concrete utility pole with crossarms, insulators and transformer
  const pole = new MeshBuilder();
  pole.cylinder(0, 0, 0, 0.17, 0.11, 8.8, 8, [0.42, 0.42, 0.40], 0.0);
  for (const y of [8.45, 7.85]) {
    pole.box(0, y, 0, 1.7, 0.09, 0.11, 0, [0.22, 0.20, 0.19], 0.0);
    for (const x of [-0.72, -0.34, 0.34, 0.72]) pole.box(x, y + 0.11, 0, 0.09, 0.13, 0.09, 0, [0.80, 0.82, 0.84], 0.0);
  }
  pole.cylinder(0.33, 6.4, 0, 0.27, 0.27, 0.75, 9, [0.50, 0.53, 0.55], 0.0);

  const makeEntry = (hiMB, loMB, maxItems, radius, lodDist) => ({
    hi: hiMB.upload(),
    lo: (loMB || hiMB).upload(),
    radius,
    lodDist,
    posBuf: gl.createBuffer(),
    rotBuf: gl.createBuffer(),
    posArr: new Float32Array(Math.max(1, maxItems) * 4),
    rotArr: new Float32Array(Math.max(1, maxItems) * 4)
  });

  const p = WORLD_MESHES.props;
  return {
    sakura: makeEntry(sakHi, sakLo, p.sakura.length, 4.8, 115),
    pine: makeEntry(pineHi, pineLo, p.pine.length, 5.2, 125),
    toro: makeEntry(toro, toro, p.toro.length, 1.8, 140),
    shrub: makeEntry(shrub, shrub, p.shrub.length, 2.0, 90),
    chevron: makeEntry(chev, chev, p.chevron.length, 1.6, 150),
    grass: makeEntry(grass, grass, p.grass.length, 1.2, 70),
    rock: makeEntry(rockHi, rockLo, p.rock.length, 1.8, 90),
    house: makeEntry(houseHi, houseLo, p.house.length, 6.0, 110),
    pole: makeEntry(pole, pole, p.pole.length, 6.5, 100)
  };
}
const PROP_MESHES = buildPropTemplates();

/* 6-Plane View Frustum Extraction for Fast Culling */
function extractFrustumPlanes(m) {
  const planes = [
    [m[3]+m[0], m[7]+m[4], m[11]+m[8],  m[15]+m[12]], // Left
    [m[3]-m[0], m[7]-m[4], m[11]-m[8],  m[15]-m[12]], // Right
    [m[3]+m[1], m[7]+m[5], m[11]+m[9],  m[15]+m[13]], // Bottom
    [m[3]-m[1], m[7]-m[5], m[11]-m[9],  m[15]-m[13]], // Top
    [m[3]+m[2], m[7]+m[6], m[11]+m[10], m[15]+m[14]], // Near
    [m[3]-m[2], m[7]-m[6], m[11]-m[10], m[15]-m[14]]  // Far
  ];
  for (let i = 0; i < 6; i++) {
    const p = planes[i];
    const l = Math.hypot(p[0], p[1], p[2]) || 1;
    p[0]/=l; p[1]/=l; p[2]/=l; p[3]/=l;
  }
  return planes;
}
function sphereInFrustum(planes, x, y, z, r) {
  for (let i = 0; i < 6; i++) {
    const p = planes[i];
    if (p[0]*x + p[1]*y + p[2]*z + p[3] < -r) return false;
  }
  return true;
}

/* Real-Time Directional Shadow Map FBO (WEBGL_depth_texture) */
const shadowState = { fbo: null, tex: null, size: 0, vp: mat4Identity(), active: false };
function ensureShadowFBO(reqSize) {
  if (!GFX_CAPS.depthTex || reqSize <= 0) {
    shadowState.active = false;
    return false;
  }
  if (shadowState.fbo && shadowState.size === reqSize) return true;
  if (shadowState.fbo) gl.deleteFramebuffer(shadowState.fbo);
  if (shadowState.tex) gl.deleteTexture(shadowState.tex);
  const tex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.DEPTH_COMPONENT, reqSize, reqSize, 0, gl.DEPTH_COMPONENT, gl.UNSIGNED_SHORT, null);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  const fbo = gl.createFramebuffer();
  gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, tex, 0);
  // Some WebGL1 drivers require a dummy color attachment or return complete without it
  let colorDummy = null;
  if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) {
    colorDummy = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, colorDummy);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, reqSize, reqSize, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, colorDummy, 0);
  }
  const ok = gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE;
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  if (!ok) {
    GFX_CAPS.depthTex = false;
    shadowState.active = false;
    return false;
  }
  shadowState.fbo = fbo;
  shadowState.tex = tex;
  shadowState.size = reqSize;
  return true;
}

function mat4Ortho(l, r, b, t, n, f) {
  const m = new Float32Array(16);
  m[0] = 2/(r-l); m[5] = 2/(t-b); m[10] = -2/(f-n);
  m[12] = -(r+l)/(r-l); m[13] = -(t+b)/(t-b); m[14] = -(f+n)/(f-n); m[15] = 1;
  return m;
}

/* Post-Processing FBOs (Scene + Quarter-Res Ping-Pong Bloom + Fullscreen Quad) */
const postState = {
  w: 0, h: 0, bw: 0, bh: 0,
  sceneFbo: null, sceneTex: null, sceneDepth: null,
  bloomFboA: null, bloomTexA: null,
  bloomFboB: null, bloomTexB: null,
  quadBuf: null, ready: false, failed: false
};
{
  const qb = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, qb);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, -1,1, 1,-1, 1,1]), gl.STATIC_DRAW);
  postState.quadBuf = qb;
}
function makeColorFBO(w, h, withDepth) {
  const tex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  const fbo = gl.createFramebuffer();
  gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
  let rb = null, depthTex = null;
  if (withDepth && depthTexExt) {
    depthTex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, depthTex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.DEPTH_COMPONENT, w, h, 0, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT, null);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, depthTex, 0);
    if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) {
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, null, 0);
      gl.deleteTexture(depthTex); depthTex = null;
    }
  }
  if (withDepth && !depthTex) {
    rb = gl.createRenderbuffer();
    gl.bindRenderbuffer(gl.RENDERBUFFER, rb);
    gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT16, w, h);
    gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, rb);
  }
  const ok = gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE;
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  return { fbo, tex, rb, depthTex, ok };
}
function ensurePostFBOs(w, h) {
  if (postState.failed) return false;
  if (postState.ready && postState.w === w && postState.h === h) return true;
  const bw = Math.max(64, w >> 2), bh = Math.max(64, h >> 2);
  // Clean old FBOs if resizing
  if (postState.sceneFbo) gl.deleteFramebuffer(postState.sceneFbo);
  if (postState.sceneTex) gl.deleteTexture(postState.sceneTex);
  if (postState.sceneDepth) gl.deleteRenderbuffer(postState.sceneDepth);
  if (postState.sceneDepthTex) gl.deleteTexture(postState.sceneDepthTex);
  if (postState.bloomFboA) gl.deleteFramebuffer(postState.bloomFboA);
  if (postState.bloomTexA) gl.deleteTexture(postState.bloomTexA);
  if (postState.bloomFboB) gl.deleteFramebuffer(postState.bloomFboB);
  if (postState.bloomTexB) gl.deleteTexture(postState.bloomTexB);
  const s = makeColorFBO(w, h, true);
  const a = makeColorFBO(bw, bh, false);
  const b = makeColorFBO(bw, bh, false);
  if (!s.ok || !a.ok || !b.ok) {
    postState.failed = true;
    postState.ready = false;
    return false;
  }
  postState.w = w; postState.h = h; postState.bw = bw; postState.bh = bh;
  postState.sceneFbo = s.fbo; postState.sceneTex = s.tex; postState.sceneDepth = s.rb; postState.sceneDepthTex = s.depthTex;
  postState.bloomFboA = a.fbo; postState.bloomTexA = a.tex;
  postState.bloomFboB = b.fbo; postState.bloomTexB = b.tex;
  postState.ready = true;
  return true;
}

const IDENTITY_MAT = mat4Identity();
const GRADE_TINTS = {
  golden: [1.06, 0.99, 0.92],
  day:    [1.00, 1.01, 1.03],
  night:  [0.92, 0.97, 1.10],
  dawn:   [1.05, 0.96, 1.04]
};

/* Dynamic Buffer for Particles, Skid Marks, Contact Shadows, Flares */
const FX_BUF = gl.createBuffer();
const fxData = new Float32Array(2600 * 6 * 9); // max 2600 quads, 6 verts, 9 floats (pos3, uv2, col4)
let fxVertCount = 0;
function fxReset() { fxVertCount = 0; }
function fxQuad(p0, p1, p2, p3, r, g, b, a) {
  if (fxVertCount + 6 > fxData.length / 9) return;
  let o = fxVertCount * 9;
  const push = (p, u, v) => {
    fxData[o++]=p[0]; fxData[o++]=p[1]; fxData[o++]=p[2];
    fxData[o++]=u; fxData[o++]=v;
    fxData[o++]=r; fxData[o++]=g; fxData[o++]=b; fxData[o++]=a;
  };
  push(p0,0,0); push(p1,1,0); push(p2,1,1);
  push(p0,0,0); push(p2,1,1); push(p3,0,1);
  fxVertCount += 6;
}
function fxBillboard(pos, size, camRight, camUp, r, g, b, a) {
  const rx = scale3(camRight, size), ry = scale3(camUp, size);
  fxQuad(
    sub3(sub3(pos, rx), ry),
    add3(sub3(pos, ry), rx),
    add3(add3(pos, rx), ry),
    sub3(add3(pos, ry), rx),
    r, g, b, a
  );
}

/* =====================================================================
   9. WEB AUDIO PROCEDURAL ENGINE, TURBO, TIRE & AMBIENCE SYNTH
   ===================================================================== */
class AudioEngine {
  constructor() { this.ctx = null; this.muted = false; this.ready = false; }
  init() {
    if (this.ready) {
      if (this.ctx.state === 'suspended') this.ctx.resume().catch(()=>{});
      return;
    }
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AC();
      const master = this.ctx.createGain();
      master.gain.value = 0.24;
      master.connect(this.ctx.destination);
      this.master = master;

      // Engine dual oscillators + sub bass through dynamic lowpass
      this.engFilter = this.ctx.createBiquadFilter();
      this.engFilter.type = 'lowpass';
      this.engFilter.frequency.value = 420;
      this.engFilter.Q.value = 2.6;
      this.engGain = this.ctx.createGain();
      this.engGain.gain.value = 0.0;

      this.osc1 = this.ctx.createOscillator();
      this.osc2 = this.ctx.createOscillator();
      this.oscSub = this.ctx.createOscillator();
      this.osc1.type = 'sawtooth';
      this.osc2.type = 'triangle';
      this.oscSub.type = 'sine';
      this.osc1.connect(this.engFilter);
      this.osc2.connect(this.engFilter);
      this.oscSub.connect(this.engGain);
      this.engFilter.connect(this.engGain);
      this.engGain.connect(master);
      this.osc1.start(); this.osc2.start(); this.oscSub.start();

      // Turbo whistle
      this.turboOsc = this.ctx.createOscillator();
      this.turboOsc.type = 'sine';
      this.turboGain = this.ctx.createGain();
      this.turboGain.gain.value = 0;
      this.turboOsc.connect(this.turboGain);
      this.turboGain.connect(master);
      this.turboOsc.start();

      // Shared white noise buffer for tires, wind, rain, nitro
      const bufSize = this.ctx.sampleRate * 2;
      const nb = this.ctx.createBuffer(1, bufSize, this.ctx.sampleRate);
      const data = nb.getChannelData(0);
      for (let i = 0; i < bufSize; i++) data[i] = Math.random() * 2 - 1;

      const makeNoise = (type, freq, q) => {
        const src = this.ctx.createBufferSource();
        src.buffer = nb; src.loop = true;
        const flt = this.ctx.createBiquadFilter();
        flt.type = type; flt.frequency.value = freq; flt.Q.value = q;
        const g = this.ctx.createGain(); g.gain.value = 0;
        src.connect(flt); flt.connect(g); g.connect(master);
        src.start();
        return { flt, g };
      };
      this.tireNoise = makeNoise('bandpass', 1450, 5.2);
      this.windNoise = makeNoise('lowpass', 380, 0.7);
      this.rainNoise = makeNoise('bandpass', 2400, 0.6);

      this.ready = true;
    } catch (e) { /* ignore if blocked */ }
  }
  update(active, car, rpmNorm, throttle, slipAmt, speedKmh, boostAmt, raining) {
    if (!this.ready || this.muted || !active) {
      if (this.ready) {
        this.engGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.08);
        this.tireNoise.g.gain.setTargetAtTime(0, this.ctx.currentTime, 0.08);
        this.windNoise.g.gain.setTargetAtTime(0, this.ctx.currentTime, 0.08);
        this.rainNoise.g.gain.setTargetAtTime(0, this.ctx.currentTime, 0.08);
        this.turboGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.08);
      }
      return;
    }
    const boost = clamp(typeof boostAmt === 'number' ? boostAmt : (boostAmt ? 1 : 0), 0, 1);
    const now = this.ctx.currentTime;
    const isEV = car.engine === 'ev';
    const baseHz = car.engine === 'v10' ? 92 : (car.engine === 'rotary' ? 118 : (isEV ? 190 : 62));
    const maxHz  = car.engine === 'v10' ? 520 : (car.engine === 'rotary' ? 560 : (isEV ? 980 : 320));
    const f = lerp(baseHz, maxHz, rpmNorm) * (1.0 + boost * 0.11);

    this.osc1.type = isEV ? 'sine' : 'sawtooth';
    this.osc2.type = isEV ? 'triangle' : 'sawtooth';
    this.osc1.frequency.setTargetAtTime(f, now, 0.03);
    this.osc2.frequency.setTargetAtTime(f * (isEV ? 2.02 : (car.engine === 'v10' ? 1.505 : 2.005)), now, 0.03);
    this.oscSub.frequency.setTargetAtTime(f * 0.5, now, 0.03);

    this.engFilter.frequency.setTargetAtTime(isEV ? (1400 + boost * 650) : (300 + throttle * 1100 + rpmNorm * 1450 + boost * 820), now, 0.05);
    this.engGain.gain.setTargetAtTime((isEV ? 0.14 : 0.24) + throttle * 0.18 + boost * 0.12, now, 0.05);

    this.turboOsc.frequency.setTargetAtTime(880 + rpmNorm * 1950 + boost * 820, now, 0.07);
    this.turboGain.gain.setTargetAtTime(0.012 + throttle * rpmNorm * 0.035 + boost * 0.095, now, 0.06);

    const screech = clamp((slipAmt - 0.16) * 1.2, 0, 1) * clamp(speedKmh / 42, 0, 1);
    this.tireNoise.flt.frequency.setTargetAtTime(1120 + slipAmt * 560, now, 0.04);
    this.tireNoise.g.gain.setTargetAtTime(screech * 0.30, now, 0.04);

    const wind = clamp((speedKmh - 40) / 300, 0, 1);
    this.windNoise.flt.frequency.setTargetAtTime(280 + wind * 950 + boost * 750, now, 0.08);
    this.windNoise.g.gain.setTargetAtTime(wind * 0.18 + boost * 0.20, now, 0.06);

    this.rainNoise.g.gain.setTargetAtTime(raining ? 0.12 : 0, now, 0.2);
  }
  playBlowoff() {
    if (!this.ready || this.muted) return;
    const now = this.ctx.currentTime;
    const o = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    o.type = 'triangle';
    o.frequency.setValueAtTime(1950, now);
    o.frequency.exponentialRampToValueAtTime(760, now + 0.16);
    g.gain.setValueAtTime(0.09, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.17);
    o.connect(g); g.connect(this.master);
    o.start(now); o.stop(now + 0.18);
  }
  playPop() {
    if (!this.ready || this.muted) return;
    const now = this.ctx.currentTime;
    const o = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    o.type = 'sawtooth'; o.frequency.setValueAtTime(135, now);
    o.frequency.exponentialRampToValueAtTime(42, now + 0.09);
    g.gain.setValueAtTime(0.28, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
    o.connect(g); g.connect(this.master);
    o.start(now); o.stop(now + 0.1);
  }
  playChime(freq=660, dur=0.18) {
    if (!this.ready || this.muted) return;
    const now = this.ctx.currentTime;
    const o = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    o.type = 'triangle'; o.frequency.setValueAtTime(freq, now);
    g.gain.setValueAtTime(0.22, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + dur);
    o.connect(g); g.connect(this.master);
    o.start(now); o.stop(now + dur);
  }
  toggleMute() { this.muted = !this.muted; return this.muted; }
}
const audio = new AudioEngine();

/* =====================================================================
   10. GAME STATE, PHYSICS, AI, PARTICLES & REWIND
   ===================================================================== */
const state = {
  screen: 'start', // 'start' | 'countdown' | 'racing' | 'finished'
  mode: 'roam',    // 'roam' (open world default) | 'race'
  tod: 'day',
  weather: 'clear',
  carIdx: 0,
  paintIdx: 6,     // Crimson Track (GT3 Cup hero paint)
  wheelIdx: 0,     // 0=Y-Spoke, 1=5-Spoke, 2=Turbo, 3=Drift
  spoilerIdx: 0,   // 0=Swan-Neck, 1=Street GT, 2=Lip, 3=None
  livery: 1,       // 1=Cup racing livery, 0=Clean metallic
  customGLB: null, // Optional user-imported GLB 2.0 vehicle
  camMode: 0,      // 0=Chase, 1=Action, 2=Front, 3=Rear, 4=Side, 5=Cockpit
  showroomCam: 0,  // 0=Auto orbit, 1..5=Inspect angle presets
  headlightsManual: true,
  time: 0,
  countdownTimer: 0,
  lastCountdownNum: 4,
  raceTime: 0,
  lapStartTime: 0,
  bestLap: Infinity,
  totalLaps: 3,
  topSpeedKmh: 0,
  totalScore: 0,
  skillPts: 0,
  skillMult: 1,
  skillLabel: 'DRIFT',
  skillTimer: 0,
  bannerTimer: 0,
  rewinding: false,
  camPos: [0, 5, -12],
  camLook: [0, 1, 0],
  camShake: 0,
  camAccelLag: 0,
  camYawBlend: 0,
  fovCur: 60
};

let bestSaved = null;
try { bestSaved = localStorage.getItem('horizon6_best_lap'); } catch {}

function createRacer(carIdx, paintIdx, isPlayer, startOffsetS, startLat) {
  const N = TRACK.N;
  const idx = ((Math.round((startOffsetS / TRACK.totalLen) * N) % N) + N) % N;
  const node = TRACK.pts[idx];
  const pos = add3(node.pos, scale3(node.rgtFlat, startLat));
  const yaw = Math.atan2(node.fwd[0], node.fwd[2]);
  const spec = CARS[carIdx];
  return {
    carIdx, paintIdx, isPlayer,
    wheelIdx: isPlayer ? state.wheelIdx : spec.defaultWheel,
    spoilerIdx: isPlayer ? state.spoilerIdx : spec.defaultSpoiler,
    livery: isPlayer ? state.livery : spec.defaultLivery,
    pos: [pos[0], pos[1], pos[2]],
    vx: 0, vz: 0,
    yaw, yawRate: 0,
    steer: 0, steerRaw: 0,
    pitch: 0, roll: 0,
    wheelSpin: 0,
    wheelBump: [0, 0, 0, 0], // Independent suspension travel per wheel [FR, FL, RR, RL]
    trackIdx: idx,
    lap: 1,
    maxProgress: 0,
    progress: startOffsetS,
    checkpointsHit: 0,
    finished: false,
    finishTime: 0,
    rpm: 0.14, gear: 1, lastGear: 1,
    throttle: 0, brake: 0, handbrake: false,
    boosting: false, wasBoosting: false, boostAmount: 0, nitro: 100,
    nitroLock: false,
    slip: 0, driftFactor: 0, offRoad: false,
    turboSpool: 0, brakeHold: 0, prevVFwd: 0, longAccel: 0,
    aiLane: startLat, aiSpeedMul: 0.94 + Math.random() * 0.10,
    skidPrevL: null, skidPrevR: null
  };
}

let racers = [];
let player = null;
const rewindBuf = [];
const particles = [];
const skids = [];
const petals = [];
const rainDrops = [];

// Init ambient 3D sakura petals & rain drops around camera
for (let i = 0; i < 160; i++) {
  petals.push({
    x: (Math.random()-0.5)*70, y: Math.random()*26, z: (Math.random()-0.5)*70,
    vx: -2.2 - Math.random()*1.8, vy: -1.1 - Math.random()*1.1, vz: (Math.random()-0.5)*2,
    ph: Math.random()*Math.PI*2, s: 0.18 + Math.random()*0.18
  });
}
for (let i = 0; i < 180; i++) {
  rainDrops.push({
    x: (Math.random()-0.5)*48, y: Math.random()*26, z: (Math.random()-0.5)*48,
    sp: 26 + Math.random()*14
  });
}

function resetRace(goMode) {
  racers = [];
  const startS = TRACK.totalLen - 14;
  player = createRacer(state.carIdx, state.paintIdx, true, startS, -2.8);
  racers.push(player);
  const allCars = CARS.map((_, i) => i);
  if (state.mode === 'race') {
    const others = allCars.filter(i => i !== state.carIdx);
    const paints = [0, 1, 5, 2, 3, 4];
    racers.push(createRacer(others[0], paints[0], false, startS + 6,  2.8));
    racers.push(createRacer(others[1], paints[1], false, startS + 14, -2.8));
    racers.push(createRacer(others[2], paints[2], false, startS + 22,  2.8));
  } else {
    // Scenic cruising rivals in Free Roam
    racers.push(createRacer((state.carIdx+1)%allCars.length, 0, false, 180, -3.2));
    racers.push(createRacer((state.carIdx+2)%allCars.length, 5, false, 980,  3.2));
    racers.push(createRacer((state.carIdx+3)%allCars.length, 3, false, 1950, -3.2));
  }
  rewindBuf.length = 0;
  particles.length = 0;
  skids.length = 0;
  state.raceTime = 0;
  state.lapStartTime = 0;
  state.bestLap = Infinity;
  state.topSpeedKmh = 0;
  state.skillPts = 0;
  state.skillMult = 1;
  state.skillTimer = 0;
  state.rewinding = false;
  if (goMode === 'race') {
    state.screen = 'countdown';
    state.countdownTimer = 3.2;
    state.lastCountdownNum = 4;
  } else if (goMode === 'roam') {
    state.screen = 'racing';
    showBanner('OPEN WORLD • 2.6 KM JAPAN');
  }
  // Snap camera behind player
  const fx = Math.sin(player.yaw), fz = Math.cos(player.yaw);
  state.camPos = [player.pos[0] - fx*8.5, player.pos[1] + 3.2, player.pos[2] - fz*8.5];
  state.camLook = [player.pos[0] + fx*5, player.pos[1] + 1.0, player.pos[2] + fz*5];
  state.camAccelLag = 0;
  state.camYawBlend = player.yaw;
}

// Spawn particle helper
function spawnParticle(pos, vel, size, grow, life, r, g, b, a) {
  const maxP = gfxQuality === 'low' ? 160 : (gfxQuality === 'medium' ? 240 : (gfxQuality === 'high' ? 360 : 420));
  if (particles.length >= maxP) particles.shift();
  particles.push({ pos: [pos[0],pos[1],pos[2]], vel, size, grow, life, maxLife: life, r, g, b, a });
}

/* =====================================================================
   11. INPUT HANDLING (KEYBOARD + MULTI-TOUCH ANDROID POINTER EVENTS)
   ===================================================================== */
const keys = {};
const keyOrder = { left: 0, right: 0, gas: 0, brk: 0 };
let inputSeq = 1;
const touch = { left: false, right: false, gas: false, brk: false, drift: false, nos: false };
const touchOrder = { left: 0, right: 0, gas: 0, brk: 0 };
const touchPointers = { left: new Set(), right: new Set(), gas: new Set(), brk: new Set(), drift: new Set(), nos: new Set() };
const touchElements = {};

function clearAllInputs() {
  for (const k in keys) keys[k] = false;
  for (const prop in touch) {
    touch[prop] = false;
    touchPointers[prop].clear();
    if (touchElements[prop]) touchElements[prop].classList.remove('active');
  }
}

window.addEventListener('blur', clearAllInputs);
document.addEventListener('visibilitychange', () => { if (document.hidden) clearAllInputs(); });

window.addEventListener('keydown', e => {
  if (['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space'].includes(e.code)) e.preventDefault();
  if (!keys[e.code]) {
    if (e.code === 'KeyA' || e.code === 'ArrowLeft') keyOrder.left = inputSeq++;
    if (e.code === 'KeyD' || e.code === 'ArrowRight') keyOrder.right = inputSeq++;
    if (e.code === 'KeyW' || e.code === 'ArrowUp') keyOrder.gas = inputSeq++;
    if (e.code === 'KeyS' || e.code === 'ArrowDown') keyOrder.brk = inputSeq++;
  }
  keys[e.code] = true;
  if (e.shiftKey) keys['Shift'] = true;
  if (e.code === 'KeyC' && !e.repeat) cycleCamera();
  if (state.screen === 'racing' || state.screen === 'countdown') {
    if (e.code === 'KeyL' && !e.repeat) { state.headlightsManual = !state.headlightsManual; showBanner(state.headlightsManual ? 'LIGHTS ON' : 'LIGHTS OFF'); }
    if (e.code === 'Escape') openGarage();
    if (e.code === 'KeyH' && !e.repeat) audio.playChime(440, 0.22);
  }
});
window.addEventListener('keyup', e => {
  keys[e.code] = false;
  if (!e.shiftKey) keys['Shift'] = false;
});

function setTouchProp(prop, active) {
  touch[prop] = active;
  if (touchElements[prop]) touchElements[prop].classList.toggle('active', active);
  if (active && (prop in touchOrder)) touchOrder[prop] = inputSeq++;
}

function bindTouchBtn(id, prop) {
  const el = document.getElementById(id);
  if (!el) return;
  touchElements[prop] = el;
  const pSet = touchPointers[prop];
  const sync = () => setTouchProp(prop, pSet.size > 0);

  el.addEventListener('contextmenu', e => e.preventDefault());

  if (window.PointerEvent) {
    el.addEventListener('pointerdown', e => {
      e.preventDefault();
      audio.init();
      try { el.setPointerCapture(e.pointerId); } catch {}
      pSet.add(e.pointerId);
      sync();
    }, { passive: false });
    el.addEventListener('pointermove', e => {
      if (!pSet.has(e.pointerId)) return;
      // Release cleanly if finger slides well outside button bounds on Android
      const rect = el.getBoundingClientRect();
      const pad = 22;
      const inside = e.clientX >= rect.left - pad && e.clientX <= rect.right + pad &&
                     e.clientY >= rect.top - pad && e.clientY <= rect.bottom + pad;
      if (!inside) { pSet.delete(e.pointerId); sync(); }
    }, { passive: true });
    const release = e => {
      if (pSet.has(e.pointerId)) {
        pSet.delete(e.pointerId);
        sync();
      }
    };
    el.addEventListener('pointerup', release);
    el.addEventListener('pointercancel', release);
    el.addEventListener('lostpointercapture', release);
  } else {
    // Fallback for older browsers without PointerEvent
    const addTouches = e => {
      e.preventDefault(); audio.init();
      for (const t of e.changedTouches) pSet.add(t.identifier);
      sync();
    };
    const remTouches = e => {
      e.preventDefault();
      for (const t of e.changedTouches) pSet.delete(t.identifier);
      sync();
    };
    el.addEventListener('touchstart', addTouches, { passive: false });
    el.addEventListener('touchend', remTouches, { passive: false });
    el.addEventListener('touchcancel', remTouches, { passive: false });
  }
}
bindTouchBtn('t-left', 'left');
bindTouchBtn('t-right', 'right');
bindTouchBtn('t-gas', 'gas');
bindTouchBtn('t-brk', 'brk');
bindTouchBtn('t-drift', 'drift');
bindTouchBtn('t-nos', 'nos');

/* =====================================================================
   12. SIMCADE VEHICLE PHYSICS & AI
   ===================================================================== */
function getPlayerInputs() {
  const kGas = !!(keys['KeyW'] || keys['ArrowUp']);
  const kBrk = !!(keys['KeyS'] || keys['ArrowDown']);
  const kLeft = !!(keys['KeyA'] || keys['ArrowLeft']);
  const kRight = !!(keys['KeyD'] || keys['ArrowRight']);

  // Conflict-free steering: last pressed direction wins instead of locking to 0
  let steer = 0;
  const anyLeft = kLeft || touch.left;
  const anyRight = kRight || touch.right;
  if (anyLeft && anyRight) {
    const lTime = Math.max(kLeft ? keyOrder.left : 0, touch.left ? touchOrder.left : 0);
    const rTime = Math.max(kRight ? keyOrder.right : 0, touch.right ? touchOrder.right : 0);
    steer = lTime >= rTime ? 1 : -1;
  } else if (anyLeft) {
    steer = 1;
  } else if (anyRight) {
    steer = -1;
  }

  // Conflict-free pedals: brake overrides gas if pressed more recently (safer racing feel)
  let gas = (kGas || touch.gas) ? 1 : 0;
  let brk = (kBrk || touch.brk) ? 1 : 0;
  if (gas && brk) {
    const gTime = Math.max(kGas ? keyOrder.gas : 0, touch.gas ? touchOrder.gas : 0);
    const bTime = Math.max(kBrk ? keyOrder.brk : 0, touch.brk ? touchOrder.brk : 0);
    if (bTime >= gTime) gas = 0;
    else brk = 0;
  }

  const handbrake = !!(keys['Space'] || touch.drift);
  const nos = !!(keys['ShiftLeft'] || keys['ShiftRight'] || keys['KeyN'] || keys['Shift'] || touch.nos);
  const rewind = !!keys['KeyR'];
  return { gas, brk, steer, handbrake, nos, rewind };
}

function getAIInputs(r, dt) {
  const pts = TRACK.pts, N = TRACK.N;
  const lookAhead = 14 + Math.floor(Math.hypot(r.vx, r.vz) * 0.18);
  const targetNode = pts[(r.trackIdx + lookAhead) % N];
  const cornerNode = pts[(r.trackIdx + 24) % N];
  // Dynamic gentle lane selection
  const targetPos = add3(targetNode.pos, scale3(targetNode.rgtFlat, clamp(r.aiLane, -targetNode.hw*0.6, targetNode.hw*0.6)));
  const dx = targetPos[0] - r.pos[0], dz = targetPos[2] - r.pos[2];
  const desiredYaw = Math.atan2(dx, dz);
  const err = wrapAngle(desiredYaw - r.yaw);
  const steer = clamp(err * 2.4, -1, 1);

  const curSpd = Math.hypot(r.vx, r.vz);
  const curvAhead = Math.abs(cornerNode.curv) + Math.abs(targetNode.curv);
  let targetSpd = 88 * r.aiSpeedMul;
  if (curvAhead > 0.10) targetSpd *= 0.62;
  else if (curvAhead > 0.05) targetSpd *= 0.80;

  // Mild rubberbanding in Race mode so battles stay thrilling!
  if (state.mode === 'race' && player) {
    const gap = player.progress - r.progress; // + means player is ahead
    if (gap > 90) targetSpd *= 1.15;
    else if (gap < -130) targetSpd *= 0.84;
  } else if (state.mode === 'roam') {
    targetSpd = 46;
  }
  const gas = curSpd < targetSpd ? 1 : 0.1;
  const brk = curSpd > targetSpd + 10 ? 0.8 : 0;
  return { gas, brk, steer, handbrake: false, nos: false, rewind: false };
}

function stepRacer(r, inp, dt, canMove) {
  const car = CARS[r.carIdx];
  const wetGripMul = state.weather === 'rain' ? 0.78 : 1.0;

  if (!canMove) {
    // Allow smooth revving on countdown line
    r.throttle = lerp(r.throttle, inp.gas, Math.min(1, dt * (car.throttleResp || 6)));
    r.brake = lerp(r.brake, inp.brk, Math.min(1, dt * (car.brakeResp || 6)));
    r.steerRaw = inp.steer;
    const sRate = Math.abs(inp.steer) > 0.01 ? (car.steerRate || 6.4) : (car.centerRate || 9.0);
    r.steer = lerp(r.steer, inp.steer, Math.min(1, dt * sRate));
    r.rpm = lerp(r.rpm, 0.14 + r.throttle * 0.78, Math.min(1, dt * 8));
    r.pitch = lerp(r.pitch, -r.throttle * 0.022 + r.brake * 0.012, Math.min(1, dt * 7));
    return;
  }

  // 1. SMOOTH PROGRESSIVE INPUTS (Steering return-to-center, throttle & brake ramps)
  r.steerRaw = inp.steer;
  const returningToCenter = Math.abs(inp.steer) < 0.05 || (inp.steer * r.steer < 0);
  const steerSpeed = returningToCenter ? (car.centerRate || 9.0) : (car.steerRate || 6.4);
  const steerCurveTarget = Math.sign(inp.steer) * Math.pow(Math.abs(inp.steer), 1.22);
  r.steer = lerp(r.steer, steerCurveTarget, Math.min(1, dt * steerSpeed));
  if (Math.abs(inp.steer) < 0.01 && Math.abs(r.steer) < 0.008) r.steer = 0;

  // Throttle ramps up progressively (instant on EV, weighted on turbo engines)
  const thResp = inp.gas > r.throttle ? (car.throttleResp || 6.0) : 7.5;
  r.throttle = lerp(r.throttle, inp.gas, Math.min(1, dt * thResp));
  if (r.throttle < 0.005 && inp.gas === 0) r.throttle = 0;

  // Brake pedal ramps progressively so stopping feels weighted (drives brake lights too!)
  const brkResp = inp.brk > r.brake ? (car.brakeResp || 5.6) : 8.5;
  r.brake = lerp(r.brake, inp.brk, Math.min(1, dt * brkResp));
  if (r.brake < 0.005 && inp.brk === 0) r.brake = 0;

  r.handbrake = inp.handbrake;

  const fwdX = Math.sin(r.yaw), fwdZ = Math.cos(r.yaw);
  const rgtX = -Math.cos(r.yaw), rgtZ = Math.sin(r.yaw); // matches right-hand rule!

  let vFwd = r.vx * fwdX + r.vz * fwdZ;
  let vLat = r.vx * rgtX + r.vz * rgtZ;
  const speed = Math.hypot(r.vx, r.vz);
  const prevVFwd = vFwd;

  // Track / Open-World multi-level road & off-road surface lookup
  const openWorld = r.isPlayer && state.mode === 'roam';
  const surf = openWorld ? getOpenWorldSurfaceAt(r.pos[0], r.pos[2], r.trackIdx, r.pos[1]) : getTrackSurfaceAt(r.pos[0], r.pos[2], r.trackIdx);
  const surfType = openWorld ? (surf.surfaceType || 'asphalt') : 'asphalt';
  const sp = SURFACE_PHYSICS[surfType] || SURFACE_PHYSICS.asphalt;
  r.surfaceType = surfType;
  const prevIdx = r.trackIdx;
  r.trackIdx = surf.idx;
  const absLat = Math.abs(surf.lateral);
  r.offRoad = (surfType === 'grass' || surfType === 'dirt' || surfType === 'gravel' || surfType === 'mud' || surfType === 'rock');
  r.districtName = surf.districtName || BIOME_NAMES[TRACK.pts[surf.idx].biome];
  const onCurb = !r.offRoad && !surf.inIntersection && absLat > surf.hw - 1.15;
  const effWet = (surf.inTunnel || state.weather !== 'rain') ? 1.0 : 0.78;
  const wetMul = surf.inTunnel ? 1.0 : wetGripMul;

  // Slope acceleration from active road or 4-point uneven terrain gradient
  let slopeSin = surf.node.fwd[1];
  let slopeAccel = -slopeSin * 9.8 * Math.sign(dot3([fwdX,0,fwdZ], surf.node.fwd) || 1);
  if (openWorld && r.offRoad) {
    const grad = clamp((groundAt(r.pos[0] + fwdX * 1.9, r.pos[2] + fwdZ * 1.9, r.trackIdx, r.pos[1]) - groundAt(r.pos[0] - fwdX * 1.9, r.pos[2] - fwdZ * 1.9, r.trackIdx, r.pos[1])) / 3.8, -0.52, 0.52);
    slopeSin = grad;
    slopeAccel = -grad * 9.8;
  }

  // 2. SMOOTH NITRO BOOST (hysteresis + ramped boostAmount + natural bleed-off)
  if (r.nitro <= 0.5) r.nitroLock = true;
  else if (r.nitro >= 14) r.nitroLock = false;

  const canBoost = !r.nitroLock && r.nitro > 1.0 && (inp.gas > 0 || vFwd > 8);
  r.boosting = !!(inp.nos && canBoost);
  if (r.boosting) {
    r.nitro = Math.max(0, r.nitro - dt * 24);
    r.boostAmount = lerp(r.boostAmount, 1.0, Math.min(1, dt * 4.2));
  } else {
    const recharge = (r.slip > 0.22 ? 17 : 6.0) * (speed > 20 ? 1.2 : 0.45);
    r.nitro = Math.min(100, r.nitro + dt * recharge);
    r.boostAmount = lerp(r.boostAmount, 0.0, Math.min(1, dt * 2.8));
    if (r.boostAmount < 0.01) r.boostAmount = 0;
  }
  // Turbo blow-off chirp on releasing Nitro at speed (non-EV cars)
  if (r.isPlayer && r.wasBoosting && !r.boosting && !car.style.ev && speed > 16) {
    audio.playBlowoff();
  }
  r.wasBoosting = r.boosting;

  // Dynamic turbo spool for gas engines
  const targetSpool = (r.throttle > 0.3 && !car.style.ev) ? clamp(r.rpm * r.throttle, 0, 1) : 0;
  r.turboSpool = lerp(r.turboSpool, targetSpool, Math.min(1, dt * (targetSpool > r.turboSpool ? 2.4 : 4.5)));

  const naturalMaxSpd = car.maxSpeed * sp.maxSpd;
  const boostTopMul = lerp(1.0, car.boostTopMul || 1.20, r.boostAmount);
  const maxSpd = naturalMaxSpd * boostTopMul;
  const accelBoost = lerp(1.0, car.boostPower || 1.54, r.boostAmount);

  // 3. ACCELERATION (RPM torque curve + drivetrain feel + surface traction!)
  if (r.throttle > 0.01) {
    const spdNorm = clamp(Math.max(0, vFwd) / Math.max(1, maxSpd), 0, 1);
    let torqueBand;
    if (car.drivetrain === 'EV') {
      torqueBand = 1.08 - 0.56 * Math.pow(spdNorm, 1.35);
    } else {
      const rpmCurve = 0.72 + 0.36 * Math.sin(clamp(r.rpm, 0.1, 1.0) * Math.PI * 0.88);
      const launchGrip = car.drivetrain === 'AWD' ? 1.06 : 0.94;
      const launchBlend = lerp(launchGrip, 1.0, smoothstep(0, 26, speed));
      const turboBonus = 1.0 + r.turboSpool * (car.turboBoost || 0.1);
      torqueBand = (1.0 - 0.60 * Math.pow(spdNorm, 1.25)) * rpmCurve * launchBlend * turboBonus;
    }
    const awdBonus = (r.offRoad && car.drivetrain === 'AWD') ? 1.12 : 1.0;
    const tractionMul = sp.accel * awdBonus * (surf.inTunnel ? 1.0 : (state.weather === 'rain' ? 0.90 : 1.0));
    vFwd += car.accel * r.throttle * torqueBand * accelBoost * tractionMul * dt;
  }

  // 4. PROGRESSIVE BRAKING (ABS speed scaling + surface-dependent stopping power!)
  if (r.brake > 0.01) {
    if (vFwd > 0.8) {
      r.brakeHold = 0;
      const absGrip = sp.brake * (surf.inTunnel ? 1.0 : (state.weather === 'rain' ? 0.84 : 1.0));
      const speedBite = lerp(1.06, 0.86, clamp(vFwd / 95, 0, 1));
      const decel = car.brake * (0.35 + 0.65 * r.brake) * absGrip * speedBite;
      vFwd = Math.max(0, vFwd - decel * dt);
    } else if (vFwd > -0.25 && inp.brk > 0.1) {
      vFwd = lerp(vFwd, 0, Math.min(1, dt * 12));
      r.brakeHold += dt;
      if (r.brakeHold > 0.18) {
        vFwd = Math.max(-22, vFwd - 14 * r.brake * dt);
      }
    } else {
      vFwd = Math.max(-22, vFwd - 15 * r.brake * dt);
    }
  } else {
    r.brakeHold = 0;
  }

  // Handbrake scrubs forward speed moderately so car carries momentum into drifts
  if (inp.handbrake && Math.abs(vFwd) > 2.5) {
    const hbDrag = lerp(0.28, 0.72, clamp(speed / 50, 0, 1));
    vFwd *= Math.exp(-hbDrag * dt);
  }

  vFwd += slopeAccel * dt;

  // Aero drag + surface-dependent rolling resistance (mud drags heavily!)
  vFwd -= vFwd * Math.abs(vFwd) * 0.00145 * dt;
  vFwd *= (1 - sp.drag * dt);
  if (vFwd > maxSpd) {
    vFwd = lerp(vFwd, maxSpd, Math.min(1, dt * 1.9));
  }
  vFwd = clamp(vFwd, -22, car.maxSpeed * (car.boostTopMul || 1.20) * 1.03);

  // Recombine longitudinal thrust along heading BEFORE rotating car frame,
  // then rotate yaw and decompose world velocity onto the NEW frame for REAL lateral tire slip!
  r.vx = fwdX * vFwd + rgtX * vLat;
  r.vz = fwdZ * vFwd + rgtZ * vLat;

  // 5. SPEED-SENSITIVE STEERING + CONTROLLED DRIFT PHYSICS
  const steerDir = vFwd >= -0.4 ? 1 : -1;
  const lowSpdRamp = smoothstep(0.4, 10.5, speed);
  const hiSpdTaper = lerp(1.0, car.highSpeedSteer || 0.44, smoothstep(18, 92, speed));
  const spdSteerFactor = lowSpdRamp * hiSpdTaper;

  // Continuous drift factor (smoothly builds on handbrake, sharp throttle turns, rain, RWD!)
  const cornerLoad = Math.abs(r.steer) * smoothstep(18, 44, speed) * (0.45 + 0.55 * r.throttle);
  const driftBias = (car.drivetrain === 'RWD' ? 1.32 : 0.96) * (state.weather === 'rain' ? 1.28 : 1.0);
  const targetDrift = inp.handbrake
    ? clamp(0.88 * smoothstep(5, 16, speed), 0, 1)
    : clamp((cornerLoad * driftBias - 0.52) * 1.45, 0, 0.85);
  const driftResp = targetDrift > r.driftFactor ? 4.8 : 3.2; // smooth entry & graceful recovery
  r.driftFactor = lerp(r.driftFactor, targetDrift, Math.min(1, dt * driftResp));

  // Real counter-steer stabilization: vLat > 0 (tail sliding right on left turn) yields negative autoCounter,
  // which reduces excess yawRate so the car holds a controllable Forza-style drift angle without spinning out!
  const slipAngle = speed > 5 ? Math.atan2(-vLat, Math.max(8, Math.abs(vFwd))) : 0;
  const autoCounter = clamp(slipAngle * (car.driftStability || 0.68) * 1.55, -1.2, 1.2);

  const driftTurnMul = lerp(1.0, 1.28, r.driftFactor);
  const baseYawTarget = r.steer * car.handling * spdSteerFactor * driftTurnMul * steerDir;
  const targetYawRate = baseYawTarget + autoCounter * (inp.handbrake ? 0.65 : 0.95);

  // Smooth yaw acceleration & stronger straight-line damping when returning to center
  const yawBlend = returningToCenter ? 9.8 : 7.6;
  r.yawRate = lerp(r.yawRate, targetYawRate, Math.min(1, dt * yawBlend));
  if (speed < 0.8) r.yawRate *= Math.exp(-10 * dt);
  r.yaw += r.yawRate * dt;

  // Project unchanged world momentum onto NEW rotated axes -> true lateral slip vLat!
  const nfX = Math.sin(r.yaw), nfZ = Math.cos(r.yaw);
  const nrX = -Math.cos(r.yaw), nrZ = Math.sin(r.yaw);
  vFwd = r.vx * nfX + r.vz * nfZ;
  vLat = r.vx * nrX + r.vz * nrZ;

  // Lateral tire grip (smooth continuous Pacejka-style transition per driving surface!)
  const surfaceGrip = wetMul * sp.grip;
  const peakSlipFactor = clamp(Math.abs(vLat) / 14, 0, 1);
  const baseGrip = lerp(car.grip, car.driftGrip, clamp(r.driftFactor * 0.85 + peakSlipFactor * 0.25, 0, 1));
  const latGrip = (inp.handbrake ? baseGrip * 0.68 : baseGrip) * surfaceGrip;
  vLat *= Math.exp(-latGrip * dt);

  // Drift recovery: gently align velocity vector forward once steering/handbrake are released
  if (!inp.handbrake && Math.abs(r.steer) < 0.15 && Math.abs(vLat) > 0.35) {
    vLat *= Math.exp(-(2.4 + (car.driftStability || 0.68) * 2.2) * dt);
  }

  // Recombine final velocity on rotated axes
  r.vx = nfX * vFwd + nrX * vLat;
  r.vz = nfZ * vFwd + nrZ * vLat;

  const oldX = r.pos[0], oldZ = r.pos[2];
  r.pos[0] += r.vx * dt;
  r.pos[2] += r.vz * dt;

  // Re-evaluate multi-level surface & soft guardrail / tunnel wall bounce!
  const surf2 = openWorld ? getOpenWorldSurfaceAt(r.pos[0], r.pos[2], r.trackIdx, r.pos[1]) : getTrackSurfaceAt(r.pos[0], r.pos[2], r.trackIdx);
  const wallLimit = surf2.inTunnel ? (surf2.hw + 1.05) : (surf2.hw + 0.55);
  const walled = !openWorld || (!surf2.inIntersection && (surf2.isBridge || surf2.isFlyover || surf2.inTunnel) && Math.abs(surf2.lateral) < wallLimit + 6);
  if (walled && Math.abs(surf2.lateral) > wallLimit) {
    const sign = Math.sign(surf2.lateral);
    const pushBack = Math.abs(surf2.lateral) - wallLimit;
    r.pos[0] -= surf2.node.rgtFlat[0] * sign * pushBack;
    r.pos[2] -= surf2.node.rgtFlat[2] * sign * pushBack;
    const vn = r.vx * surf2.node.rgtFlat[0] + r.vz * surf2.node.rgtFlat[2];
    if (vn * sign > 0) {
      r.vx -= surf2.node.rgtFlat[0] * vn * 1.22;
      r.vz -= surf2.node.rgtFlat[2] * vn * 1.22;
      r.vx *= 0.89; r.vz *= 0.89;
      r.yawRate *= 0.45;
      if (r.isPlayer && Math.abs(vn) > 5) {
        state.camShake = Math.min(1.0, state.camShake + 0.42);
        audio.playPop();
        for (let k = 0; k < 8; k++) {
          spawnParticle(
            [r.pos[0] + surf2.node.rgtFlat[0]*sign*0.9, r.pos[1]+0.6, r.pos[2]+surf2.node.rgtFlat[2]*sign*0.9],
            [(Math.random()-0.5)*14, 2+Math.random()*6, (Math.random()-0.5)*14],
            0.22, -0.2, 0.38, 1.0, 0.82, 0.25, 0.95
          );
        }
      }
    }
  }

  let inShallowWater = false;
  if (openWorld) {
    collideScenery(r);
    const lim = Math.max(TERRAIN.gMin + 40, -OPEN_WORLD.playLimit);
    const max = Math.min(TERRAIN.gMin + TERRAIN.gCount * TERRAIN.gStep - 40, OPEN_WORLD.playLimit);
    const offDeck = !surf2.inIntersection && !surf2.isBridge && !surf2.isFlyover && Math.abs(surf2.lateral) > surf2.hw + 1;
    const th = terrainAt(r.pos[0], r.pos[2]);
    // Alpine Lake shallow splash zone & deep water bounce
    const lakeD = Math.hypot((r.pos[0] - ALPINE_LAKE.x) / 1.12, (r.pos[2] - ALPINE_LAKE.z) / 0.94);
    const lakeDepth = (lakeD < ALPINE_LAKE.r + 36) ? (ALPINE_LAKE.waterY - th) : -1;
    if (lakeDepth > 0.05 && lakeDepth < 0.95) {
      inShallowWater = true;
      r.vx *= Math.exp(-1.4 * dt);
      r.vz *= Math.exp(-1.4 * dt);
    }
    const tooDeepLake = offDeck && lakeDepth >= 0.95;
    if (r.pos[0] < lim || r.pos[0] > max || r.pos[2] < lim || r.pos[2] > max || (offDeck && th < -2.3) || tooDeepLake) {
      r.pos[0] = oldX; r.pos[2] = oldZ; r.vx *= -0.3; r.vz *= -0.3;
    }
  }
  const targetGroundY = openWorld ? groundAt(r.pos[0], r.pos[2], surf2.idx, r.pos[1]) : surf2.y;
  r.pos[1] = lerp(r.pos[1], targetGroundY, Math.min(1, dt * (r.offRoad ? 14 : 18)));
  r.trackIdx = surf2.idx;
  r.districtName = surf2.districtName || BIOME_NAMES[TRACK.pts[surf2.idx].biome];
  r.inShallowWater = inShallowWater;

  // Longitudinal acceleration telemetry (used for smooth camera & suspension!)
  const instantAccel = clamp((vFwd - prevVFwd) / Math.max(0.008, dt), -48, 48);
  r.longAccel = lerp(r.longAccel, instantAccel, Math.min(1, dt * 6.5));
  r.prevVFwd = vFwd;

  // Slip angle & 4-corner terrain-normal Suspension Pitch / Roll!
  r.slip = speed > 5 ? clamp(Math.abs(vLat) / (speed * 0.62), 0, 1.5) : 0;
  let terrainPitch = slopeSin * 0.72, terrainRoll = 0;
  if (openWorld && r.offRoad) {
    const hF = groundAt(r.pos[0] + nfX * 2.1, r.pos[2] + nfZ * 2.1, surf2.idx, r.pos[1]);
    const hB = groundAt(r.pos[0] - nfX * 2.1, r.pos[2] - nfZ * 2.1, surf2.idx, r.pos[1]);
    const hR = groundAt(r.pos[0] + nrX * 0.95, r.pos[2] + nrZ * 0.95, surf2.idx, r.pos[1]);
    const hL = groundAt(r.pos[0] - nrX * 0.95, r.pos[2] - nrZ * 0.95, surf2.idx, r.pos[1]);
    terrainPitch = clamp(Math.atan2(hF - hB, 4.2), -0.34, 0.34);
    terrainRoll = clamp(Math.atan2(hL - hR, 1.9), -0.26, 0.26);
  }
  const targetPitch = -(r.longAccel * 0.0014) + terrainPitch;
  const targetRoll = clamp(-r.yawRate * speed * 0.00135 + terrainRoll, -0.28, 0.28);
  r.pitch = lerp(r.pitch, targetPitch, Math.min(1, dt * (r.offRoad ? 8.5 : 7.5)));
  r.roll = lerp(r.roll, targetRoll, Math.min(1, dt * (r.offRoad ? 9.0 : 8.5)));
  r.wheelSpin += vFwd * dt / 0.36;
  // Independent per-wheel vertical suspension travel scaled by actual surface roughness!
  const bumpAmp = sp.bump * smoothstep(2, 24, speed);
  const bumpT = state.time * (r.offRoad ? 30.0 : 18.0);
  const pitchOff = r.pitch * 1.15;
  const rollOff = r.roll * 0.72;
  r.wheelBump[0] = clamp( pitchOff - rollOff + Math.sin(bumpT + 0.0) * bumpAmp, -0.09, 0.09); // FR
  r.wheelBump[1] = clamp( pitchOff + rollOff + Math.sin(bumpT + 1.4) * bumpAmp, -0.09, 0.09); // FL
  r.wheelBump[2] = clamp(-pitchOff - rollOff + Math.sin(bumpT + 2.7) * bumpAmp, -0.09, 0.09); // RR
  r.wheelBump[3] = clamp(-pitchOff + rollOff + Math.sin(bumpT + 4.1) * bumpAmp, -0.09, 0.09); // RL

  // Gear & RPM calculation
  let g = 1;
  if (vFwd < -0.5) { r.gear = -1; r.rpm = clamp(Math.abs(vFwd) / 22, 0.16, 1.0); }
  else {
    const gears = car.gears;
    for (let i = 1; i < gears.length; i++) {
      if (vFwd >= gears[i-1]) g = i;
    }
    const lo = gears[g-1], hi = gears[Math.min(g, gears.length-1)] + (g === gears.length-1 ? 6 : 0);
    r.gear = g;
    const targetRpm = clamp(0.15 + ((vFwd - lo) / Math.max(1, hi - lo)) * 0.82 + r.throttle * 0.04, 0.14, 1.0);
    r.rpm = lerp(r.rpm, targetRpm, Math.min(1, dt * 11));
    if (r.isPlayer && r.gear !== r.lastGear && r.gear > r.lastGear && car.engine !== 'ev') {
      audio.playPop();
      spawnExhaustFlame(r, nfX, nfZ, nrX, nrZ, false);
    }
    r.lastGear = r.gear;
  }

  // Subtle curb rumble feedback
  if (r.isPlayer && onCurb && speed > 22) {
    state.camShake = Math.max(state.camShake, 0.11);
  }

  // Tire Skid Marks + Graduated Drift Smoke + Off-road Dust + Nitro Flames
  const rearX = r.pos[0] - nfX * 1.45;
  const rearZ = r.pos[2] - nfZ * 1.45;
  const brakeLock = r.brake > 0.78 && speed > 24 && (state.weather === 'rain' || r.offRoad);
  const skidActive = (r.slip > 0.20 || (inp.handbrake && speed > 9) || brakeLock) && speed > 7;
  const smokeInt = clamp(Math.max(r.slip, r.driftFactor * 0.85, brakeLock ? 0.55 : 0), 0, 1.2);
  const rl = [rearX - nrX * 0.82, r.pos[1] + 0.045, rearZ - nrZ * 0.82];
  const rr = [rearX + nrX * 0.82, r.pos[1] + 0.045, rearZ + nrZ * 0.82];
  if (skidActive && !r.offRoad) {
    if (r.skidPrevL) {
      skids.push({ a: r.skidPrevL, b: rl, life: clamp(0.6 + smokeInt * 0.4, 0.5, 1.0) });
      skids.push({ a: r.skidPrevR, b: rr, life: clamp(0.6 + smokeInt * 0.4, 0.5, 1.0) });
      if (skids.length > 520) { skids.shift(); skids.shift(); }
    }
    r.skidPrevL = rl; r.skidPrevR = rr;
    if (Math.random() < (r.isPlayer ? (0.45 + smokeInt * 0.5) : 0.4)) {
      const smokeCol = state.weather === 'rain' ? [0.76, 0.82, 0.90] : [0.92, 0.92, 0.95];
      for (const wp of [rl, rr]) {
        spawnParticle(
          [wp[0], wp[1]+0.22, wp[2]],
          [(Math.random()-0.5)*2, 0.9 + Math.random()*1.5, (Math.random()-0.5)*2],
          0.34 + smokeInt * 0.20, 1.9 + smokeInt * 0.8, 0.55 + smokeInt * 0.25,
          smokeCol[0], smokeCol[1], smokeCol[2],
          (state.weather === 'rain' ? 0.24 : 0.30) + smokeInt * 0.16
        );
      }
    }
  } else {
    r.skidPrevL = null; r.skidPrevR = null;
  }
  if (r.inShallowWater && speed > 5 && Math.random() < 0.85) {
    for (const wp of [rl, rr]) {
      spawnParticle(
        [wp[0], wp[1] + 0.30, wp[2]],
        [(Math.random() - 0.5) * 4.5, 2.2 + Math.random() * 2.8, (Math.random() - 0.5) * 4.5],
        0.52, 2.2, 0.55, 0.78, 0.92, 1.0, 0.58
      );
    }
  } else if (r.offRoad && speed > 9 && sp.dust && Math.random() < 0.65) {
    const dc = sp.dust;
    for (const wp of [rl, rr]) {
      spawnParticle(
        [wp[0], wp[1] + 0.25, wp[2]],
        [(Math.random() - 0.5) * 3.2, 1.4 + Math.random() * 2.2, (Math.random() - 0.5) * 3.2],
        0.52 + (surfType === 'mud' ? 0.14 : 0), 2.4, 0.72, dc[0], dc[1], dc[2], dc[3]
      );
    }
  }
  if (r.boostAmount > 0.15 && Math.random() < clamp(r.boostAmount * 1.1, 0, 1)) {
    spawnExhaustFlame(r, nfX, nfZ, nrX, nrZ, true);
  }

  // Track Progress & Lap Crossing Detection
  const N = TRACK.N;
  if (prevIdx > N * 0.8 && r.trackIdx < N * 0.2) {
    // Crossed Start/Finish forward!
    if (r.checkpointsHit >= 2 || state.mode === 'roam') {
      if (r.isPlayer && state.mode === 'race') {
        const lapT = state.raceTime - state.lapStartTime;
        state.lapStartTime = state.raceTime;
        if (lapT > 12 && lapT < state.bestLap) {
          state.bestLap = lapT;
          try {
            if (!bestSaved || lapT < parseFloat(bestSaved)) {
              bestSaved = String(lapT);
              localStorage.setItem('horizon6_best_lap', bestSaved);
            }
          } catch {}
        }
        if (r.lap >= state.totalLaps) {
          r.finished = true;
          r.finishTime = state.raceTime;
          finishRace();
        } else {
          r.lap++;
          r.checkpointsHit = 0;
          audio.playChime(880, 0.28);
          showBanner(r.lap === state.totalLaps ? 'FINAL LAP!' : `LAP ${r.lap} / ${state.totalLaps}`);
        }
      } else {
        r.lap++;
        r.checkpointsHit = 0;
      }
    }
  }
  // Checkpoints at 25%, 50%, 75%
  if (r.trackIdx >= N*0.24 && r.trackIdx <= N*0.32 && r.checkpointsHit === 0) r.checkpointsHit = 1;
  if (r.trackIdx >= N*0.48 && r.trackIdx <= N*0.56 && r.checkpointsHit === 1) r.checkpointsHit = 2;
  if (r.trackIdx >= N*0.72 && r.trackIdx <= N*0.80 && r.checkpointsHit === 2) {
    r.checkpointsHit = 3;
    if (r.isPlayer) audio.playChime(587, 0.14);
  }
  r.progress = (r.lap - 1) * TRACK.totalLen + surf2.node.s;
  // Detect wrong-way at start of lap
  if (r.isPlayer) {
    const align = dot3([nfX, 0, nfZ], surf2.node.fwd);
    document.getElementById('wrong-way').style.display = (align < -0.35 && speed > 5 && state.mode === 'race') ? 'block' : 'none';
  }
}

function spawnExhaustFlame(r, fx, fz, rx, rz, isNitro) {
  const car = CARS[r.carIdx];
  const hl = car.style.length * 0.5;
  const bx = r.pos[0] - fx * (hl + 0.08), bz = r.pos[2] - fz * (hl + 0.08), by = r.pos[1] + (car.style.gt3 ? 0.28 : 0.34);
  const col = isNitro ? [0.20, 0.85, 1.0] : [1.0, 0.58, 0.15];
  const tips = car.style.gt3 ? [-0.11, 0.11] : [-0.42, 0.42];
  for (const s of tips) {
    spawnParticle(
      [bx + rx*s, by, bz + rz*s],
      [-fx * (12 + Math.random()*6), (Math.random()-0.5)*0.6, -fz * (12 + Math.random()*6)],
      isNitro ? 0.34 : 0.24, -0.5, 0.16, col[0], col[1], col[2], 0.92
    );
  }
}

function resolveCarCollisions() {
  for (let i = 0; i < racers.length; i++) {
    for (let j = i+1; j < racers.length; j++) {
      const a = racers[i], b = racers[j];
      const dx = b.pos[0] - a.pos[0], dz = b.pos[2] - a.pos[2];
      const dist = Math.hypot(dx, dz);
      const minD = 3.1;
      if (dist > 0.01 && dist < minD) {
        const nx = dx / dist, nz = dz / dist;
        const pen = (minD - dist) * 0.5;
        a.pos[0] -= nx * pen; a.pos[2] -= nz * pen;
        b.pos[0] += nx * pen; b.pos[2] += nz * pen;
        const rvx = b.vx - a.vx, rvz = b.vz - a.vz;
        const vn = rvx * nx + rvz * nz;
        if (vn < 0) {
          const imp = -vn * 0.72;
          a.vx -= nx * imp; a.vz -= nz * imp;
          b.vx += nx * imp; b.vz += nz * imp;
          if (a.isPlayer || b.isPlayer) {
            state.camShake = Math.min(1, state.camShake + 0.35);
            audio.playPop();
          }
        }
      }
    }
  }
}

function updateSkillChain(dt) {
  if (!player) return;
  const speedKmh = Math.hypot(player.vx, player.vz) * 3.6;
  let earned = 0, label = '';
  if (player.slip > 0.26 && speedKmh > 40 && !player.offRoad) {
    earned = Math.round(player.slip * speedKmh * 2.1 * dt);
    label = player.slip > 0.65 ? 'ULTIMATE DRIFT' : (player.slip > 0.42 ? 'GREAT DRIFT' : 'DRIFT');
  } else if (player.boosting && speedKmh > 180) {
    earned = Math.round(speedKmh * 0.75 * dt);
    label = 'NITRO SURGE';
  } else if (speedKmh > 255 && !player.offRoad) {
    earned = Math.round(speedKmh * 0.45 * dt);
    label = 'HIGH SPEED';
  }
  const box = document.getElementById('skill-box');
  if (earned > 0) {
    state.skillPts += earned;
    state.skillLabel = label;
    state.skillMult = Math.min(5, 1 + Math.floor(state.skillPts / 1200));
    state.skillTimer = 2.1;
    if (state.skillPts >= 5) {
      box.classList.add('active');
      box.classList.remove('banked');
    }
  } else if (state.skillTimer > 0) {
    state.skillTimer -= dt;
    if (state.skillTimer <= 0 && state.skillPts > 0) {
      const bank = state.skillPts * state.skillMult;
      state.totalScore += bank;
      audio.playChime(784, 0.16);
      showBanner(`+${bank.toLocaleString()} PTS`);
      state.skillPts = 0; state.skillMult = 1;
      box.classList.remove('active');
      box.classList.add('banked');
    }
  }
  document.getElementById('skill-label').textContent = state.skillLabel;
  document.getElementById('skill-pts').textContent = state.skillPts.toLocaleString();
  document.getElementById('skill-mult').textContent = `×${state.skillMult}`;
  document.getElementById('skill-timer').style.width = `${clamp(state.skillTimer / 2.1, 0, 1) * 100}%`;
}

/* =====================================================================
   13. RENDER PIPELINE (SHADOWS + PBR + INSTANCING/LOD + POST-FX)
   ===================================================================== */
/* Photo sky + asphalt from Poly Haven "german_town_street" HDRI */
function photoTexture(uri, mip) {
  const t = { tex: gl.createTexture(), ready: false };
  const px = new Uint8Array([128, 128, 128, 255]);
  gl.activeTexture(gl.TEXTURE7);
  gl.bindTexture(gl.TEXTURE_2D, t.tex);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, px);
  const img = new Image();
  img.onload = () => {
    gl.activeTexture(gl.TEXTURE7);
    gl.bindTexture(gl.TEXTURE_2D, t.tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, mip ? gl.REPEAT : gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mip ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR);
    if (mip) gl.generateMipmap(gl.TEXTURE_2D);
    if (mip && anisoExt) gl.texParameterf(gl.TEXTURE_2D, anisoExt.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(GFX_PRESETS[gfxQuality].aniso, maxAniso));
    gl.activeTexture(gl.TEXTURE0);
    t.ready = true;
  };
  img.src = uri;
  gl.activeTexture(gl.TEXTURE0);
  return t;
}
const PHOTO_SKY = photoTexture('img/photo-sky.jpg', false);
const PHOTO_ASPHALT = photoTexture('img/photo-asphalt.jpg', true);

/* =====================================================================
   13a. REAL POLY HAVEN HDRI SKIES + STREAMED .PMESH 3D MODEL CHUNKS
   - Loads ./assets/hdris/{day,golden,dawn}_sky.jpg (falls back to PHOTO_SKY)
   - Streams 13 real CC0 Poly Haven 3D models (HI/LO .pmesh binaries)
   - Frustum-culled spatial chunk grid (280m x 280m) + per-chunk LOD
   ===================================================================== */
const PHOTO_HDRIS = { day: null, golden: null, dawn: null };
const PH_MODEL_META = {
  rock_07:                  { rough: 0.86, metal: 0.0, foliage: 0.0, shadow: true  },
  rock_moss_set_01:         { rough: 0.84, metal: 0.0, foliage: 0.0, shadow: true  },
  boulder_01:               { rough: 0.85, metal: 0.0, foliage: 0.0, shadow: true  },
  shrub_02:                 { rough: 0.78, metal: 0.0, foliage: 1.0, shadow: true  },
  shrub_03:                 { rough: 0.80, metal: 0.0, foliage: 1.0, shadow: false },
  fern_02:                  { rough: 0.74, metal: 0.0, foliage: 1.0, shadow: false },
  grass_medium_02:          { rough: 0.82, metal: 0.0, foliage: 1.0, shadow: false },
  tree_stump_01:            { rough: 0.88, metal: 0.0, foliage: 0.0, shadow: true  },
  dead_tree_trunk:          { rough: 0.90, metal: 0.0, foliage: 0.0, shadow: true  },
  concrete_road_barrier_02: { rough: 0.82, metal: 0.0, foliage: 0.0, shadow: true  },
  street_lamp_02:           { rough: 0.36, metal: 0.65, foliage: 0.0, shadow: true },
  utility_box_01:           { rough: 0.44, metal: 0.38, foliage: 0.0, shadow: true },
  Barrel_01:                { rough: 0.42, metal: 0.55, foliage: 0.0, shadow: true }
};
let PH_LOD_SCALE = 1.0; // shrinks the close-up detail range on weaker devices
const PH_MODELS = {
  manifest: null,
  parts: {},        // group slug -> [asset keys] for models made of several materials
  partsWanted: {},  // group slug -> number of parts listed in the manifest
  assets: {},       // slug -> { hi, lo, diffTex, nrmTex, hasDiff, hasNrm, meta, ready, posBuf, rotBuf, posArr, rotArr }
  hdrisLoaded: 0,
  totalTrisLoaded: 0,
  activeDraws: 0
};

function loadExternalTexture(url, mip = true) {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const tex = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, mip ? gl.REPEAT : gl.REPEAT);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, mip ? gl.REPEAT : gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mip ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR);
      if (mip) gl.generateMipmap(gl.TEXTURE_2D);
      if (anisoExt) {
        const lvl = Math.min((GFX_PRESETS[gfxQuality] || GFX_PRESETS.ultra).aniso, maxAniso);
        gl.texParameterf(gl.TEXTURE_2D, anisoExt.TEXTURE_MAX_ANISOTROPY_EXT, lvl);
      }
      resolve({ tex, ready: true, w: img.naturalWidth, h: img.naturalHeight });
    };
    img.onerror = () => resolve(null);
    img.src = url;
  });
}

function parsePMesh(buffer) {
  if (!buffer || buffer.byteLength < 16) return null;
  const hdr = new Uint32Array(buffer, 0, 4);
  if (hdr[0] !== 0x48534D50 || hdr[1] !== 1) return null;
  const vertCount = hdr[2];
  if (buffer.byteLength < 16 + vertCount * 32) return null;
  const floats = new Float32Array(buffer, 16, vertCount * 8);
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, floats, gl.STATIC_DRAW);
  return { buf, count: vertCount };
}

async function loadPolyHavenOpenWorldAssets() {
  if (location.protocol === 'file:') return;

  // 1) Real Poly Haven Equirectangular HDRI Sky Maps (day, golden, dawn)
  try {
    const hResp = await fetch('./assets/hdris/hdris.manifest.json', { cache: 'no-store' });
    if (hResp.ok) {
      const hJson = await hResp.json();
      const map = (hJson && hJson.hdris) || {};
      for (const todKey of ['day', 'golden', 'dawn']) {
        if (!map[todKey] || !map[todKey].skyTex) continue;
        const loaded = await loadExternalTexture(map[todKey].skyTex, false);
        if (loaded) {
          PHOTO_HDRIS[todKey] = loaded;
          PH_MODELS.hdrisLoaded++;
        }
      }
    }
  } catch {}

  // 2) Real Poly Haven 3D Models (.pmesh HI/LO + diffuse/normal JPGs)
  try {
    const mResp = await fetch('./assets/models/web/web_models.manifest.json', { cache: 'no-store' });
    if (!mResp.ok) return;
    const manifest = await mResp.json();
    const models = (manifest && manifest.models) || {};
    PH_MODELS.manifest = manifest;
    const slugs = Object.keys(models);
    OPEN_WORLD.streamStats.modelsTotal = slugs.length;
    for (const k of slugs) { const g = models[k].of || k; PH_MODELS.partsWanted[g] = (PH_MODELS.partsWanted[g] || 0) + 1; }

    // Stream models in gentle batches of 3 to avoid saturating HTTP/1.1 connection pools
    for (let bi = 0; bi < slugs.length; bi += 3) {
      const batch = slugs.slice(bi, bi + 3);
      await Promise.all(batch.map(async (slug) => {
        const cfg = models[slug];
        try {
          const grab = async (url) => {
            const r = await fetch(url);
            if (!r.ok) return null;
            let buf = await r.arrayBuffer();
            const b = new Uint8Array(buf, 0, Math.min(2, buf.byteLength));
            if (b[0] === 0x1f && b[1] === 0x8b) buf = await new Response(new Blob([buf]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
            return buf;
          };
          const [hiBuf, loBuf, diff, nrm] = await Promise.all([
            grab(cfg.hi),
            grab(cfg.lo),
            cfg.diffuse ? loadExternalTexture(cfg.diffuse, true) : null,
            cfg.normal ? loadExternalTexture(cfg.normal, true) : null
          ]);
          const hi = parsePMesh(hiBuf);
          const lo = parsePMesh(loBuf);
          if (!hi || !lo) return;
          const maxInst = 256;
          PH_MODELS.assets[slug] = {
            hi, lo,
            diffTex: diff ? diff.tex : TEX_WHITE,
            nrmTex: nrm ? nrm.tex : TEX_WHITE,
            hasDiff: !!diff,
            hasNrm: !!nrm,
            meta: Object.assign({ rough: 0.8, metal: 0.0, foliage: 0.0, shadow: true }, PH_MODEL_META[slug] || {}, cfg.meta || {}),
            ready: true,
            posBuf: gl.createBuffer(),
            rotBuf: gl.createBuffer(),
            posArr: new Float32Array(maxInst * 4),
            rotArr: new Float32Array(maxInst * 4),
            maxInst
          };
          const grp = cfg.of || slug;
          (PH_MODELS.parts[grp] = PH_MODELS.parts[grp] || []).push(slug);
          OPEN_WORLD.streamStats.modelsLoaded++;
          PH_MODELS.totalTrisLoaded += (cfg.hiTris || 0);
        } catch {}
      }));
    }
    renderMaterialPanel();
  } catch {}
}

// true once every part of a multi-material Poly Haven model has streamed in
function phGroupReady(group) {
  const want = PH_MODELS.partsWanted[group];
  return !!want && !!PH_MODELS.parts[group] && PH_MODELS.parts[group].length === want;
}
// code-built props that a Poly Haven model replaces once it has loaded
const PH_REPLACES = { pine: ['ph_tree_fir', 'ph_tree_pine'], sakura: ['ph_tree_sakura'], house: ['ph_house'] };
function drawPolyHavenChunks(planes, camPos, maxDist, prog, isShadow) {
  if (!instExt || OPEN_WORLD.streamStats.modelsLoaded === 0) return;
  const activeRad = maxDist + OW_CHUNK_SIZE * 0.72;
  const activeRad2 = activeRad * activeRad;
  const lodSwitch2 = (isShadow ? 0 : Math.min(230, maxDist * 0.42)) ** 2;

  const batched = {}; // slug -> { hi: [], lo: [] }
  let activeChunks = 0;

  for (const ch of OPEN_WORLD.chunks.values()) {
    const dx = ch.cx - camPos[0], dz = ch.cz - camPos[2];
    const d2 = dx * dx + dz * dz;
    if (d2 > activeRad2) continue;
    if (!sphereInFrustum(planes, ch.cx, 18, ch.cz, OW_CHUNK_SIZE * 0.78)) continue;
    activeChunks++;
    for (const group in ch.models) {
      const keys = PH_MODELS.parts[group];
      if (!keys) continue;
      if (keys.length > 1 && !phGroupReady(group)) continue;
      const src = ch.models[group];
      for (const slug of keys) {
        const a = PH_MODELS.assets[slug];
        if (!a || !a.ready) continue;
        if (isShadow && !a.meta.shadow) continue;
        if (!batched[slug]) batched[slug] = { hi: [], lo: [] };
        const bt = batched[slug];
        const lod2 = isShadow ? 0 : (a.meta.lodDist ? a.meta.lodDist * a.meta.lodDist * PH_LOD_SCALE * PH_LOD_SCALE : lodSwitch2);
        const far = a.meta.maxDist ? Math.min(maxDist, a.meta.maxDist) : maxDist;
        const far2 = far * far;
        for (let i = 0; i < src.length; i += 8) {
          const px = src[i], py = src[i+1], pz = src[i+2];
          const pd2 = (px - camPos[0]) * (px - camPos[0]) + (pz - camPos[2]) * (pz - camPos[2]);
          if (pd2 > far2) continue;
          (pd2 > lod2 ? bt.lo : bt.hi).push(px, py, pz, src[i+3], src[i+4], src[i+5], src[i+6], src[i+7]);
        }
      }
    }
  }
  if (!isShadow) {
    OPEN_WORLD.streamStats.activeChunks = activeChunks;
    PH_MODELS.activeDraws = 0;
  }

  const aPos = gl.getAttribLocation(prog, 'aPos');
  const aNorm = isShadow ? -1 : gl.getAttribLocation(prog, 'aNorm');
  const aUV = gl.getAttribLocation(prog, 'aUV');
  const aInstPos = gl.getAttribLocation(prog, 'aInstPos');
  const uAlphaCutLoc = gl.getUniformLocation(prog, 'uAlphaCut');
  const uShadowDiff = isShadow ? gl.getUniformLocation(prog, 'uDiff') : null;
  const aInstRot = gl.getAttribLocation(prog, 'aInstRot');

  for (const slug in batched) {
    const a = PH_MODELS.assets[slug];
    if (uAlphaCutLoc) gl.uniform1f(uAlphaCutLoc, a.meta.alpha ? 1.0 : 0.0);
    if (isShadow) {
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, a.diffTex);
      if (uShadowDiff) gl.uniform1i(uShadowDiff, 0);
    }
    if (!isShadow) {
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, a.diffTex);
      gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, a.nrmTex);
      const u = (n) => gl.getUniformLocation(prog, n);
      if (u('uDiff')) gl.uniform1i(u('uDiff'), 0);
      if (u('uNrm')) gl.uniform1i(u('uNrm'), 1);
      if (u('uRoughness')) gl.uniform1f(u('uRoughness'), a.meta.rough);
      if (u('uMetallic')) gl.uniform1f(u('uMetallic'), a.meta.metal);
      if (u('uIsFoliage')) gl.uniform1f(u('uIsFoliage'), a.meta.foliage);
      if (u('uHasDiff')) gl.uniform1f(u('uHasDiff'), a.hasDiff ? 1.0 : 0.0);
      if (u('uHasNrm')) gl.uniform1f(u('uHasNrm'), a.hasNrm ? 1.0 : 0.0);
    }

    for (const [arr, mesh] of [[batched[slug].hi, a.hi], [batched[slug].lo, a.lo]]) {
      const count = Math.floor(arr.length / 8);
      if (count === 0 || mesh.count === 0) continue;
      if (count > a.maxInst) {
        a.maxInst = count + 64;
        a.posArr = new Float32Array(a.maxInst * 4);
        a.rotArr = new Float32Array(a.maxInst * 4);
      }
      for (let i = 0; i < count; i++) {
        const s = i * 8, d = i * 4;
        a.posArr[d]   = arr[s];   a.posArr[d+1] = arr[s+1]; a.posArr[d+2] = arr[s+2]; a.posArr[d+3] = arr[s+3];
        a.rotArr[d]   = arr[s+4]; a.rotArr[d+1] = arr[s+5]; a.rotArr[d+2] = arr[s+6]; a.rotArr[d+3] = arr[s+7];
      }
      gl.bindBuffer(gl.ARRAY_BUFFER, mesh.buf);
      gl.enableVertexAttribArray(aPos);
      gl.vertexAttribPointer(aPos, 3, gl.FLOAT, false, 32, 0);
      if (aNorm >= 0) { gl.enableVertexAttribArray(aNorm); gl.vertexAttribPointer(aNorm, 3, gl.FLOAT, false, 32, 12); }
      if (aUV >= 0)   { gl.enableVertexAttribArray(aUV);   gl.vertexAttribPointer(aUV, 2, gl.FLOAT, false, 32, 24); }

      gl.bindBuffer(gl.ARRAY_BUFFER, a.posBuf);
      gl.bufferData(gl.ARRAY_BUFFER, a.posArr.subarray(0, count * 4), gl.DYNAMIC_DRAW);
      gl.enableVertexAttribArray(aInstPos);
      gl.vertexAttribPointer(aInstPos, 4, gl.FLOAT, false, 16, 0);
      instExt.vertexAttribDivisorANGLE(aInstPos, 1);

      gl.bindBuffer(gl.ARRAY_BUFFER, a.rotBuf);
      gl.bufferData(gl.ARRAY_BUFFER, a.rotArr.subarray(0, count * 4), gl.DYNAMIC_DRAW);
      gl.enableVertexAttribArray(aInstRot);
      gl.vertexAttribPointer(aInstRot, 4, gl.FLOAT, false, 16, 0);
      instExt.vertexAttribDivisorANGLE(aInstRot, 1);

      instExt.drawArraysInstancedANGLE(gl.TRIANGLES, 0, mesh.count, count);

      instExt.vertexAttribDivisorANGLE(aInstPos, 0);
      instExt.vertexAttribDivisorANGLE(aInstRot, 0);
      gl.disableVertexAttribArray(aInstPos);
      gl.disableVertexAttribArray(aInstRot);
      if (!isShadow) PH_MODELS.activeDraws += count;
    }
  }
  gl.activeTexture(gl.TEXTURE0);
}

/* =====================================================================
   13b. POLY HAVEN 4K / 8K PBR MATERIAL PIPELINE & VALIDATOR
   - No fake URLs; no assumptions that textures are pre-downloaded.
   - Albedo decoded sRGB -> Linear in shader; Normal/Roughness/AO/Height stay Linear.
   - Packs Roughness (R), AO (G), Height/Disp (B), Metallic (A) into 1 linear Mask texture.
   - Supports ./assets/materials.config.json, ./assets/materials.manifest.json,
     HTTP directory probing, AND direct local folder import (webkitdirectory).
   ===================================================================== */
const DEFAULT_MATERIAL_CONFIG = {
  schemaVersion: 1,
  basePath: './assets/textures',
  resolutionPriority: ['8k', '4k', '2k', '1k'],
  materials: {
    asphalt: {
      label: 'Road Asphalt (Track Tarmac)', priority: 1,
      polyHavenSlug: 'asphalt_track', polyHavenUrl: 'https://polyhaven.com/a/asphalt_track',
      altSlugs: ['worn_asphalt', 'asphalt_02', 'asphalt_pit_lane'],
      folder: 'asphalt', worldScale: 0.22, triplanar: false, triplanarSharpness: 4.0,
      normalStrength: 0.65, parallaxScale: 0.018, aoStrength: 0.78, wetResponse: 1.0
    },
    grass: {
      label: 'Grass & Verges', priority: 2,
      polyHavenSlug: 'leafy_grass', polyHavenUrl: 'https://polyhaven.com/a/leafy_grass',
      altSlugs: ['grass_ground', 'sparse_grass', 'forrest_ground_01'],
      folder: 'grass', worldScale: 0.14, triplanar: true, triplanarSharpness: 4.0,
      normalStrength: 0.75, parallaxScale: 0.012, aoStrength: 0.85, wetResponse: 0.48
    },
    terrain: {
      label: 'Mountain Terrain & Soil', priority: 3,
      polyHavenSlug: 'rocky_terrain_02', polyHavenUrl: 'https://polyhaven.com/a/rocky_terrain_02',
      altSlugs: ['rocky_terrain', 'rocky_trail', 'forrest_ground_03'],
      folder: 'terrain', worldScale: 0.065, triplanar: true, triplanarSharpness: 4.5,
      normalStrength: 0.85, parallaxScale: 0.015, aoStrength: 0.88, wetResponse: 0.42
    },
    rock: {
      label: 'Rocks, Cliffs & Mt. Fuji', priority: 4,
      polyHavenSlug: 'mossy_rock', polyHavenUrl: 'https://polyhaven.com/a/mossy_rock',
      altSlugs: ['cliff_side', 'dry_riverbed_rock'],
      folder: 'rock', worldScale: 0.085, triplanar: true, triplanarSharpness: 5.5,
      normalStrength: 0.92, parallaxScale: 0.014, aoStrength: 0.90, wetResponse: 0.55
    },
    concrete: {
      label: 'Concrete (Bridges, Barriers, Grandstands)', priority: 5,
      polyHavenSlug: 'concrete_wall_008', polyHavenUrl: 'https://polyhaven.com/a/concrete_wall_008',
      altSlugs: ['concrete_panels', 'concrete'],
      folder: 'concrete', worldScale: 0.16, triplanar: true, triplanarSharpness: 5.0,
      normalStrength: 0.72, parallaxScale: 0.012, aoStrength: 0.86, wetResponse: 0.62
    },
    wood: {
      label: 'Wood (Torii Gates, Timber, Bark)', priority: 6,
      polyHavenSlug: 'rough_wood', polyHavenUrl: 'https://polyhaven.com/a/rough_wood',
      altSlugs: ['dark_wooden_planks', 'wood_planks_grey'],
      folder: 'wood', worldScale: 0.32, triplanar: true, triplanarSharpness: 4.8,
      normalStrength: 0.78, parallaxScale: 0.010, aoStrength: 0.84, wetResponse: 0.50
    }
  }
};

const PBR_MAT_KEYS = ['asphalt', 'grass', 'terrain', 'rock', 'concrete', 'wood'];
const PBR_STATE = {
  config: DEFAULT_MATERIAL_CONFIG,
  configSource: 'embedded-default',
  wetOverride: -1, // -1 = AUTO (follows weather), 0..1 = manual slider
  slots: {}
};

function makeEmptyPbrSlot(key, cfg) {
  return {
    key, cfg,
    ready: false,
    albedoTex: null,
    normalTex: null,
    maskTex: null,
    vramBytes: 0,
    resolution: null,
    maps: {
      albedo: { status: 'missing', colorSpace: 'sRGB', w: 0, h: 0, file: '' },
      normal: { status: 'missing', colorSpace: 'linear (OpenGL +Y)', w: 0, h: 0, file: '' },
      roughness: { status: 'missing', colorSpace: 'linear', w: 0, h: 0, file: '' },
      ao: { status: 'missing', colorSpace: 'linear', w: 0, h: 0, file: '' },
      height: { status: 'missing', colorSpace: 'linear', w: 0, h: 0, file: '' },
      arm: { status: 'missing', colorSpace: 'linear (ARM)', w: 0, h: 0, file: '' }
    },
    warnings: []
  };
}
for (const k of PBR_MAT_KEYS) {
  PBR_STATE.slots[k] = makeEmptyPbrSlot(k, DEFAULT_MATERIAL_CONFIG.materials[k]);
}

function isPOT(n) { return n > 0 && (n & (n - 1)) === 0; }
function nearestPOT(n, maxSz) {
  let p = 1;
  while (p * 2 <= Math.min(n, maxSz)) p *= 2;
  return Math.max(1, p);
}

// Convert any loaded Image to a POT canvas clamped to gl.MAX_TEXTURE_SIZE
function normalizeImageToCanvas(img, warnings, label) {
  let w = img.naturalWidth || img.width;
  let h = img.naturalHeight || img.height;
  let tw = w, th = h;
  if (tw > maxTexSize || th > maxTexSize) {
    const s = maxTexSize / Math.max(tw, th);
    tw = Math.floor(tw * s);
    th = Math.floor(th * s);
    warnings.push(`${label}: downscaled ${w}×${h} → ${tw}×${th} (GPU MAX_TEXTURE_SIZE=${maxTexSize})`);
  }
  if (!isPOT(tw) || !isPOT(th)) {
    const pw = nearestPOT(tw, maxTexSize), ph = nearestPOT(th, maxTexSize);
    warnings.push(`${label}: non-POT ${tw}×${th} resampled → ${pw}×${ph} for WebGL1 mipmaps`);
    tw = pw; th = ph;
  }
  const c = document.createElement('canvas');
  c.width = tw; c.height = th;
  const ctx = c.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(img, 0, 0, tw, th);
  return { canvas: c, ctx, w: tw, h: th };
}

function uploadPbrTex2D(canvasEl) {
  const tex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, canvasEl);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.REPEAT);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  if (anisoExt) {
    const lvl = Math.min(GFX_PRESETS[gfxQuality].aniso, maxAniso);
    gl.texParameterf(gl.TEXTURE_2D, anisoExt.TEXTURE_MAX_ANISOTROPY_EXT, lvl);
  }
  gl.generateMipmap(gl.TEXTURE_2D);
  return tex;
}

// Create neutral OpenGL normal map (128,128,255) when normal map is missing
function makeFlatNormalCanvas() {
  const c = document.createElement('canvas'); c.width = 4; c.height = 4;
  const ctx = c.getContext('2d');
  ctx.fillStyle = 'rgb(128,128,255)'; ctx.fillRect(0, 0, 4, 4);
  return c;
}

// Pack Linear Roughness (R), AO (G), Height/Disp (B), Metallic (A) into 1 RGBA mask texture
function buildPackedMaskCanvas(roughC, aoC, heightC, armC, targetW, targetH) {
  const w = Math.max(4, targetW), h = Math.max(4, targetH);
  const out = document.createElement('canvas'); out.width = w; out.height = h;
  const octx = out.getContext('2d');
  const od = octx.createImageData(w, h);
  const samplePixels = (src) => {
    if (!src) return null;
    if (src.w === w && src.h === h) return src.ctx.getImageData(0, 0, w, h).data;
    const tmp = document.createElement('canvas'); tmp.width = w; tmp.height = h;
    const tc = tmp.getContext('2d', { willReadFrequently: true });
    tc.drawImage(src.canvas, 0, 0, w, h);
    return tc.getImageData(0, 0, w, h).data;
  };
  const rD = samplePixels(roughC);
  const aD = samplePixels(aoC);
  const hD = samplePixels(heightC);
  const mD = samplePixels(armC); // Poly Haven ARM: R=AO, G=Roughness, B=Metallic
  const d = od.data;
  for (let i = 0; i < w * h * 4; i += 4) {
    d[i]     = rD ? rD[i] : (mD ? mD[i + 1] : 185); // R = Roughness (Linear)
    d[i + 1] = aD ? aD[i] : (mD ? mD[i]     : 255); // G = AO (Linear)
    d[i + 2] = hD ? hD[i] : 128;                    // B = Height/Disp (Linear)
    d[i + 3] = mD ? mD[i + 2] : 0;                  // A = Metallic (Linear)
  }
  octx.putImageData(od, 0, 0);
  return { canvas: out, w, h };
}

function loadImageSrc(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load ${src}`));
    img.src = src;
  });
}

async function applyMaterialMapSources(slotKey, mapFiles, sourceDesc) {
  const slot = PBR_STATE.slots[slotKey];
  if (!slot) return;
  slot.warnings = [];
  for (const mk of Object.keys(slot.maps)) {
    slot.maps[mk].status = 'missing'; slot.maps[mk].w = 0; slot.maps[mk].h = 0; slot.maps[mk].file = '';
  }

  const decoded = {};
  for (const mk of ['albedo', 'normal', 'roughness', 'ao', 'height', 'arm']) {
    const entry = mapFiles[mk];
    if (!entry) continue;
    const isBlob = entry instanceof File;
    const srcName = isBlob ? entry.name : String(entry);
    if (mk === 'normal' && /nor_dx|normal_dx/i.test(srcName)) {
      slot.warnings.push(`Skipped DirectX normal "${srcName}". WebGL requires OpenGL (+Y) "nor_gl"!`);
      slot.maps.normal.status = 'warn';
      slot.maps.normal.file = srcName;
      continue;
    }
    const url = isBlob ? URL.createObjectURL(entry) : entry;
    try {
      const img = await loadImageSrc(url);
      const norm = normalizeImageToCanvas(img, slot.warnings, mk);
      decoded[mk] = norm;
      slot.maps[mk].status = 'loaded';
      slot.maps[mk].w = norm.w;
      slot.maps[mk].h = norm.h;
      slot.maps[mk].file = srcName;
    } catch (e) {
      slot.maps[mk].status = 'error';
      slot.maps[mk].file = srcName;
      slot.warnings.push(`${mk}: ${e.message}`);
    } finally {
      if (isBlob) URL.revokeObjectURL(url);
    }
  }

  if (!decoded.albedo && !decoded.normal && !decoded.roughness && !decoded.arm) {
    slot.ready = false;
    renderMaterialPanel();
    return;
  }

  // Delete previous GPU textures for this slot cleanly
  if (slot.albedoTex) gl.deleteTexture(slot.albedoTex);
  if (slot.normalTex) gl.deleteTexture(slot.normalTex);
  if (slot.maskTex) gl.deleteTexture(slot.maskTex);

  // Pick mask packing size (match highest loaded roughness/ao/height/arm map, capped nicely to albedo)
  const maskCandidates = [decoded.roughness, decoded.ao, decoded.height, decoded.arm].filter(Boolean);
  const mw = maskCandidates.length ? Math.max(...maskCandidates.map(m => m.w)) : (decoded.albedo ? Math.min(decoded.albedo.w, 1024) : 4);
  const mh = maskCandidates.length ? Math.max(...maskCandidates.map(m => m.h)) : (decoded.albedo ? Math.min(decoded.albedo.h, 1024) : 4);

  const albCanvas = decoded.albedo ? decoded.albedo.canvas : (() => {
    const c = document.createElement('canvas'); c.width = 4; c.height = 4;
    const x = c.getContext('2d'); x.fillStyle = '#808080'; x.fillRect(0, 0, 4, 4); return c;
  })();
  const nrmCanvas = decoded.normal ? decoded.normal.canvas : makeFlatNormalCanvas();
  const maskPacked = buildPackedMaskCanvas(decoded.roughness, decoded.ao, decoded.height, decoded.arm, mw, mh);

  slot.albedoTex = uploadPbrTex2D(albCanvas);
  slot.normalTex = uploadPbrTex2D(nrmCanvas);
  slot.maskTex = uploadPbrTex2D(maskPacked.canvas);
  slot.resolution = decoded.albedo ? `${decoded.albedo.w}×${decoded.albedo.h}` : `${mw}×${mh}`;
  const est = (albCanvas.width * albCanvas.height * 4) + (nrmCanvas.width * nrmCanvas.height * 4) + (mw * mh * 4);
  slot.vramBytes = Math.round(est * 1.3333); // include mipmap pyramid
  slot.ready = true;
  if (sourceDesc) slot.warnings = slot.warnings.filter(Boolean);
  renderMaterialPanel();
}

function classifyTextureFilename(name) {
  const n = name.toLowerCase();
  if (/nor_dx|normal_dx/.test(n)) return 'normal'; // flagged & warned inside loader
  if (/(?:^|[_/-])(arm|orm)(?:[_.-])/.test(n)) return 'arm';
  if (/(?:^|[_/-])(nor_gl|normal_gl|normal|nrm)(?:[_.-])/.test(n)) return 'normal';
  if (/(?:^|[_/-])(diff|albedo|basecolor|color)(?:[_.-])/.test(n)) return 'albedo';
  if (/(?:^|[_/-])(ao|ambient[_-]?occlusion)(?:[_.-])/.test(n)) return 'ao';
  if (/(?:^|[_/-])(disp|displacement|height|bump)(?:[_.-])/.test(n)) return 'height';
  if (/(?:^|[_/-])(rough|roughness)(?:[_.-])/.test(n)) return 'roughness';
  return null;
}

function resRankFromName(name) {
  const n = name.toLowerCase();
  const pref = GFX_PRESETS[gfxQuality].texResPref || ['8k', '4k', '2k', '1k'];
  for (let i = 0; i < pref.length; i++) {
    if (n.includes(`_${pref[i]}`) || n.includes(`-${pref[i]}`) || n.includes(`/${pref[i]}`)) return i;
  }
  return pref.length + 1;
}

async function importTextureFolderFiles(fileList) {
  const files = Array.from(fileList || []).filter(f => /\.(png|jpe?g|webp)$/i.test(f.name));
  if (!files.length) { showBanner('NO IMAGE FILES FOUND'); return; }
  const grouped = {};
  for (const k of PBR_MAT_KEYS) grouped[k] = [];
  for (const f of files) {
    const rel = (f.webkitRelativePath || f.name).toLowerCase();
    let slot = null;
    for (const k of PBR_MAT_KEYS) {
      const slug = (PBR_STATE.config.materials[k]?.polyHavenSlug || '').toLowerCase();
      if (rel.includes(`/${k}/`) || rel.startsWith(`${k}/`) || (slug && f.name.toLowerCase().includes(slug))) {
        slot = k; break;
      }
      if (/asphalt|tarmac/.test(rel)) slot = 'asphalt';
      else if (/grass|meadow/.test(rel)) slot = 'grass';
      else if (/terrain|trail|soil|dirt/.test(rel)) slot = 'terrain';
      else if (/rock|cliff|boulder|stone/.test(rel)) slot = 'rock';
      else if (/concrete|cement/.test(rel)) slot = 'concrete';
      else if (/wood|plank|timber|bark/.test(rel)) slot = 'wood';
    }
    if (slot && grouped[slot]) grouped[slot].push(f);
  }
  let loadedCount = 0;
  for (const k of PBR_MAT_KEYS) {
    if (!grouped[k].length) continue;
    grouped[k].sort((a, b) => resRankFromName(a.name) - resRankFromName(b.name));
    const mapFiles = {};
    for (const f of grouped[k]) {
      const mk = classifyTextureFilename(f.name);
      if (mk && !mapFiles[mk]) mapFiles[mk] = f;
    }
    if (Object.keys(mapFiles).length) {
      await applyMaterialMapSources(k, mapFiles, 'folder-import');
      if (PBR_STATE.slots[k].ready) loadedCount++;
    }
  }
  showBanner(loadedCount ? `LOADED ${loadedCount} PBR MATERIAL SETS` : 'NO MATCHING PBR MAPS');
}

async function scanLocalAssetsHTTP() {
  if (location.protocol === 'file:') {
    showBanner('USE "IMPORT FOLDER" ON FILE://');
    return;
  }
  const base = (PBR_STATE.config.basePath || './assets/textures').replace(/\/$/, '');
  const resList = GFX_PRESETS[gfxQuality].texResPref || ['8k', '4k', '2k', '1k'];
  let loadedCount = 0;
  for (const k of PBR_MAT_KEYS) {
    const mc = PBR_STATE.config.materials[k];
    if (!mc || !mc.maps) continue;
    const mapFiles = {};
    for (const mk of Object.keys(mc.maps)) {
      const templates = mc.maps[mk] || [];
      outer: for (const res of resList) {
        for (const tpl of templates) {
          const url = `${base}/${mc.folder}/${tpl.replace('{res}', res)}`;
          try {
            const resp = await fetch(url, { method: 'HEAD' });
            if (resp.ok) { mapFiles[mk] = url; break outer; }
          } catch {}
        }
      }
    }
    if (Object.keys(mapFiles).length) {
      await applyMaterialMapSources(k, mapFiles, 'http-scan');
      if (PBR_STATE.slots[k].ready) loadedCount++;
    }
  }
  showBanner(loadedCount ? `LOADED ${loadedCount} PBR MATERIAL SETS` : 'NO TEXTURES FOUND IN ./assets/textures');
  renderMaterialPanel();
}

async function loadMaterialConfigAndManifest() {
  if (location.protocol === 'file:') {
    renderMaterialPanel();
    return;
  }
  try {
    const resp = await fetch('./assets/materials.config.json', { cache: 'no-store' });
    if (resp.ok) {
      const json = await resp.json();
      if (json && json.materials) {
        PBR_STATE.config = json;
        PBR_STATE.configSource = './assets/materials.config.json';
        for (const k of PBR_MAT_KEYS) {
          if (json.materials[k]) PBR_STATE.slots[k].cfg = json.materials[k];
        }
      }
    }
  } catch {}
  try {
    const mResp = await fetch('./assets/materials.manifest.json', { cache: 'no-store' });
    if (mResp.ok) {
      const manifest = await mResp.json();
      const mats = (manifest && manifest.materials) || {};
      for (const k of PBR_MAT_KEYS) {
        if (mats[k] && Object.keys(mats[k]).some(x => x !== 'warnings')) {
          await applyMaterialMapSources(k, mats[k], 'manifest');
        }
      }
    }
  } catch {}
  renderMaterialPanel();
}

function updatePbrAnisotropy() {
  if (!anisoExt) return;
  const lvl = Math.min(GFX_PRESETS[gfxQuality].aniso, maxAniso);
  for (const k of PBR_MAT_KEYS) {
    const s = PBR_STATE.slots[k];
    for (const tex of [s.albedoTex, s.normalTex, s.maskTex]) {
      if (!tex) continue;
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texParameterf(gl.TEXTURE_2D, anisoExt.TEXTURE_MAX_ANISOTROPY_EXT, lvl);
    }
  }
  if (PHOTO_ASPHALT.ready) {
    gl.bindTexture(gl.TEXTURE_2D, PHOTO_ASPHALT.tex);
    gl.texParameterf(gl.TEXTURE_2D, anisoExt.TEXTURE_MAX_ANISOTROPY_EXT, lvl);
  }
}

function bindPbrMaterial(prog, primaryKey, secondaryKey = null) {
  if (!GFX_CAPS.multiMat) return;
  const u = (n) => gl.getUniformLocation(prog, n);
  const gfx = GFX_PRESETS[gfxQuality] || GFX_PRESETS.ultra;
  const p = PBR_STATE.slots[primaryKey];
  const s = secondaryKey ? PBR_STATE.slots[secondaryKey] : null;
  const pOn = !!(p && p.ready);
  const sOn = !!(s && s.ready);

  if (u('uPbrOn')) gl.uniform1f(u('uPbrOn'), pOn ? 1.0 : 0.0);
  if (u('uPbr2On')) gl.uniform1f(u('uPbr2On'), sOn ? 1.0 : 0.0);
  if (u('uUseTriplanar')) gl.uniform1f(u('uUseTriplanar'), (gfx.triplanar && p && p.cfg.triplanar) ? 1.0 : 0.0);
  if (u('uUseParallax')) gl.uniform1f(u('uUseParallax'), gfx.parallax ? 1.0 : 0.0);

  if (pOn) {
    gl.activeTexture(gl.TEXTURE8);  gl.bindTexture(gl.TEXTURE_2D, p.albedoTex);
    gl.activeTexture(gl.TEXTURE9);  gl.bindTexture(gl.TEXTURE_2D, p.normalTex);
    gl.activeTexture(gl.TEXTURE10); gl.bindTexture(gl.TEXTURE_2D, p.maskTex);
    if (u('uPbrAlb')) gl.uniform1i(u('uPbrAlb'), 8);
    if (u('uPbrNrm')) gl.uniform1i(u('uPbrNrm'), 9);
    if (u('uPbrMask')) gl.uniform1i(u('uPbrMask'), 10);
    if (u('uPbrScale')) gl.uniform1f(u('uPbrScale'), p.cfg.worldScale || 0.16);
    if (u('uPbrNrmStr')) gl.uniform1f(u('uPbrNrmStr'), p.cfg.normalStrength || 0.72);
    if (u('uPbrParallax')) gl.uniform1f(u('uPbrParallax'), p.cfg.parallaxScale || 0.014);
    if (u('uPbrAoStr')) gl.uniform1f(u('uPbrAoStr'), p.cfg.aoStrength || 0.85);
    if (u('uPbrWetResp')) gl.uniform1f(u('uPbrWetResp'), p.cfg.wetResponse || 0.55);
    if (u('uPbrSharp')) gl.uniform1f(u('uPbrSharp'), p.cfg.triplanarSharpness || 4.5);
  }
  if (sOn) {
    gl.activeTexture(gl.TEXTURE11); gl.bindTexture(gl.TEXTURE_2D, s.albedoTex);
    gl.activeTexture(gl.TEXTURE12); gl.bindTexture(gl.TEXTURE_2D, s.normalTex);
    gl.activeTexture(gl.TEXTURE13); gl.bindTexture(gl.TEXTURE_2D, s.maskTex);
    if (u('uPbr2Alb')) gl.uniform1i(u('uPbr2Alb'), 11);
    if (u('uPbr2Nrm')) gl.uniform1i(u('uPbr2Nrm'), 12);
    if (u('uPbr2Mask')) gl.uniform1i(u('uPbr2Mask'), 13);
    if (u('uPbr2Scale')) gl.uniform1f(u('uPbr2Scale'), s.cfg.worldScale || 0.085);
    if (u('uPbr2NrmStr')) gl.uniform1f(u('uPbr2NrmStr'), s.cfg.normalStrength || 0.88);
  }
  gl.activeTexture(gl.TEXTURE0);
}

function renderMaterialPanel() {
  const capsEl = document.getElementById('mp-caps');
  const listEl = document.getElementById('mp-list');
  if (!capsEl || !listEl) return;
  const totalVramMB = PBR_MAT_KEYS.reduce((sum, k) => sum + (PBR_STATE.slots[k].vramBytes || 0), 0) / (1024 * 1024);
  capsEl.innerHTML = [
    `PRESET: ${GFX_PRESETS[gfxQuality].label}`,
    `MAX TEX: ${maxTexSize}px`,
    `ANISO: ${Math.min(GFX_PRESETS[gfxQuality].aniso, maxAniso)}×`,
    `UNITS: ${maxTexUnits}`,
    `SHADOW: ${GFX_PRESETS[gfxQuality].shadowSize}px`,
    `VRAM: ${totalVramMB.toFixed(0)} MB`,
    `PH 3D: ${OPEN_WORLD.streamStats.modelsLoaded}/${OPEN_WORLD.streamStats.modelsTotal || 13}`,
    `HDRI: ${PH_MODELS.hdrisLoaded}/3`,
    `CHUNKS: ${OPEN_WORLD.streamStats.activeChunks}/${OPEN_WORLD.streamStats.totalChunks}`
  ].map(t => `<span class="mp-cap">${t}</span>`).join('');

  listEl.innerHTML = PBR_MAT_KEYS.map(k => {
    const s = PBR_STATE.slots[k];
    const badges = ['albedo', 'normal', 'roughness', 'ao', 'height', 'arm'].map(mk => {
      const m = s.maps[mk];
      const lbl = mk === 'albedo' ? 'ALB·sRGB' : mk === 'normal' ? 'NRM·GL' : mk === 'roughness' ? 'RGH' : mk === 'ao' ? 'AO' : mk === 'height' ? 'HGT' : 'ARM';
      const cls = m.status === 'loaded' ? 'ok' : (m.status === 'warn' || m.status === 'error') ? 'warn' : 'fb';
      return `<span class="mat-badge ${cls}" title="${m.colorSpace}${m.file ? ' — ' + m.file : ''}">${lbl}${m.w ? ' ' + (m.w >= 1024 ? Math.round(m.w/1024) + 'K' : m.w) : ''}</span>`;
    }).join('');
    const stateTag = s.ready ? `<span class="mat-badge ok">ACTIVE ${s.resolution}</span>` : `<span class="mat-badge fb">PROCEDURAL</span>`;
    const warns = s.warnings.length ? `<div class="mat-meta" style="color:#ffd970;">⚠ ${s.warnings.join(' • ')}</div>` : '';
    const vram = s.vramBytes ? ` • ${(s.vramBytes / (1024*1024)).toFixed(0)} MB` : '';
    return `<div class="mat-row">
      <div class="mat-row-top">
        <span class="mat-name">${s.cfg.label}</span>
        ${stateTag}
      </div>
      <div class="mat-meta">Folder: <b>assets/textures/${s.cfg.folder}/</b> • Recommended: <a class="mat-slug" href="${s.cfg.polyHavenUrl}" target="_blank" rel="noopener">${s.cfg.polyHavenSlug} ↗</a>${vram}</div>
      <div class="mat-maps">${badges}</div>
      ${warns}
    </div>`;
  }).join('');
}

function bindCommonEnv(prog, linearOut = 0.0) {
  const tod = TOD_PRESETS[state.tod];
  const wet = PBR_STATE.wetOverride >= 0 ? PBR_STATE.wetOverride : (state.weather === 'rain' ? 1.0 : 0.0);
  const u = (name) => gl.getUniformLocation(prog, name);
  const set3 = (n, v) => { const loc = u(n); if (loc) gl.uniform3fv(loc, v); };
  const set1 = (n, v) => { const loc = u(n); if (loc) gl.uniform1f(loc, v); };
  set3('uSunDir', tod.sunDir);
  set3('uSunColor', wet > 0.5 ? scale3(tod.sunColor, 0.55) : tod.sunColor);
  set3('uSkyTop', wet > 0.5 ? lerp3(tod.skyTop, [0.18,0.22,0.28], 0.65) : tod.skyTop);
  set3('uSkyHorizon', wet > 0.5 ? lerp3(tod.skyHorizon, [0.35,0.40,0.46], 0.55) : tod.skyHorizon);
  set3('uFogColor', wet > 0.5 ? lerp3(tod.fogColor, [0.32,0.36,0.42], 0.55) : tod.fogColor);
  set1('uFogDensity', tod.fogDensity);
  set1('uNight', tod.night);
  set1('uWet', wet);
  set1('uTime', state.time);
  set1('uExposure', tod.exposure);
  set1('uLinearOut', linearOut);
  set3('uGroundAmbient', tod.groundAmbient);
  const activeHdri = (state.tod === 'day' || state.tod === 'golden' || state.tod === 'dawn') ? PHOTO_HDRIS[state.tod] : null;
  const envTex = (activeHdri && activeHdri.ready) ? activeHdri.tex : PHOTO_SKY.tex;
  const envReady = (activeHdri && activeHdri.ready) || (PHOTO_SKY.ready && state.tod === 'day');
  gl.activeTexture(gl.TEXTURE6); gl.bindTexture(gl.TEXTURE_2D, envTex);
  gl.activeTexture(gl.TEXTURE7); gl.bindTexture(gl.TEXTURE_2D, PHOTO_ASPHALT.tex);
  gl.activeTexture(gl.TEXTURE0);
  if (u('uEnvTex')) gl.uniform1i(u('uEnvTex'), 6);
  if (u('uAsphTex')) gl.uniform1i(u('uAsphTex'), 7);
  set1('uEnvOn', (envReady && wet < 0.35) ? 1.0 : 0.0);
  set1('uAsphOn', PHOTO_ASPHALT.ready ? 1.0 : 0.0);
}

function bindShadowUniforms(prog, gfx) {
  const uVP = gl.getUniformLocation(prog, 'uShadowVP');
  const uMap = gl.getUniformLocation(prog, 'uShadowMap');
  const uEn = gl.getUniformLocation(prog, 'uShadowEnabled');
  const uSz = gl.getUniformLocation(prog, 'uShadowSize');
  const uTp = gl.getUniformLocation(prog, 'uShadowTaps');
  if (uVP) gl.uniformMatrix4fv(uVP, false, shadowState.vp);
  if (uEn) gl.uniform1f(uEn, shadowState.active ? 1.0 : 0.0);
  if (uSz) gl.uniform1f(uSz, Math.max(256, shadowState.size));
  if (uTp) gl.uniform1f(uTp, gfx.pcfTaps);
  if (uMap) {
    gl.activeTexture(gl.TEXTURE4);
    gl.bindTexture(gl.TEXTURE_2D, shadowState.active ? shadowState.tex : TEX_WHITE);
    gl.uniform1i(uMap, 4);
  }
}

function bindWorldTextures() {
  gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, TEX_ROAD);
  gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, TEX_CITY);
  gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, TEX_ROAD_NRM);
  gl.activeTexture(gl.TEXTURE3); gl.bindTexture(gl.TEXTURE_2D, TEX_ROAD_RMA);
  gl.activeTexture(gl.TEXTURE5); gl.bindTexture(gl.TEXTURE_2D, TEX_CITY_NRM);
}

function bindWorldUniforms(prog, vp, camPos, headPos, headDir, headOn, gfx) {
  gl.uniformMatrix4fv(gl.getUniformLocation(prog, 'uVP'), false, vp);
  gl.uniform3fv(gl.getUniformLocation(prog, 'uCamPos'), camPos);
  gl.uniform3fv(gl.getUniformLocation(prog, 'uHeadPos'), headPos);
  gl.uniform3fv(gl.getUniformLocation(prog, 'uHeadDir'), headDir);
  gl.uniform1f(gl.getUniformLocation(prog, 'uHeadOn'), headOn);
  gl.uniform1f(gl.getUniformLocation(prog, 'uHasHead'), headOn > 0.08 ? 1.0 : 0.0);
  gl.uniform1i(gl.getUniformLocation(prog, 'uRoadTex'), 0);
  gl.uniform1i(gl.getUniformLocation(prog, 'uCityTex'), 1);
  gl.uniform1i(gl.getUniformLocation(prog, 'uRoadNrm'), 2);
  gl.uniform1i(gl.getUniformLocation(prog, 'uRoadRMA'), 3);
  gl.uniform1i(gl.getUniformLocation(prog, 'uCityNrm'), 5);
  bindShadowUniforms(prog, gfx);
}

function drawWorldMesh(mesh) {
  gl.bindBuffer(gl.ARRAY_BUFFER, mesh.buf);
  const aPos = gl.getAttribLocation(worldProg, 'aPos');
  const aNorm = gl.getAttribLocation(worldProg, 'aNorm');
  const aUV = gl.getAttribLocation(worldProg, 'aUV');
  const aCol = gl.getAttribLocation(worldProg, 'aCol');
  gl.enableVertexAttribArray(aPos);
  gl.enableVertexAttribArray(aNorm);
  gl.enableVertexAttribArray(aUV);
  gl.enableVertexAttribArray(aCol);
  gl.vertexAttribPointer(aPos, 3, gl.FLOAT, false, 48, 0);
  gl.vertexAttribPointer(aNorm, 3, gl.FLOAT, false, 48, 12);
  gl.vertexAttribPointer(aUV, 2, gl.FLOAT, false, 48, 24);
  gl.vertexAttribPointer(aCol, 4, gl.FLOAT, false, 48, 32);
  gl.drawArrays(gl.TRIANGLES, 0, mesh.count);
}

function drawInstancedPropBatch(entry, mesh, count, prog) {
  if (count === 0) return;
  const aPos = gl.getAttribLocation(prog, 'aPos');
  const aNorm = gl.getAttribLocation(prog, 'aNorm');
  const aUV = gl.getAttribLocation(prog, 'aUV');
  const aCol = gl.getAttribLocation(prog, 'aCol');
  const aInstPos = gl.getAttribLocation(prog, 'aInstPos');
  const aInstRot = gl.getAttribLocation(prog, 'aInstRot');

  gl.bindBuffer(gl.ARRAY_BUFFER, mesh.buf);
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 3, gl.FLOAT, false, 48, 0);
  if (aNorm >= 0) { gl.enableVertexAttribArray(aNorm); gl.vertexAttribPointer(aNorm, 3, gl.FLOAT, false, 48, 12); }
  if (aUV >= 0)   { gl.enableVertexAttribArray(aUV);   gl.vertexAttribPointer(aUV, 2, gl.FLOAT, false, 48, 24); }
  if (aCol >= 0)  { gl.enableVertexAttribArray(aCol);  gl.vertexAttribPointer(aCol, 4, gl.FLOAT, false, 48, 32); }

  if (instExt && aInstPos >= 0 && aInstRot >= 0) {
    gl.bindBuffer(gl.ARRAY_BUFFER, entry.posBuf);
    gl.bufferData(gl.ARRAY_BUFFER, entry.posArr.subarray(0, count * 4), gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(aInstPos);
    gl.vertexAttribPointer(aInstPos, 4, gl.FLOAT, false, 16, 0);
    instExt.vertexAttribDivisorANGLE(aInstPos, 1);

    gl.bindBuffer(gl.ARRAY_BUFFER, entry.rotBuf);
    gl.bufferData(gl.ARRAY_BUFFER, entry.rotArr.subarray(0, count * 4), gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(aInstRot);
    gl.vertexAttribPointer(aInstRot, 4, gl.FLOAT, false, 16, 0);
    instExt.vertexAttribDivisorANGLE(aInstRot, 1);

    instExt.drawArraysInstancedANGLE(gl.TRIANGLES, 0, mesh.count, count);

    // Crucial: reset divisors so subsequent non-instanced draws stay clean!
    instExt.vertexAttribDivisorANGLE(aInstPos, 0);
    instExt.vertexAttribDivisorANGLE(aInstRot, 0);
    gl.disableVertexAttribArray(aInstPos);
    gl.disableVertexAttribArray(aInstRot);
  }
}

function drawProps(planes, camPos, maxDist, prog, isShadow) {
  const propKeys = ['sakura', 'pine', 'toro', 'shrub', 'chevron', 'grass', 'rock', 'house', 'pole'];
  const maxD2 = maxDist * maxDist;
  const activeChunks = [];
  if (OPEN_WORLD.propChunks && OPEN_WORLD.propChunks.size > 0) {
    const chRad = maxDist + OW_CHUNK_SIZE * 0.78;
    const chRad2 = chRad * chRad;
    for (const ch of OPEN_WORLD.propChunks.values()) {
      const dx = ch.cx - camPos[0], dz = ch.cz - camPos[2];
      if (dx * dx + dz * dz > chRad2) continue;
      if (!sphereInFrustum(planes, ch.cx, 18, ch.cz, OW_CHUNK_SIZE * 0.80)) continue;
      activeChunks.push(ch);
    }
  }
  for (const key of propKeys) {
    if (isShadow && (key === 'shrub' || key === 'chevron' || key === 'grass')) continue;
    const entry = PROP_MESHES[key];
    if (!entry) continue;
    if (PH_REPLACES[key] && PH_REPLACES[key].every(phGroupReady)) continue;
    const lodD2 = entry.lodDist * entry.lodDist;
    if (!isShadow) {
      const pMat = key === 'rock' ? 'rock' : (key === 'sakura' || key === 'pine' || key === 'house') ? 'wood' : (key === 'grass' || key === 'shrub') ? 'grass' : 'concrete';
      bindPbrMaterial(prog, pMat, null);
    }

    // Gather instances only from frustum-visible active chunks (fallback to full list if unchunked)
    let sourceLists = null;
    if (activeChunks.length > 0) {
      sourceLists = [];
      for (let c = 0; c < activeChunks.length; c++) {
        const sub = activeChunks[c].byKey[key];
        if (sub && sub.length) sourceLists.push(sub);
      }
      if (sourceLists.length === 0) continue;
    } else {
      const list = WORLD_MESHES.props[key];
      if (!list || list.length === 0) continue;
      sourceLists = [list];
    }

    if (instExt) {
      let hiCount = 0, loCount = 0;
      const hiPos = [], hiRot = [], loPos = [], loRot = [];
      for (let sIdx = 0; sIdx < sourceLists.length; sIdx++) {
        const list = sourceLists[sIdx];
        for (let i = 0; i < list.length; i++) {
          const it = list[i];
          const dx = it.x - camPos[0], dy = it.y - camPos[1], dz = it.z - camPos[2];
          const d2 = dx*dx + dy*dy + dz*dz;
          if (d2 > maxD2 || (key === 'grass' && d2 > lodD2)) continue;
          if (!sphereInFrustum(planes, it.x, it.y + entry.radius*0.6, it.z, entry.radius * it.s + 2.0)) continue;
          if (!isShadow && d2 > lodD2 && entry.lo !== entry.hi) {
            loPos.push(it.x, it.y, it.z, it.s);
            loRot.push(it.yaw, it.tint[0], it.tint[1], it.tint[2]);
            loCount++;
          } else {
            hiPos.push(it.x, it.y, it.z, it.s);
            hiRot.push(it.yaw, it.tint[0], it.tint[1], it.tint[2]);
            hiCount++;
          }
        }
      }
      if (hiCount > 0) {
        entry.posArr.set(hiPos); entry.rotArr.set(hiRot);
        drawInstancedPropBatch(entry, isShadow ? entry.lo : entry.hi, hiCount, prog);
      }
      if (loCount > 0) {
        entry.posArr.set(loPos); entry.rotArr.set(loRot);
        drawInstancedPropBatch(entry, entry.lo, loCount, prog);
      }
    } else if (!isShadow) {
      const aInstPos = gl.getAttribLocation(prog, 'aInstPos');
      const aInstRot = gl.getAttribLocation(prog, 'aInstRot');
      gl.disableVertexAttribArray(aInstPos);
      gl.disableVertexAttribArray(aInstRot);
      const aPos = gl.getAttribLocation(prog, 'aPos');
      const aNorm = gl.getAttribLocation(prog, 'aNorm');
      const aUV = gl.getAttribLocation(prog, 'aUV');
      const aCol = gl.getAttribLocation(prog, 'aCol');
      for (let sIdx = 0; sIdx < sourceLists.length; sIdx++) {
        const list = sourceLists[sIdx];
        for (let i = 0; i < list.length; i++) {
          const it = list[i];
          const dx = it.x - camPos[0], dz = it.z - camPos[2];
          const d2 = dx*dx + dz*dz;
          if (d2 > maxD2 || (key === 'grass' && d2 > lodD2)) continue;
          if (!sphereInFrustum(planes, it.x, it.y + entry.radius*0.6, it.z, entry.radius * it.s + 2.0)) continue;
          const mesh = d2 > lodD2 ? entry.lo : entry.hi;
          gl.bindBuffer(gl.ARRAY_BUFFER, mesh.buf);
          gl.enableVertexAttribArray(aPos);  gl.vertexAttribPointer(aPos, 3, gl.FLOAT, false, 48, 0);
          gl.enableVertexAttribArray(aNorm); gl.vertexAttribPointer(aNorm, 3, gl.FLOAT, false, 48, 12);
          gl.enableVertexAttribArray(aUV);   gl.vertexAttribPointer(aUV, 2, gl.FLOAT, false, 48, 24);
          gl.enableVertexAttribArray(aCol);  gl.vertexAttribPointer(aCol, 4, gl.FLOAT, false, 48, 32);
          gl.vertexAttrib4f(aInstPos, it.x, it.y, it.z, it.s);
          gl.vertexAttrib4f(aInstRot, it.yaw, it.tint[0], it.tint[1], it.tint[2]);
          gl.drawArrays(gl.TRIANGLES, 0, mesh.count);
        }
      }
    }
  }
}

function drawCarMesh(mesh, modelMat, vp, camPos, paintRgb, brake, headOn, isEV, gfx, livery = 0, alpha = 1.0) {
  if (!mesh || mesh.count === 0) return;
  gl.bindBuffer(gl.ARRAY_BUFFER, mesh.buf);
  const aPos = gl.getAttribLocation(carProg, 'aPos');
  const aNorm = gl.getAttribLocation(carProg, 'aNorm');
  const aMat = gl.getAttribLocation(carProg, 'aMat');
  gl.enableVertexAttribArray(aPos);
  gl.enableVertexAttribArray(aNorm);
  gl.enableVertexAttribArray(aMat);
  gl.vertexAttribPointer(aPos, 3, gl.FLOAT, false, 28, 0);
  gl.vertexAttribPointer(aNorm, 3, gl.FLOAT, false, 28, 12);
  gl.vertexAttribPointer(aMat, 1, gl.FLOAT, false, 28, 24);
  gl.uniformMatrix4fv(gl.getUniformLocation(carProg, 'uVP'), false, vp);
  gl.uniformMatrix4fv(gl.getUniformLocation(carProg, 'uModel'), false, modelMat);
  gl.uniform3fv(gl.getUniformLocation(carProg, 'uCamPos'), camPos);
  gl.uniform3fv(gl.getUniformLocation(carProg, 'uPaint'), paintRgb);
  gl.uniform1f(gl.getUniformLocation(carProg, 'uBrake'), brake);
  gl.uniform1f(gl.getUniformLocation(carProg, 'uHeadOn'), headOn);
  gl.uniform1f(gl.getUniformLocation(carProg, 'uEV'), isEV ? 1.0 : 0.0);
  gl.uniform1f(gl.getUniformLocation(carProg, 'uLivery'), livery ? 1.0 : 0.0);
  gl.uniform1f(gl.getUniformLocation(carProg, 'uAlpha'), alpha);
  bindShadowUniforms(carProg, gfx);
  gl.drawArrays(gl.TRIANGLES, 0, mesh.count);
}

function getActiveCarMesh(r) {
  if (r.isPlayer && state.customGLB) return state.customGLB;
  return CAR_MESHES[r.carIdx];
}

function renderShadowPass(p, tod, gfx) {
  if (!ensureShadowFBO(gfx.shadowSize) || tod.night > 0.85) {
    shadowState.active = false;
    return;
  }
  const extent = 36;
  const cx = p.pos[0], cy = p.pos[1], cz = p.pos[2];
  // Texel-snap light target to eliminate shadow edge shimmer when driving
  const texelWorld = (extent * 2) / gfx.shadowSize;
  const scx = Math.round(cx / texelWorld) * texelWorld;
  const scz = Math.round(cz / texelWorld) * texelWorld;
  const eye = add3([scx, cy, scz], scale3(tod.sunDir, 68));
  const lView = mat4LookAt(eye, [scx, cy, scz], [0, 1, 0]);
  const lProj = mat4Ortho(-extent, extent, -extent, extent, 10, 165);
  shadowState.vp = mat4Multiply(lProj, lView);
  shadowState.active = true;

  gl.bindFramebuffer(gl.FRAMEBUFFER, shadowState.fbo);
  gl.viewport(0, 0, gfx.shadowSize, gfx.shadowSize);
  gl.clear(gl.DEPTH_BUFFER_BIT);
  gl.enable(gl.DEPTH_TEST);
  gl.depthMask(true);
  gl.colorMask(false, false, false, false);

  const aPos = gl.getAttribLocation(shadowProg, 'aPos');
  gl.useProgram(shadowProg);
  gl.uniformMatrix4fv(gl.getUniformLocation(shadowProg, 'uVP'), false, shadowState.vp);

  // Static landmarks (arches, torii, grandstands, guardrails)
  gl.uniformMatrix4fv(gl.getUniformLocation(shadowProg, 'uModel'), false, IDENTITY_MAT);
  gl.bindBuffer(gl.ARRAY_BUFFER, WORLD_MESHES.stat.buf);
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 3, gl.FLOAT, false, 48, 0);
  gl.drawArrays(gl.TRIANGLES, 0, WORLD_MESHES.stat.count);
  if (WORLD_MESHES.wood && WORLD_MESHES.wood.count > 0) {
    gl.bindBuffer(gl.ARRAY_BUFFER, WORLD_MESHES.wood.buf);
    gl.vertexAttribPointer(aPos, 3, gl.FLOAT, false, 48, 0);
    gl.drawArrays(gl.TRIANGLES, 0, WORLD_MESHES.wood.count);
  }
  if (state.mode !== 'roam') {
  gl.bindBuffer(gl.ARRAY_BUFFER, WORLD_MESHES.rails.buf);
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 3, gl.FLOAT, false, 48, 0);
  gl.drawArrays(gl.TRIANGLES, 0, WORLD_MESHES.rails.count);
  }

  // All vehicles + active spoilers cast crisp directional shadows!
  for (const r of racers) {
    const cm = getActiveCarMesh(r);
    const bodyMat = mat4TranslateRotate(r.pos, r.yaw, r.pitch, r.roll);
    const bodyBuf = (!cm.strada && (r.isPlayer || Math.hypot(r.pos[0]-cx, r.pos[2]-cz) < 55)) ? cm.bodyHi : cm.bodyLo;
    gl.uniformMatrix4fv(gl.getUniformLocation(shadowProg, 'uModel'), false, bodyMat);
    gl.bindBuffer(gl.ARRAY_BUFFER, bodyBuf.buf);
    gl.vertexAttribPointer(aPos, 3, gl.FLOAT, false, 28, 0);
    gl.drawArrays(gl.TRIANGLES, 0, bodyBuf.count);
    if (!(r.isPlayer && state.customGLB) && !cm.strada) {
      const spIdx = r.isPlayer ? state.spoilerIdx : r.spoilerIdx;
      const spMesh = SPOILER_MESHES[spIdx];
      if (spMesh && spMesh.count > 0) {
        const hl = CARS[r.carIdx].style.length * 0.5;
        const spMat = mat4Multiply(bodyMat, mat4TranslateRotate([0, 0, -hl + 0.22], 0, 0, 0));
        gl.uniformMatrix4fv(gl.getUniformLocation(shadowProg, 'uModel'), false, spMat);
        gl.bindBuffer(gl.ARRAY_BUFFER, spMesh.buf);
        gl.vertexAttribPointer(aPos, 3, gl.FLOAT, false, 28, 0);
        gl.drawArrays(gl.TRIANGLES, 0, spMesh.count);
      }
    }
  }

  // Nearby instanced trees/lanterns cast shadows
  if (instExt) {
    gl.useProgram(shadowInstProg);
    gl.uniformMatrix4fv(gl.getUniformLocation(shadowInstProg, 'uVP'), false, shadowState.vp);
    const lPlanes = extractFrustumPlanes(shadowState.vp);
    drawProps(lPlanes, [scx, cy, scz], extent + 14, shadowInstProg, true);
    gl.useProgram(phShadowInstProg);
    gl.uniformMatrix4fv(gl.getUniformLocation(phShadowInstProg, 'uVP'), false, shadowState.vp);
    drawPolyHavenChunks(lPlanes, [scx, cy, scz], extent + 16, phShadowInstProg, true);
  }

  gl.colorMask(true, true, true, true);
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
}

function drawQuad(prog) {
  gl.bindBuffer(gl.ARRAY_BUFFER, postState.quadBuf);
  const aPos = gl.getAttribLocation(prog, 'aPos');
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 8, 0);
  gl.drawArrays(gl.TRIANGLES, 0, 6);
}

function flushFX(vp, tex) {
  if (fxVertCount === 0) return;
  gl.bindBuffer(gl.ARRAY_BUFFER, FX_BUF);
  gl.bufferData(gl.ARRAY_BUFFER, fxData.subarray(0, fxVertCount * 9), gl.DYNAMIC_DRAW);
  const aPos = gl.getAttribLocation(fxProg, 'aPos');
  const aUV = gl.getAttribLocation(fxProg, 'aUV');
  const aCol = gl.getAttribLocation(fxProg, 'aCol');
  gl.enableVertexAttribArray(aPos);
  gl.enableVertexAttribArray(aUV);
  gl.enableVertexAttribArray(aCol);
  gl.vertexAttribPointer(aPos, 3, gl.FLOAT, false, 36, 0);
  gl.vertexAttribPointer(aUV, 2, gl.FLOAT, false, 36, 12);
  gl.vertexAttribPointer(aCol, 4, gl.FLOAT, false, 36, 20);
  gl.uniformMatrix4fv(gl.getUniformLocation(fxProg, 'uVP'), false, vp);
  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.uniform1i(gl.getUniformLocation(fxProg, 'uTex'), 0);
  gl.drawArrays(gl.TRIANGLES, 0, fxVertCount);
}

const boids = Array.from({ length: 70 }, () => ({
  p: [(Math.random()-0.5)*60, 16 + Math.random()*14, (Math.random()-0.5)*60],
  v: [(Math.random()-0.5)*10, 0, (Math.random()-0.5)*10], ph: Math.random()*6.28
}));
let boidPlaced = false;
function updateBoids(dt, car) {
  const home = [car.pos[0] + Math.sin(car.yaw)*75, car.pos[1] + 19, car.pos[2] + Math.cos(car.yaw)*75];
  if (!boidPlaced) { for (const b of boids) b.p = add3(home, [(Math.random()-0.5)*40, (Math.random()-0.5)*8, (Math.random()-0.5)*40]); boidPlaced = true; }
  for (const b of boids) {
    let n = 0; const c = [0,0,0], al = [0,0,0], sep = [0,0,0];
    for (const o of boids) {
      if (o === b) continue;
      const dx = o.p[0]-b.p[0], dy = o.p[1]-b.p[1], dz = o.p[2]-b.p[2], d2 = dx*dx+dy*dy+dz*dz;
      if (d2 > 144) continue;
      n++; c[0]+=dx; c[1]+=dy; c[2]+=dz; al[0]+=o.v[0]; al[1]+=o.v[1]; al[2]+=o.v[2];
      if (d2 < 9) { const k = 1/(d2+0.2); sep[0]-=dx*k; sep[1]-=dy*k; sep[2]-=dz*k; }
    }
    const far = len3(sub3(home, b.p));
    for (let j = 0; j < 3; j++) {
      let a = (home[j] - b.p[j]) * (far > 30 ? 0.30 : 0.04) + sep[j] * 9;
      if (n) a += (c[j]/n) * 0.45 + (al[j]/n - b.v[j]) * 0.9;
      b.v[j] += a * dt;
    }
    b.v[1] *= 1 - dt;
    const sp = len3(b.v) || 1, want = clamp(sp, 9, far > 90 ? 70 : 22);
    for (let j = 0; j < 3; j++) { b.v[j] *= want / sp; b.p[j] += b.v[j] * dt; }
  }
}

function renderScene(dt) {
  const gfx = GFX_PRESETS[gfxQuality] || GFX_PRESETS.medium;
  const dpr = Math.min(window.devicePixelRatio || 1, gfx.maxDpr) * gfx.resScale;
  const w = Math.max(320, Math.floor(canvas.clientWidth * dpr));
  const h = Math.max(200, Math.floor(canvas.clientHeight * dpr));
  if (canvas.width !== w || canvas.height !== h) {
    canvas.width = w; canvas.height = h;
  }

  const tod = TOD_PRESETS[state.tod];
  const headOn = (state.headlightsManual ? (0.42 + tod.night * 0.9) : 0.0);

  // Camera update (Phase 1 smooth follow camera + Phase 3 6-mode Vehicle Camera System)
  const p = player || racers[0];
  const pBodyMat = mat4TranslateRotate(p.pos, p.yaw, p.pitch, p.roll);
  let desiredPos, desiredLook, desiredFov = 60;
  let snapCam = false;
  if (state.screen === 'start') {
    const aspect = w / Math.max(1, h);
    const mobScale = aspect < 0.9 ? 1.55 : (aspect < 1.2 ? 1.2 : 1.0);
    const sc = state.showroomCam || 0;
    if (sc === 0) {
      const ang = state.time * 0.28 + 0.62;
      const rad = 5.9 * mobScale;
      desiredPos = [
        p.pos[0] + Math.sin(p.yaw + ang) * rad,
        p.pos[1] + 1.62 + (mobScale - 1) * 0.55 + Math.sin(state.time * 0.42) * 0.14,
        p.pos[2] + Math.cos(p.yaw + ang) * rad
      ];
      desiredLook = [p.pos[0], p.pos[1] + 0.68, p.pos[2]];
      desiredFov = aspect < 0.9 ? 54 : 46;
    } else if (sc === 2) { // FRONT
      desiredPos = mat4MulPoint(pBodyMat, [1.45, 1.02, 5.15 * mobScale]);
      desiredLook = mat4MulPoint(pBodyMat, [0, 0.68, 0.4]);
      desiredFov = 42;
    } else if (sc === 3) { // REAR
      desiredPos = mat4MulPoint(pBodyMat, [-0.55, 1.16, -5.25 * mobScale]);
      desiredLook = mat4MulPoint(pBodyMat, [0, 0.70, 0.0]);
      desiredFov = 42;
    } else if (sc === 4) { // SIDE (wheel / rotor / caliper close inspection)
      desiredPos = mat4MulPoint(pBodyMat, [-4.55 * mobScale, 0.96, 0.22]);
      desiredLook = mat4MulPoint(pBodyMat, [0, 0.62, 0.0]);
      desiredFov = 38;
    } else if (sc === 5) { // COCKPIT
      desiredPos = mat4MulPoint(pBodyMat, [-0.34, 1.07, -0.02]);
      desiredLook = mat4MulPoint(pBodyMat, [-0.24, 0.88, 6.0]);
      desiredFov = 72;
      snapCam = true;
    } else { // ACTION / 3/4
      desiredPos = mat4MulPoint(pBodyMat, [-3.4 * mobScale, 1.48, -4.6 * mobScale]);
      desiredLook = mat4MulPoint(pBodyMat, [0, 0.74, 0.2]);
      desiredFov = 46;
    }
    state.camCarPos = null;
    state.camPos = snapCam ? desiredPos : lerp3(state.camPos, desiredPos, Math.min(1, dt * 6.5));
    state.camLook = snapCam ? desiredLook : lerp3(state.camLook, desiredLook, Math.min(1, dt * 8.5));
  } else {
    const speed = Math.hypot(p.vx, p.vz);
    const fx = Math.sin(p.yaw), fz = Math.cos(p.yaw);
    const boostAmt = p.boostAmount || 0;
    const targetLag = clamp((p.longAccel || 0) * 0.036 + boostAmt * 0.72, -1.05, 1.55);
    state.camAccelLag = lerp(state.camAccelLag || 0, targetLag, Math.min(1, dt * 5.2));
    const velYaw = (speed > 8 && p.vx * fx + p.vz * fz > 0) ? Math.atan2(p.vx, p.vz) : p.yaw;
    const travelYaw = p.yaw + wrapAngle(velYaw - p.yaw) * clamp(0.45 * (p.driftFactor || 0) + 0.18, 0, 0.62);
    const yawDiff = wrapAngle(travelYaw - state.camYawBlend);
    const camYawRate = state.camMode === 5 ? 1.0 : 1 - Math.exp(-dt * 7.0);
    state.camYawBlend = state.camYawBlend + yawDiff * camYawRate;

    if (state.camMode === 0) {
      // 0: CHASE CAM (Phase 1 smooth follow preserved)
      const tall = gl.canvas.width < gl.canvas.height;
      const dist = tall ? 8.5 : 6.8;
      const height = tall ? 2.65 : 2.2;
      const lookYaw = state.camYawBlend;
      const cx = Math.sin(lookYaw), cz = Math.cos(lookYaw);
      desiredPos = [p.pos[0] - cx*dist, p.pos[1] + height, p.pos[2] - cz*dist];
      const lookAhead = 6.0;
      const lookLift = 1.02 - clamp(p.brake * 0.08, 0, 0.1) + boostAmt * 0.06;
      desiredLook = [p.pos[0] + cx*lookAhead, p.pos[1] + lookLift, p.pos[2] + cz*lookAhead];
      desiredFov = 59;
      snapCam = true;
    } else if (state.camMode === 1) {
      // 1: ACTION CAM (Low aggressive chase)
      const dist = 4.9;
      const cx = Math.sin(state.camYawBlend), cz = Math.cos(state.camYawBlend);
      desiredPos = [p.pos[0] - cx*dist, p.pos[1] + 1.62, p.pos[2] - cz*dist];
      desiredLook = [p.pos[0] + cx*7.2, p.pos[1] + 0.94, p.pos[2] + cz*7.2];
      desiredFov = 56;
      snapCam = true;
    } else if (state.camMode === 2) {
      // 2: FRONT CAM (Low front 3/4 showcasing splitter, twin ducts, headlights & front wheels)
      desiredPos = mat4MulPoint(pBodyMat, [1.25, 1.06, 5.15]);
      desiredLook = mat4MulPoint(pBodyMat, [0, 0.68, 0.3]);
      desiredFov = 48 + boostAmt * 6;
      snapCam = true;
    } else if (state.camMode === 3) {
      // 3: REAR CAM (Dead-rear showcasing diffuser, center exhausts, LED lightbar & swan-neck wing)
      desiredPos = mat4MulPoint(pBodyMat, [0, 1.24, -5.25]);
      desiredLook = mat4MulPoint(pBodyMat, [0, 0.78, 6.0]);
      desiredFov = 54;
      snapCam = true;
    } else if (state.camMode === 4) {
      // 4: SIDE INSPECTION CAM — automatically pick open track-facing side to stay clear of guardrails!
      const surf = getTrackSurfaceAt(p.pos[0], p.pos[2], p.trackIdx);
      const carRightX = Math.cos(p.yaw), carRightZ = -Math.sin(p.yaw);
      const rightTowardCenter = (carRightX * surf.node.rgtFlat[0] + carRightZ * surf.node.rgtFlat[2]) * surf.lateral;
      const sideSign = rightTowardCenter > 0 ? -1 : 1;
      desiredPos = mat4MulPoint(pBodyMat, [sideSign * 4.45, 1.06, 0.32]);
      desiredLook = mat4MulPoint(pBodyMat, [0, 0.64, 0.0]);
      desiredFov = 45 + boostAmt * 5;
      snapCam = true;
    } else {
      // 5: COCKPIT CAM (Japan RHD interior cockpit with rotating steering wheel, carbon cluster & roll cage)
      const headBob = clamp(state.camAccelLag * 0.025, -0.035, 0.035);
      desiredPos = mat4MulPoint(pBodyMat, [-0.34, 1.07 - headBob, -0.02]);
      desiredLook = mat4MulPoint(pBodyMat, [-0.24, 0.88 - headBob * 1.4, 16.0]);
      desiredFov = 74;
      snapCam = true;
    }
    const last = state.camCarPos || p.pos;
    const follow = (cur, want, k) => {
      const off = sub3(cur, last), target = sub3(want, p.pos);
      return add3(p.pos, len3(sub3(off, target)) > 12 ? target : lerp3(off, target, k));
    };
    state.camPos = snapCam ? desiredPos : follow(state.camPos, desiredPos, Math.min(1, dt * 10.5));
    state.camLook = snapCam ? desiredLook : follow(state.camLook, desiredLook, Math.min(1, dt * 13.5));
    state.camCarPos = [p.pos[0], p.pos[1], p.pos[2]];
  }
  state.fovCur = lerp(state.fovCur, desiredFov, Math.min(1, dt * 5.8));
  state.camShake = Math.max(0, state.camShake - dt * 2.8);
  const shX = (Math.random()-0.5)*state.camShake*0.32;
  const shY = (Math.random()-0.5)*state.camShake*0.22;
  const camPos = [state.camPos[0]+shX, state.camPos[1]+shY, state.camPos[2]];
  if (state.mode === 'roam' && state.screen === 'racing' && state.camMode !== 5) camPos[1] = Math.max(camPos[1], groundAt(camPos[0], camPos[2], p.trackIdx) + 1.1);

  const proj = mat4Perspective(state.fovCur * Math.PI / 180, w / Math.max(1, h), 0.35, 3200);
  const view = mat4LookAt(camPos, state.camLook, [0, 1, 0]);
  const vp = mat4Multiply(proj, view);
  const frustumPlanes = extractFrustumPlanes(vp);
  const camFwd = normalize3(sub3(state.camLook, camPos));
  const camRight = normalize3(cross3(camFwd, [0, 1, 0]));
  const camUp = normalize3(cross3(camRight, camFwd));

  // PASS 1: Directional Real-Time Shadow Map
  renderShadowPass(p, tod, gfx);

  // PASS 2: Main PBR Scene (to HDR FBO if postFX active, else directly to screen)
  const usePost = gfx.postFX && ensurePostFBOs(w, h);
  const linearOut = usePost ? 1.0 : 0.0;
  gl.bindFramebuffer(gl.FRAMEBUFFER, usePost ? postState.sceneFbo : null);
  gl.viewport(0, 0, w, h);
  gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
  gl.enable(gl.DEPTH_TEST);
  gl.depthFunc(gl.LEQUAL);
  gl.disable(gl.CULL_FACE);

  // 2a) Sky Dome
  gl.depthMask(false);
  gl.useProgram(skyProg);
  bindCommonEnv(skyProg, linearOut);
  gl.uniformMatrix4fv(gl.getUniformLocation(skyProg, 'uVP'), false, vp);
  gl.uniform3fv(gl.getUniformLocation(skyProg, 'uCamPos'), camPos);
  gl.bindBuffer(gl.ARRAY_BUFFER, SKY_MESH.buf);
  const sPos = gl.getAttribLocation(skyProg, 'aPos');
  gl.enableVertexAttribArray(sPos);
  gl.vertexAttribPointer(sPos, 3, gl.FLOAT, false, 12, 0);
  gl.drawArrays(gl.TRIANGLES, 0, SKY_MESH.count);
  gl.depthMask(true);

  // 2b) Static PBR World, Road, City, Ocean + Instanced LOD Props
  const pFwd = normalize3([Math.sin(p.yaw), -0.09, Math.cos(p.yaw)]);
  const pHeadPos = [p.pos[0] + Math.sin(p.yaw)*1.9, p.pos[1] + 0.72, p.pos[2] + Math.cos(p.yaw)*1.9];
  bindWorldTextures();
  gl.useProgram(worldProg);
  bindCommonEnv(worldProg, linearOut);
  bindWorldUniforms(worldProg, vp, camPos, pHeadPos, pFwd, headOn, gfx);
  bindPbrMaterial(worldProg, 'asphalt', null);
  drawWorldMesh(WORLD_MESHES.road);
  bindPbrMaterial(worldProg, 'concrete', null);
  drawWorldMesh(WORLD_MESHES.stat);
  if (state.mode !== 'roam') drawWorldMesh(WORLD_MESHES.rails);
  bindPbrMaterial(worldProg, 'wood', null);
  drawWorldMesh(WORLD_MESHES.wood);
  bindPbrMaterial(worldProg, 'rock', null);
  drawWorldMesh(WORLD_MESHES.rock);
  bindPbrMaterial(worldProg, 'grass', 'rock');
  drawWorldMesh(WORLD_MESHES.land);
  drawWorldMesh(WORLD_MESHES.city);
  drawWorldMesh(WORLD_MESHES.water);

  // Instanced Japanese foliage, stone lanterns, shrubs, and curve chevrons (frustum culled + LOD!)
  gl.useProgram(instProg);
  bindCommonEnv(instProg, linearOut);
  bindWorldUniforms(instProg, vp, camPos, pHeadPos, pFwd, headOn, gfx);
  drawProps(frustumPlanes, camPos, gfx.propDist, instProg, false);

  // Streamed Real Poly Haven 3D Models (13 CC0 assets, 280m chunks, HI/LO LOD!)
  gl.useProgram(phModelProg);
  bindCommonEnv(phModelProg, linearOut);
  gl.uniformMatrix4fv(gl.getUniformLocation(phModelProg, 'uVP'), false, vp);
  gl.uniform3fv(gl.getUniformLocation(phModelProg, 'uCamPos'), camPos);
  gl.uniform3fv(gl.getUniformLocation(phModelProg, 'uHeadPos'), pHeadPos);
  gl.uniform3fv(gl.getUniformLocation(phModelProg, 'uHeadDir'), pFwd);
  gl.uniform1f(gl.getUniformLocation(phModelProg, 'uHeadOn'), headOn);
  gl.uniform1f(gl.getUniformLocation(phModelProg, 'uHasHead'), headOn > 0.08 ? 1.0 : 0.0);
  bindShadowUniforms(phModelProg, gfx);
  drawPolyHavenChunks(frustumPlanes, camPos, gfx.propDist + 80, phModelProg, false);

  // 2c) Ground Contact AO Shadows & Skid Marks
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
  gl.depthMask(false);
  gl.useProgram(fxProg);

  fxReset();
  for (const r of racers) {
    const m = mat4TranslateRotate([r.pos[0], r.pos[1]+0.04, r.pos[2]], r.yaw, 0, 0);
    const sx = 1.72, sz = 3.12;
    fxQuad(
      mat4MulPoint(m, [-sx, 0, -sz]), mat4MulPoint(m, [sx, 0, -sz]),
      mat4MulPoint(m, [sx, 0, sz]),  mat4MulPoint(m, [-sx, 0, sz]),
      0, 0, 0, shadowState.active ? 0.56 : 0.78
    );
  }
  flushFX(vp, TEX_SMOKE);

  fxReset();
  for (const sk of skids) {
    const d = normalize3(sub3(sk.b, sk.a));
    const side = scale3(normalize3(cross3(d, [0,1,0])), 0.16);
    fxQuad(
      sub3(sk.a, side), add3(sk.a, side),
      add3(sk.b, side), sub3(sk.b, side),
      0.03, 0.03, 0.04, 0.52 * sk.life
    );
  }
  flushFX(vp, TEX_WHITE);
  gl.depthMask(true);
  gl.disable(gl.BLEND);

  // 2d) Cars (Full Cook-Torrance GGX Clearcoat PBR + LOD + Animated Parts + Cockpit)
  gl.useProgram(carProg);
  bindCommonEnv(carProg, linearOut);
  const inCockpit = (state.screen === 'start' ? state.showroomCam === 5 : state.camMode === 5);
  for (const r of racers) {
    const cm = getActiveCarMesh(r);
    const spec = CARS[r.carIdx];
    const paint = PAINTS[r.paintIdx].rgb;
    const isCustom = !!(r.isPlayer && state.customGLB);
    const bodyMat = mat4TranslateRotate(r.pos, r.yaw, r.pitch, r.roll);
    const brakeGlow = clamp(Math.max(r.brake, r.handbrake ? 0.95 : 0), 0, 1);
    const isStrada = !!cm.strada;
    const liveryOn = (isCustom || isStrada) ? 0 : (r.isPlayer ? state.livery : r.livery);
    const camDist = Math.hypot(r.pos[0] - camPos[0], r.pos[2] - camPos[2]);

    if (r.isPlayer && inCockpit && !isCustom) {
      // Unobstructed Japan RHD Cockpit view with rotating Alcantara steering wheel!
      drawCarMesh(COCKPIT_MESH, bodyMat, vp, camPos, paint, brakeGlow, headOn, spec.style.ev, gfx, liveryOn, 1.0);
      const swLocal = mat4TranslateRotate([-0.34, 0.87, 0.42], 0, -0.22, -r.steer * 2.1);
      const swWorld = mat4Multiply(bodyMat, swLocal);
      drawCarMesh(STEER_WHEEL_MESH, swWorld, vp, camPos, paint, 0, 0, spec.style.ev, gfx, 0, 1.0);
      continue;
    }

    const bodyLod = (r.isPlayer || (!isStrada && camDist < 55)) ? cm.bodyHi : cm.bodyLo;
    drawCarMesh(bodyLod, bodyMat, vp, camPos, paint, brakeGlow, headOn, spec.style.ev, gfx, liveryOn, 1.0);

    // Swappable rear spoiler attached to chassis
    if (!isCustom && !isStrada) {
      const spIdx = r.isPlayer ? state.spoilerIdx : r.spoilerIdx;
      const spMesh = SPOILER_MESHES[spIdx];
      if (spMesh && spMesh.count > 0) {
        const hl = spec.style.length * 0.5;
        const spMat = mat4Multiply(bodyMat, mat4TranslateRotate([0, 0, -hl + 0.22], 0, 0, 0));
        drawCarMesh(spMesh, spMat, vp, camPos, paint, 0, 0, false, gfx, 0, 1.0);
      }
    }

    // 4 Separate Animated Wheels (steering + speed spin + vertical suspension bounce) + Stationary Brake Calipers!
    const whIdx = r.isPlayer ? state.wheelIdx : r.wheelIdx;
    const defaultWheelMesh = WHEEL_MESHES[whIdx];
    for (let wi = 0; wi < cm.wheelOffsets.length; wi++) {
      const [wx, wy, wz, isFront] = cm.wheelOffsets[wi];
      const bump = (r.wheelBump && r.wheelBump[wi]) ? r.wheelBump[wi] : 0;
      const wPos = mat4MulPoint(bodyMat, [wx, wy + bump, wz]);
      const steerYaw = isFront ? r.steer * 0.42 : 0;
      const wm = mat4TranslateRotate(wPos, r.yaw + steerYaw, r.wheelSpin, 0);
      const wheelMesh = isStrada ? (r.isPlayer ? cm.wheels[wi] : cm.wheelsLo[wi])
        : ((isCustom && cm.wheels && cm.wheels[wi]) ? cm.wheels[wi] : defaultWheelMesh);
      drawCarMesh(wheelMesh, wm, vp, camPos, paint, 0, 0, false, gfx, 0, 1.0);
      // Stationary gold/bronze Brembo caliper (steers with front knuckle, does NOT spin with wheel!)
      if (!isCustom && !isStrada && camDist < 70) {
        const calMat = mat4TranslateRotate(wPos, r.yaw + steerYaw, 0, 0);
        drawCarMesh(CALIPER_MESH, calMat, vp, camPos, paint, 0, 0, false, gfx, 0, 1.0);
      }
    }
  }

  // 2d) Boid flock (separation, alignment, cohesion)
  updateBoids(Math.min(dt, 0.05), p);

  // 2e) Particles, Sakura Petals, Additive Glow Flares & Rain
  gl.enable(gl.BLEND);
  gl.depthMask(false);
  gl.useProgram(fxProg);

  gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
  fxReset();
  for (let i = particles.length - 1; i >= 0; i--) {
    const pt = particles[i];
    if (pt.r > 0.9 && pt.g < 0.7 && pt.b < 0.3) continue;
    if (pt.b > 0.9 && pt.r < 0.35) continue;
    const a = pt.a * clamp(pt.life / pt.maxLife, 0, 1);
    fxBillboard(pt.pos, pt.size, camRight, camUp, pt.r, pt.g, pt.b, a);
  }
  flushFX(vp, TEX_SMOKE);

  fxReset();
  for (const b of boids) {
    const f = normalize3(b.v), r = normalize3(cross3(f, [0, 1, 0]));
    const flap = Math.sin(state.time * 9 + b.ph) * 0.55;
    const nose = add3(b.p, scale3(f, 0.22)), tail = sub3(b.p, scale3(f, 0.18));
    for (const side of [-1, 1]) {
      const tip = add3(add3(b.p, scale3(r, side * 0.46)), [0, flap * 0.4, 0]);
      fxQuad(nose, tip, tail, tail, 0.10, 0.09, 0.13, 0.95);
    }
  }
  flushFX(vp, TEX_WHITE);

  fxReset();
  const petalShow = ((state.weather === 'sakura') ? 1.0 : (TRACK.pts[p.trackIdx].biome === 3 ? 0.55 : 0.12)) * gfx.petalMul;
  const pCount = Math.floor(petals.length * petalShow);
  for (let i = 0; i < pCount; i++) {
    const pt = petals[i];
    const flutter = Math.sin(state.time * 2.5 + pt.ph) * 0.25;
    fxBillboard([p.pos[0] + pt.x, p.pos[1] + pt.y + flutter, p.pos[2] + pt.z], pt.s, camRight, camUp, 1.0, 0.78, 0.88, 0.9);
  }
  flushFX(vp, TEX_PETAL);

  gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
  fxReset();
  for (const pt of particles) {
    if ((pt.r > 0.9 && pt.g < 0.7 && pt.b < 0.3) || (pt.b > 0.9 && pt.r < 0.35) || (pt.r > 0.9 && pt.g > 0.7 && pt.b < 0.3)) {
      const a = pt.a * clamp(pt.life / pt.maxLife, 0, 1);
      fxBillboard(pt.pos, pt.size, camRight, camUp, pt.r, pt.g, pt.b, a);
    }
  }
  for (const r of racers) {
    if (r.isPlayer && inCockpit) continue;
    const m = mat4TranslateRotate(r.pos, r.yaw, r.pitch, r.roll);
    const hl = CARS[r.carIdx].style.length * 0.5;
    const hw = CARS[r.carIdx].style.width * 0.32;
    const brk = clamp(Math.max(r.brake, r.handbrake ? 0.95 : 0), 0, 1);
    const tailAlpha = lerp(0.04 + tod.night * 0.40, 0.80, brk);
    const tailSize = lerp(0.45, 0.96, brk);
    fxBillboard(mat4MulPoint(m, [-hw, 0.70, -hl-0.08]), tailSize, camRight, camUp, 1.0, 0.08, 0.18, tailAlpha);
    fxBillboard(mat4MulPoint(m, [ hw, 0.70, -hl-0.08]), tailSize, camRight, camUp, 1.0, 0.08, 0.18, tailAlpha);
    if (headOn > 0.2 && (camPos[0] - r.pos[0]) * Math.sin(r.yaw) + (camPos[2] - r.pos[2]) * Math.cos(r.yaw) > 0) {
      const ha = clamp(tod.night * 0.60 - 0.08, 0, 0.55);
      fxBillboard(mat4MulPoint(m, [-hw, 0.54, hl+0.05]), 0.62, camRight, camUp, 0.88, 0.96, 1.0, ha);
      fxBillboard(mat4MulPoint(m, [ hw, 0.54, hl+0.05]), 0.62, camRight, camUp, 0.88, 0.96, 1.0, ha);
    }
  }
  flushFX(vp, TEX_SMOKE);

  if (state.weather === 'rain') {
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    fxReset();
    for (const rd of rainDrops) {
      const rp = [p.pos[0] + rd.x, p.pos[1] + rd.y, p.pos[2] + rd.z];
      const top = [rp[0] + 0.12, rp[1] + 1.5, rp[2]];
      const side = scale3(camRight, 0.028);
      fxQuad(sub3(rp, side), add3(rp, side), add3(top, side), sub3(top, side), 0.78, 0.88, 1.0, 0.42);
    }
    flushFX(vp, TEX_WHITE);
  }
  gl.depthMask(true);
  gl.disable(gl.BLEND);

  // PASS 3: Post-Processing (Bright-Pass + Separable Blur Bloom + ACES + FXAA + Color Grade + Motion Blur)
  if (usePost) {
    gl.disable(gl.DEPTH_TEST);
    if (gfx.bloom) {
      // Bright extract
      gl.bindFramebuffer(gl.FRAMEBUFFER, postState.bloomFboA);
      gl.viewport(0, 0, postState.bw, postState.bh);
      gl.useProgram(brightProg);
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, postState.sceneTex);
      gl.uniform1i(gl.getUniformLocation(brightProg, 'uScene'), 0);
      drawQuad(brightProg);

      // Horizontal blur
      gl.bindFramebuffer(gl.FRAMEBUFFER, postState.bloomFboB);
      gl.useProgram(blurProg);
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, postState.bloomTexA);
      gl.uniform1i(gl.getUniformLocation(blurProg, 'uTex'), 0);
      gl.uniform2f(gl.getUniformLocation(blurProg, 'uDir'), 1.25 / postState.bw, 0.0);
      drawQuad(blurProg);

      // Vertical blur
      gl.bindFramebuffer(gl.FRAMEBUFFER, postState.bloomFboA);
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, postState.bloomTexB);
      gl.uniform2f(gl.getUniformLocation(blurProg, 'uDir'), 0.0, 1.25 / postState.bh);
      drawQuad(blurProg);
    }

    // Final Screen Composite
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, w, h);
    gl.useProgram(compositeProg);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, postState.sceneTex);
    gl.uniform1i(gl.getUniformLocation(compositeProg, 'uScene'), 0);
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, postState.bloomTexA);
    gl.uniform1i(gl.getUniformLocation(compositeProg, 'uBloom'), 1);
    gl.uniform2f(gl.getUniformLocation(compositeProg, 'uInvRes'), 1.0 / w, 1.0 / h);
    gl.uniform1f(gl.getUniformLocation(compositeProg, 'uBloomStr'), gfx.bloom ? (0.22 + tod.night * 0.42) : 0.0);
    gl.uniform1f(gl.getUniformLocation(compositeProg, 'uFxaaOn'), gfx.fxaa ? 1.0 : 0.0);
    const mbAmt = 0.0;
    gl.uniform1f(gl.getUniformLocation(compositeProg, 'uMotionBlur'), mbAmt);
    gl.uniform1f(gl.getUniformLocation(compositeProg, 'uNight'), tod.night);
    gl.uniform3fv(gl.getUniformLocation(compositeProg, 'uGradeTint'), GRADE_TINTS[state.tod] || [1, 1, 1]);
    gl.uniform1f(gl.getUniformLocation(compositeProg, 'uVignette'), state.screen === 'start' ? 0.16 : 0.26);
    gl.uniform1f(gl.getUniformLocation(compositeProg, 'uRain'), state.weather === 'rain' ? 1.0 : 0.0);
    gl.uniform1f(gl.getUniformLocation(compositeProg, 'uTime'), state.time % 600);
    const depthOn = gfxQuality === 'high' && !!postState.sceneDepthTex;
    gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, depthOn ? postState.sceneDepthTex : null);
    gl.uniform1i(gl.getUniformLocation(compositeProg, 'uDepth'), 2);
    gl.uniform1f(gl.getUniformLocation(compositeProg, 'uSSAO'), depthOn ? 1.0 : 0.0);
    const dofOn = depthOn && (state.screen === 'start' ? state.showroomCam !== 5 : state.camMode === 4);
    gl.uniform1f(gl.getUniformLocation(compositeProg, 'uDofFocus'),
      dofOn ? Math.max(3, Math.hypot(camPos[0] - p.pos[0], camPos[1] - p.pos[1], camPos[2] - p.pos[2])) : 0.0);
    drawQuad(compositeProg);
    // unbind so the depth texture is never sampled while it is being rendered to
    gl.bindTexture(gl.TEXTURE_2D, null);
    gl.activeTexture(gl.TEXTURE0);
    gl.enable(gl.DEPTH_TEST);
  }
}

/* =====================================================================
   14. 2D OVERLAYS: MINIMAP, SPEED LINES, RAIN GLASS, HUD UPDATE
   ===================================================================== */
const mmCanvas = document.getElementById('minimap');
const mmCtx = mmCanvas.getContext('2d');
const slCanvas = document.getElementById('fx-speedlines');
const slCtx = slCanvas.getContext('2d');

function drawMinimap() {
  const w = mmCanvas.width, h = mmCanvas.height;
  mmCtx.clearRect(0, 0, w, h);
  const isRoam = state.mode === 'roam';
  const b = TRACK.bounds;
  const span = isRoam ? 2320 : (Math.max(b.maxX - b.minX, b.maxZ - b.minZ) + 70);
  const cx = isRoam ? -140 : ((b.minX + b.maxX) * 0.5);
  const cz = isRoam ? -150 : ((b.minZ + b.maxZ) * 0.5);
  const s = (w - 30) / span;
  const toM = (x, z) => [w*0.5 + (x - cx)*s, h*0.5 + (z - cz)*s];

  mmCtx.lineCap = 'round'; mmCtx.lineJoin = 'round';

  // Open-world interconnected branch roads & Alpine Lake (visible in Free Roam!)
  if (isRoam) {
    // Alpine Mountain Lake basin
    const [lkx, lky] = toM(ALPINE_LAKE.x, ALPINE_LAKE.z);
    mmCtx.save();
    mmCtx.fillStyle = 'rgba(42, 168, 224, 0.52)';
    mmCtx.strokeStyle = 'rgba(130, 222, 255, 0.65)';
    mmCtx.lineWidth = 1.4;
    mmCtx.beginPath();
    mmCtx.ellipse(lkx, lky, ALPINE_LAKE.r * 1.15 * s, ALPINE_LAKE.r * 0.96 * s, 0, 0, Math.PI * 2);
    mmCtx.fill(); mmCtx.stroke();
    mmCtx.restore();

    const roadColor = (rd) => rd.isFlyover ? '#9be7ff' : rd.isBridge ? '#ffd166' : rd.surface === 'dirt' ? '#d98a42' : rd.surface === 'gravel' ? '#d8c3a5' : rd.biome === 2 ? '#6ee7ff' : rd.biome === 6 ? '#74d680' : '#a8e6a1';
    for (const rd of OPEN_WORLD.roads) {
      mmCtx.beginPath();
      for (let i = 0; i < rd.pts.length; i++) {
        const [mx, my] = toM(rd.pts[i].pos[0], rd.pts[i].pos[2]);
        if (i === 0) mmCtx.moveTo(mx, my); else mmCtx.lineTo(mx, my);
      }
      mmCtx.strokeStyle = 'rgba(0,0,0,0.45)';
      mmCtx.lineWidth = (rd.isBridge || rd.isFlyover) ? 8 : (rd.surface === 'dirt' || rd.surface === 'gravel' ? 5.2 : 6.5); mmCtx.stroke();
      mmCtx.strokeStyle = roadColor(rd);
      mmCtx.lineWidth = (rd.isBridge || rd.isFlyover) ? 4.4 : (rd.surface === 'dirt' || rd.surface === 'gravel' ? 2.6 : 3.4); mmCtx.stroke();

      // Highlight mountain tunnel section in amber
      if (rd.tunnelRange) {
        mmCtx.beginPath();
        for (let i = rd.tunnelRange[0]; i <= Math.min(rd.tunnelRange[1], rd.pts.length - 1); i++) {
          const [mx, my] = toM(rd.pts[i].pos[0], rd.pts[i].pos[2]);
          if (i === rd.tunnelRange[0]) mmCtx.moveTo(mx, my); else mmCtx.lineTo(mx, my);
        }
        mmCtx.strokeStyle = '#ff9800';
        mmCtx.lineWidth = 5.0; mmCtx.stroke();
      }
    }
  }

  // Main highway loop outline & road ribbon
  mmCtx.beginPath();
  for (let i = 0; i < TRACK.N; i += 2) {
    const [mx, my] = toM(TRACK.pts[i].pos[0], TRACK.pts[i].pos[2]);
    if (i === 0) mmCtx.moveTo(mx, my); else mmCtx.lineTo(mx, my);
  }
  mmCtx.closePath();
  mmCtx.strokeStyle = 'rgba(255,255,255,0.22)';
  mmCtx.lineWidth = isRoam ? 7 : 10; mmCtx.stroke();
  mmCtx.strokeStyle = 'rgba(255,255,255,0.85)';
  mmCtx.lineWidth = isRoam ? 3.8 : 5; mmCtx.stroke();

  if (isRoam) {
    // Intersection junction markers
    mmCtx.fillStyle = 'rgba(255,255,255,0.92)';
    for (const ix of OPEN_WORLD.intersections) {
      const [jx, jy] = toM(ix.pos[0], ix.pos[2]);
      mmCtx.beginPath(); mmCtx.arc(jx, jy, 2.8, 0, Math.PI*2); mmCtx.fill();
    }
    // Compact district labels
    mmCtx.font = '700 9px Inter, sans-serif';
    mmCtx.textAlign = 'center';
    mmCtx.fillStyle = 'rgba(255,255,255,0.78)';
    const lbls = [
      ['CITY', 450, 115],
      ['FLYOVER', 645, 225],
      ['LAKE', -675, -18],
      ['COUNTRY', -940, 215],
      ['TUNNEL', -770, -960],
      ['GRAVEL', -420, -830],
      ['BRIDGE', -600, -370]
    ];
    for (const [t, lx, lz] of lbls) {
      const [tx, ty] = toM(lx, lz);
      mmCtx.fillText(t, tx, ty);
    }
  }

  // Start line dot
  const [sx, sy] = toM(TRACK.pts[0].pos[0], TRACK.pts[0].pos[2]);
  mmCtx.fillStyle = '#ff2e63';
  mmCtx.beginPath(); mmCtx.arc(sx, sy, isRoam ? 4 : 5, 0, Math.PI*2); mmCtx.fill();

  // Rival dots
  for (const r of racers) {
    if (r.isPlayer) continue;
    const [rx, ry] = toM(r.pos[0], r.pos[2]);
    mmCtx.fillStyle = '#38d8ff';
    mmCtx.beginPath(); mmCtx.arc(rx, ry, 4.8, 0, Math.PI*2); mmCtx.fill();
  }
  // Player arrow
  if (player) {
    const [px, py] = toM(player.pos[0], player.pos[2]);
    mmCtx.save();
    mmCtx.translate(px, py);
    mmCtx.rotate(Math.atan2(Math.sin(player.yaw), -Math.cos(player.yaw)) + Math.PI);
    mmCtx.fillStyle = '#ff2e63';
    mmCtx.strokeStyle = '#fff';
    mmCtx.lineWidth = 2;
    mmCtx.beginPath();
    mmCtx.moveTo(0, -10); mmCtx.lineTo(7, 8); mmCtx.lineTo(0, 4); mmCtx.lineTo(-7, 8); mmCtx.closePath();
    mmCtx.fill(); mmCtx.stroke();
    mmCtx.restore();
  }
}

function drawSpeedLines(speedKmh, boostAmt) {
  slCanvas.style.opacity = '0'; return; // streak overlay turned off
  const b = clamp(typeof boostAmt === 'number' ? boostAmt : (boostAmt ? 1 : 0), 0, 1);
  const intensity = clamp((speedKmh - 205) / 135, 0, 0.7) + b * 0.58;
  slCanvas.style.opacity = clamp(intensity, 0, 0.88).toFixed(2);
  if (intensity < 0.05) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  const w = Math.floor(window.innerWidth * dpr), h = Math.floor(window.innerHeight * dpr);
  if (slCanvas.width !== w || slCanvas.height !== h) { slCanvas.width = w; slCanvas.height = h; }
  slCtx.clearRect(0, 0, w, h);
  const cx = w*0.5, cy = h*0.5;
  slCtx.strokeStyle = b > 0.2 ? `rgba(130, 238, 255, ${(0.32 + b * 0.36).toFixed(2)})` : 'rgba(255, 255, 255, 0.36)';
  slCtx.lineWidth = (1.5 + b * 0.6) * dpr;
  for (let i = 0; i < 22; i++) {
    const ang = (i / 22) * Math.PI * 2 + state.time * (1.4 + b * 1.2);
    const r0 = Math.min(w, h) * (0.34 + ((i*37)%10)*0.02);
    const r1 = Math.max(w, h) * 0.75;
    slCtx.beginPath();
    slCtx.moveTo(cx + Math.cos(ang)*r0, cy + Math.sin(ang)*r0);
    slCtx.lineTo(cx + Math.cos(ang)*r1, cy + Math.sin(ang)*r1);
    slCtx.stroke();
  }
}

function fmtTime(sec) {
  if (!isFinite(sec)) return '--:--.--';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  const cs = Math.floor((sec % 1) * 100);
  return `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}.${String(cs).padStart(2,'0')}`;
}
function ordinal(n) { return n === 1 ? 'ST' : (n === 2 ? 'ND' : (n === 3 ? 'RD' : 'TH')); }

function updateHUD() {
  if (!player) return;
  const speedKmh = Math.round(Math.hypot(player.vx, player.vz) * 3.6);
  if (speedKmh > state.topSpeedKmh) state.topSpeedKmh = speedKmh;

  document.getElementById('speed-val').textContent = speedKmh;
  const gEl = document.getElementById('gear-badge');
  gEl.textContent = player.gear === -1 ? 'R' : (speedKmh < 1 && player.throttle < 0.1 ? 'N' : player.gear);
  gEl.classList.toggle('redline', player.rpm > 0.90);

  const arcLen = 365;
  document.getElementById('rpm-arc').setAttribute('stroke-dashoffset', (arcLen * (1 - clamp(player.rpm, 0, 1))).toFixed(1));
  document.getElementById('nitro-fill').style.width = `${player.nitro.toFixed(1)}%`;
  document.getElementById('total-score').textContent = `${state.totalScore.toLocaleString()} PTS`;

  const biome = TRACK.pts[player.trackIdx].biome;
  document.getElementById('biome-name').textContent = (state.mode === 'roam' && player.districtName) ? player.districtName : (BIOME_NAMES[biome] || 'HORIZON JAPAN');
  const spMeta = SURFACE_PHYSICS[player.surfaceType || 'asphalt'] || SURFACE_PHYSICS.asphalt;
  const surfEl = document.getElementById('surface-name');
  if (surfEl) {
    surfEl.textContent = player.inShallowWater ? 'WATER' : spMeta.label;
    surfEl.style.color = player.inShallowWater ? '#7dd3fc' : spMeta.color;
  }
  const warpBar = document.getElementById('warp-bar');
  if (warpBar) warpBar.classList.toggle('show', state.mode === 'roam' && state.screen === 'racing');

  if (state.mode === 'race') {
    const sorted = [...racers].sort((a, b) => b.progress - a.progress);
    const pos = sorted.indexOf(player) + 1;
    document.getElementById('pos-num').innerHTML = `${pos}<small>${ordinal(pos)}</small>`;
    document.getElementById('pos-of').textContent = `/ ${racers.length}`;
    document.getElementById('lap-val').textContent = `${Math.min(player.lap, state.totalLaps)}/${state.totalLaps}`;
    document.getElementById('pos-panel').style.display = 'flex';
    document.getElementById('time-val').textContent = fmtTime(state.raceTime);
    document.getElementById('best-val').textContent = fmtTime(state.bestLap);
  } else {
    document.getElementById('pos-panel').style.display = 'none';
    document.getElementById('time-val').textContent = fmtTime(state.raceTime);
    document.getElementById('best-val').textContent = 'ROAM';
  }

  drawMinimap();
  drawSpeedLines(speedKmh, player.boostAmount);
}

let bannerTO = null;
function showBanner(msg) {
  const el = document.getElementById('banner-toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(bannerTO);
  bannerTO = setTimeout(() => el.classList.remove('show'), 1850);
}

function finishRace() {
  state.screen = 'finished';
  clearAllInputs();
  const sorted = [...racers].sort((a, b) => b.progress - a.progress);
  const pos = sorted.indexOf(player) + 1;
  document.getElementById('fin-pos').textContent = `${pos}${ordinal(pos)}`;
  document.getElementById('fin-time').textContent = fmtTime(state.raceTime);
  document.getElementById('fin-best').textContent = fmtTime(state.bestLap);
  document.getElementById('fin-score').textContent = state.totalScore.toLocaleString();
  document.getElementById('fin-top').textContent = `${state.topSpeedKmh} KM/H`;
  document.getElementById('finish-modal').classList.add('open');
  audio.playChime(1046, 0.45);
}

/* =====================================================================
   15. MAIN LOOP
   ===================================================================== */
let lastTs = performance.now();
let rwRecordAcc = 0;

/* Visual only: tyre spray thrown up on wet roads (reads car state, never writes it) */
let sprayAcc = 0;
function emitRoadSpray(dt) {
  if (state.weather !== 'rain' || state.screen !== 'racing' || state.rewinding) return;
  sprayAcc += dt;
  const step = gfxQuality === 'low' ? 0.11 : 0.05;
  if (sprayAcc < step) return;
  sprayAcc = 0;
  for (const r of racers) {
    const v = Math.hypot(r.vx, r.vz);
    if (v < 14 || Math.hypot(r.pos[0] - player.pos[0], r.pos[2] - player.pos[2]) > 70) continue;
    const s = Math.sin(r.yaw), c = Math.cos(r.yaw);
    for (const side of [-0.8, 0.8]) {
      spawnParticle([r.pos[0] - s * 1.9 + c * side, r.pos[1] + 0.25, r.pos[2] - c * 1.9 - s * side],
        [r.vx * 0.35 + (Math.random() - 0.5) * 2, 1.2 + Math.random() * 1.6, r.vz * 0.35 + (Math.random() - 0.5) * 2],
        0.2, 2.0, 0.35, 0.72, 0.77, 0.84, clamp((v - 14) / 140, 0.03, 0.11));
    }
  }
}

/* Lower the preset if the device cannot hold ~24 fps (never overrides a manual choice) */
const perf = { last: 0, frames: 0, ms: 0, warm: 0 };
let gfxManual = false;
try { gfxManual = localStorage.getItem('horizon6_gfx_manual') === '1'; } catch {}
function autoQuality(now) {
  const gap = now - perf.last;
  perf.last = now;
  if (gfxManual || gfxQuality === 'ultra' || state.screen !== 'racing' || document.hidden || gap <= 0 || gap > 500) { perf.frames = 0; perf.ms = 0; return; }
  perf.warm += gap;
  if (perf.warm < 3000) return;
  perf.frames++; perf.ms += gap;
  if (perf.ms < 5000) return;
  const fps = perf.frames * 1000 / perf.ms;
  perf.frames = 0; perf.ms = 0;
  const at = GFX_ORDER.indexOf(gfxQuality);
  if (fps < 24 && at > 0) { applyGraphicsQuality(GFX_ORDER[at - 1], true); perf.warm = 0; }
}
function setManualGfx() {
  gfxManual = true;
  try { localStorage.setItem('horizon6_gfx_manual', '1'); } catch {}
}
gl.canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); });
gl.canvas.addEventListener('webglcontextrestored', () => { location.reload(); });

function tick(now) {
  const dt = clamp((now - lastTs) / 1000, 0.001, 0.05);
  lastTs = now;
  state.time += dt;

  // Ambient falling petals & rain motion
  for (const pt of petals) {
    pt.x += pt.vx * dt; pt.y += pt.vy * dt; pt.z += pt.vz * dt;
    if (pt.y < -1) pt.y = 24;
    if (pt.x < -35) pt.x = 35;
    if (pt.z < -35) pt.z = 35;
    if (pt.z > 35) pt.z = -35;
  }
  for (const rd of rainDrops) {
    rd.y -= rd.sp * dt;
    if (rd.y < -1) rd.y = 25;
  }

  // Particles & skids decay
  for (let i = particles.length - 1; i >= 0; i--) {
    const pt = particles[i];
    pt.life -= dt;
    if (pt.life <= 0) { particles.splice(i, 1); continue; }
    pt.pos[0] += pt.vel[0] * dt;
    pt.pos[1] += pt.vel[1] * dt;
    pt.pos[2] += pt.vel[2] * dt;
    pt.size = Math.max(0.05, pt.size + pt.grow * dt);
  }
  for (let i = skids.length - 1; i >= 0; i--) {
    skids[i].life -= dt * 0.08;
    if (skids[i].life <= 0) skids.splice(i, 1);
  }

  // Gameplay states
  if (state.screen === 'countdown') {
    state.countdownTimer -= dt;
    const cNum = Math.ceil(state.countdownTimer);
    if (cNum !== state.lastCountdownNum && cNum >= 0) {
      state.lastCountdownNum = cNum;
      const el = document.getElementById('countdown-text');
      if (cNum > 0 && cNum <= 3) {
        el.textContent = cNum;
        el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop');
        audio.playChime(523, 0.18);
      } else if (cNum === 0) {
        el.textContent = 'GO!';
        el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop');
        audio.playChime(1046, 0.35);
        state.screen = 'racing';
        setTimeout(() => { el.classList.remove('pop'); }, 650);
      }
    }
    const pInp = getPlayerInputs();
    stepRacer(player, pInp, dt, false);
    audio.update(true, CARS[player.carIdx], player.rpm, player.throttle, 0, 0, 0, state.weather === 'rain');
  } else if (state.screen === 'racing') {
    const pInp = getPlayerInputs();
    if (pInp.rewind && rewindBuf.length > 1) {
      state.rewinding = true;
      const snap = rewindBuf.pop();
      player.pos[0] = snap.px; player.pos[1] = snap.py; player.pos[2] = snap.pz;
      player.vx = snap.vx; player.vz = snap.vz;
      player.yaw = snap.yaw; player.yawRate = snap.yawRate || 0;
      player.trackIdx = snap.idx;
      player.steer = snap.steer || 0;
      player.throttle = snap.throttle || 0;
      player.brake = snap.brake || 0;
      player.driftFactor = snap.driftFactor || 0;
      player.boostAmount = snap.boostAmount || 0;
      player.nitro = snap.nitro !== undefined ? snap.nitro : player.nitro;
      player.gear = snap.gear || player.gear;
      player.lastGear = player.gear;
      player.longAccel = snap.longAccel || 0;
      player.prevVFwd = snap.prevVFwd || 0;
      player.skidPrevL = null; player.skidPrevR = null;
      document.getElementById('fx-rewind').classList.add('active');
    } else {
      state.rewinding = false;
      document.getElementById('fx-rewind').classList.remove('active');
      state.raceTime += dt;
      for (const r of racers) {
        stepRacer(r, r.isPlayer ? pInp : getAIInputs(r, dt), dt, true);
      }
      resolveCarCollisions();
      updateSkillChain(dt);
      rwRecordAcc += dt;
      if (rwRecordAcc >= 0.05) {
        rwRecordAcc = 0;
        rewindBuf.push({
          px: player.pos[0], py: player.pos[1], pz: player.pos[2],
          vx: player.vx, vz: player.vz, yaw: player.yaw, yawRate: player.yawRate,
          idx: player.trackIdx, steer: player.steer, throttle: player.throttle,
          brake: player.brake, driftFactor: player.driftFactor, boostAmount: player.boostAmount,
          nitro: player.nitro, gear: player.gear, longAccel: player.longAccel, prevVFwd: player.prevVFwd
        });
        if (rewindBuf.length > 90) rewindBuf.shift();
      }
    }
    const spdKmh = Math.hypot(player.vx, player.vz) * 3.6;
    audio.update(true, CARS[player.carIdx], player.rpm, player.throttle, player.slip, spdKmh, player.boostAmount, state.weather === 'rain');
    updateHUD();
  } else {
    audio.update(false, CARS[0], 0, 0, 0, 0, 0, false);
  }

  emitRoadSpray(dt);
  autoQuality(now);
  renderScene(dt);
  requestAnimationFrame(tick);
}

/* =====================================================================
   16. UI WIRING — GARAGE, PAINTS, TIME, WEATHER, CAMERA
   ===================================================================== */
function syncCustomButtons() {
  document.querySelectorAll('#wheel-group button').forEach(b =>
    b.classList.toggle('active', Number(b.dataset.wheel) === state.wheelIdx));
  document.querySelectorAll('#spoiler-group button').forEach(b =>
    b.classList.toggle('active', Number(b.dataset.spoiler) === state.spoilerIdx));
  document.querySelectorAll('#livery-group button').forEach(b =>
    b.classList.toggle('active', Number(b.dataset.livery) === state.livery));
}

function renderGarageUI() {
  const cards = document.getElementById('car-cards');
  cards.innerHTML = '';
  CARS.forEach((c, idx) => {
    const el = document.createElement('button');
    el.className = 'car-card' + (idx === state.carIdx && !state.customGLB ? ' active' : '');
    el.innerHTML = `<div class="inner">
      <div class="c-class">${c.cls}</div>
      <div class="c-name">${c.name}</div>
      <div class="c-stats">${c.statSpd} KM/H • ${c.statAcc} • HND ${c.statHnd}</div>
    </div>`;
    el.onclick = () => {
      state.carIdx = idx;
      state.customGLB = null;
      const glbSt = document.getElementById('glb-status');
      if (glbSt) glbSt.textContent = '';
      if (c.defaultPaint !== undefined) state.paintIdx = c.defaultPaint;
      if (c.defaultWheel !== undefined) state.wheelIdx = c.defaultWheel;
      if (c.defaultSpoiler !== undefined) state.spoilerIdx = c.defaultSpoiler;
      if (c.defaultLivery !== undefined) state.livery = c.defaultLivery;
      if (player) {
        player.carIdx = idx;
        player.paintIdx = state.paintIdx;
        player.wheelIdx = state.wheelIdx;
        player.spoilerIdx = state.spoilerIdx;
        player.livery = state.livery;
      }
      audio.init(); audio.playChime(587, 0.09);
      renderGarageUI();
    };
    cards.appendChild(el);
  });

  const sw = document.getElementById('paint-swatches');
  sw.innerHTML = '';
  PAINTS.forEach((pt, idx) => {
    const s = document.createElement('button');
    s.className = 'swatch' + (idx === state.paintIdx ? ' active' : '');
    s.style.background = pt.hex;
    s.title = pt.name;
    s.onclick = () => {
      state.paintIdx = idx;
      if (player) player.paintIdx = idx;
      renderGarageUI();
    };
    sw.appendChild(s);
  });
  syncCustomButtons();

  if (bestSaved) {
    document.getElementById('best-record').textContent = `BEST LAP  ${fmtTime(parseFloat(bestSaved))}`;
  }
}

document.querySelectorAll('#wheel-group button').forEach(btn => {
  btn.onclick = () => {
    state.wheelIdx = Number(btn.dataset.wheel);
    if (player) player.wheelIdx = state.wheelIdx;
    syncCustomButtons();
    audio.init(); audio.playChime(523, 0.06);
  };
});
document.querySelectorAll('#spoiler-group button').forEach(btn => {
  btn.onclick = () => {
    state.spoilerIdx = Number(btn.dataset.spoiler);
    if (player) player.spoilerIdx = state.spoilerIdx;
    syncCustomButtons();
    audio.init(); audio.playChime(659, 0.06);
  };
});
document.querySelectorAll('#livery-group button').forEach(btn => {
  btn.onclick = () => {
    state.livery = Number(btn.dataset.livery);
    if (player) player.livery = state.livery;
    syncCustomButtons();
    audio.init(); audio.playChime(587, 0.06);
  };
});
const glbFileInput = document.getElementById('glb-file');
document.getElementById('btn-load-glb').onclick = () => glbFileInput.click();
glbFileInput.onchange = e => {
  const file = e.target.files && e.target.files[0];
  if (file) loadVehicleGLBFromFile(file);
  glbFileInput.value = '';
};

document.querySelectorAll('#tod-group .chip').forEach(btn => {
  btn.onclick = () => {
    state.tod = btn.dataset.tod;
    document.querySelectorAll('#tod-group .chip').forEach(b => b.classList.toggle('active', b === btn));
  };
});
document.querySelectorAll('#weather-group .chip').forEach(btn => {
  btn.onclick = () => {
    state.weather = btn.dataset.weather;
    document.querySelectorAll('#weather-group .chip').forEach(b => b.classList.toggle('active', b === btn));
  };
});
document.querySelectorAll('#mode-group .chip').forEach(btn => {
  btn.onclick = () => {
    state.mode = btn.dataset.mode;
    document.querySelectorAll('#mode-group .chip').forEach(b => b.classList.toggle('active', b === btn));
  };
});

function startGame() {
  audio.init();
  clearAllInputs();
  audio.playChime(784, 0.18);
  state.showroomCam = 0;
  document.getElementById('start-screen').classList.add('hidden');
  document.getElementById('hud').classList.add('visible');
  document.getElementById('touch-controls').classList.add('enabled');
  document.getElementById('finish-modal').classList.remove('open');
  resetRace(state.mode);
}

function openGarage() {
  state.screen = 'start';
  state.showroomCam = 0;
  clearAllInputs();
  document.getElementById('start-screen').classList.remove('hidden');
  document.getElementById('hud').classList.remove('visible');
  document.getElementById('touch-controls').classList.remove('enabled');
  document.getElementById('finish-modal').classList.remove('open');
  document.getElementById('wrong-way').style.display = 'none';
  document.getElementById('fx-rewind').classList.remove('active');
}

function cycleCamera() {
  if (state.screen === 'start') {
    state.showroomCam = ((state.showroomCam || 0) + 1) % CAM_NAMES.length;
    const labels = ['AUTO ORBIT', 'ACTION 3/4', 'FRONT INSPECT', 'REAR INSPECT', 'SIDE INSPECT', 'COCKPIT VIEW'];
    showBanner(labels[state.showroomCam]);
    return;
  }
  state.camMode = (state.camMode + 1) % CAM_NAMES.length;
  showBanner(CAM_NAMES[state.camMode]);
}

document.getElementById('btn-drive').onclick = startGame;
document.getElementById('btn-race-again').onclick = startGame;
document.getElementById('btn-fin-garage').onclick = openGarage;
document.getElementById('btn-garage').onclick = openGarage;
document.getElementById('btn-cam').onclick = cycleCamera;
document.getElementById('btn-mute').onclick = () => {
  audio.init();
  const m = audio.toggleMute();
  document.getElementById('btn-mute').querySelector('span').textContent = m ? 'MUTED' : 'SFX';
};
document.getElementById('btn-tod').onclick = () => {
  const next = TOD_ORDER[(TOD_ORDER.indexOf(state.tod) + 1) % TOD_ORDER.length];
  state.tod = next;
  document.querySelectorAll('#tod-group .chip').forEach(b => b.classList.toggle('active', b.dataset.tod === next));
  showBanner(TOD_PRESETS[next].label);
};
document.getElementById('btn-weather').onclick = () => {
  const next = WEATHER_ORDER[(WEATHER_ORDER.indexOf(state.weather) + 1) % WEATHER_ORDER.length];
  state.weather = next;
  document.querySelectorAll('#weather-group .chip').forEach(b => b.classList.toggle('active', b.dataset.weather === next));
  showBanner(next.toUpperCase());
};

function applyGraphicsQuality(q, announce = true) {
  if (!GFX_PRESETS[q]) return;
  gfxQuality = q;
  try { localStorage.setItem('horizon6_gfx', q); } catch {}
  document.querySelectorAll('#gfx-group .chip').forEach(b => b.classList.toggle('active', b.dataset.gfx === q));
  const btn = document.getElementById('btn-gfx');
  if (btn) btn.querySelector('span').textContent = GFX_PRESETS[q].label;
  if (anisoExt) {
    const lvl = Math.min(GFX_PRESETS[q].aniso, maxAniso);
    for (const tex of [TEX_ROAD, TEX_ROAD_NRM, TEX_ROAD_RMA, TEX_CITY, TEX_CITY_NRM]) {
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texParameterf(gl.TEXTURE_2D, anisoExt.TEXTURE_MAX_ANISOTROPY_EXT, lvl);
    }
  }
  updatePbrAnisotropy();
  renderMaterialPanel();
  if (announce) showBanner(`GRAPHICS: ${GFX_PRESETS[q].label}`);
}

document.querySelectorAll('#gfx-group .chip').forEach(btn => {
  btn.onclick = () => { setManualGfx(); applyGraphicsQuality(btn.dataset.gfx, false); };
});
document.getElementById('btn-gfx').onclick = () => {
  setManualGfx();
  const next = GFX_ORDER[(GFX_ORDER.indexOf(gfxQuality) + 1) % GFX_ORDER.length];
  applyGraphicsQuality(next, true);
};

// Material Manager & Validator Panel Wiring
const matPanel = document.getElementById('mat-panel');
const matDirInput = document.getElementById('mat-dir-input');
const toggleMatPanel = () => {
  renderMaterialPanel();
  matPanel.classList.toggle('open');
};
document.getElementById('btn-mats-garage').onclick = toggleMatPanel;
document.getElementById('btn-mats-hud').onclick = toggleMatPanel;
document.getElementById('mp-close').onclick = () => matPanel.classList.remove('open');
document.getElementById('mp-import-dir').onclick = () => matDirInput.click();
matDirInput.onchange = e => {
  if (e.target.files && e.target.files.length) importTextureFolderFiles(e.target.files);
  matDirInput.value = '';
};
document.getElementById('mp-scan-http').onclick = scanLocalAssetsHTTP;
document.getElementById('mp-reload-cfg').onclick = loadMaterialConfigAndManifest;
const wetSlider = document.getElementById('mp-wet-slider');
const wetVal = document.getElementById('mp-wet-val');
wetSlider.oninput = () => {
  const v = Number(wetSlider.value);
  if (v < 0) {
    PBR_STATE.wetOverride = -1;
    wetVal.textContent = 'AUTO';
  } else {
    PBR_STATE.wetOverride = v / 100;
    wetVal.textContent = `${v}%`;
  }
};

// Expose read-only diagnostics for QA inspection
window.__HORIZON_GFX__ = () => ({
  quality: gfxQuality,
  caps: GFX_CAPS,
  shadowActive: shadowState.active,
  shadowSize: shadowState.size,
  postReady: postState.ready,
  pbr: {
    configSource: PBR_STATE.configSource,
    wetOverride: PBR_STATE.wetOverride,
    slots: Object.fromEntries(PBR_MAT_KEYS.map(k => [k, {
      ready: PBR_STATE.slots[k].ready,
      res: PBR_STATE.slots[k].resolution,
      vramMB: +(PBR_STATE.slots[k].vramBytes / (1024 * 1024)).toFixed(1),
      warnings: PBR_STATE.slots[k].warnings
    }]))
  },
  vehicle: {
    carId: CARS[state.carIdx].id,
    wheel: WHEEL_STYLES[state.wheelIdx],
    spoiler: SPOILER_STYLES[state.spoilerIdx],
    livery: !!state.livery,
    camMode: CAM_NAMES[state.camMode],
    customGLB: state.customGLB ? state.customGLB.name : null,
    parseGLBReady: typeof parseGLB === 'function'
  },
  props: {
    sakura: WORLD_MESHES.props.sakura.length,
    pine: WORLD_MESHES.props.pine.length,
    toro: WORLD_MESHES.props.toro.length,
    shrub: WORLD_MESHES.props.shrub.length,
    chevron: WORLD_MESHES.props.chevron.length,
    rock: WORLD_MESHES.props.rock.length,
    house: WORLD_MESHES.props.house.length,
    pole: WORLD_MESHES.props.pole.length
  },
  openWorld: {
    sizeKm: +((OPEN_WORLD.worldHalf * 2) / 1000).toFixed(2),
    mainLoopLenM: Math.round(TRACK.totalLen),
    branchRoads: OPEN_WORLD.roads.length,
    branchLenM: Math.round(OPEN_WORLD.totalBranchLen),
    intersections: OPEN_WORLD.intersections.length,
    totalChunks: OPEN_WORLD.streamStats.totalChunks,
    propChunks: OPEN_WORLD.propChunks ? OPEN_WORLD.propChunks.size : 0,
    activeChunks: OPEN_WORLD.streamStats.activeChunks,
    hdrisLoaded: PH_MODELS.hdrisLoaded,
    modelsLoaded: OPEN_WORLD.streamStats.modelsLoaded,
    modelsTotal: OPEN_WORLD.streamStats.modelsTotal,
    phInstances: OPEN_WORLD.streamStats.phInstances,
    activePhDraws: PH_MODELS.activeDraws,
    playerDistrict: player ? (player.districtName || BIOME_NAMES[TRACK.pts[player.trackIdx].biome]) : null,
    playerSurface: player ? (player.inShallowWater ? 'water' : (player.surfaceType || 'asphalt')) : null,
    playerPos: player ? player.pos.map(v => +v.toFixed(1)) : null,
    landmarks: ['flyover', 'tunnel', 'lake', 'bridge', 'dirt_lake_trail', 'gravel_mountain_pass']
  },
  ssaoDepth: !!postState.sceneDepthTex,
  glError: gl.getError()
});

// Fast-travel warp buttons for instant Open-World landmark exploration
function warpToLandmark(key) {
  const wp = OPEN_WORLD.warpPoints && OPEN_WORLD.warpPoints[key];
  if (!wp || !player || state.mode !== 'roam') return;
  player.pos = [wp.pos[0], wp.pos[1] + 0.15, wp.pos[2]];
  player.yaw = wp.yaw;
  player.vx = 0; player.vz = 0; player.yawRate = 0;
  player.pitch = 0; player.roll = 0; player.driftFactor = 0;
  player.districtName = wp.district;
  const fx = Math.sin(player.yaw), fz = Math.cos(player.yaw);
  state.camPos = [player.pos[0] - fx * 8.5, player.pos[1] + 3.2, player.pos[2] - fz * 8.5];
  state.camLook = [player.pos[0] + fx * 5, player.pos[1] + 1.0, player.pos[2] + fz * 5];
  state.camYawBlend = player.yaw;
  showBanner(wp.district);
}
window.__HORIZON_WARP__ = warpToLandmark;
document.querySelectorAll('.warp-btn').forEach(btn => {
  btn.onclick = () => warpToLandmark(btn.dataset.warp);
});

// Boot showroom immediately on load (ULTRA on desktop / balanced on Android + PBR + Poly Haven assets)
applyGraphicsQuality(gfxQuality, false);
renderGarageUI();
resetRace('start');
loadMaterialConfigAndManifest();
loadPolyHavenOpenWorldAssets();
requestAnimationFrame(tick);
})();
