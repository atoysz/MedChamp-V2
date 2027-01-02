import { useEffect, useMemo } from 'react';
import { useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useAnatoLabStore } from '../../store/useAnatoLabStore';
import { ACTIVE_CLIP_PLANES, EMPTY_CLIP_PLANES } from './clippingPlane';

interface VerticalStation {
  y: number;
  cx: number;
  cz: number;
  rx: number;
  rzFront: number;
  rzBack: number;
  /** Optional surface sculpting hook: returns additive [dx, dy, dz] displacement at angle theta */
  sculpt?: (theta: number, x: number, z: number) => [number, number, number];
}

/**
 * Smooth Catmull-Rom / cubic-like hermite interpolation across vertical anatomical stations
 * to produce continuous, watertight organic lofted human body geometry (zero primitive seams).
 */
function sampleStation(stations: VerticalStation[], tNorm: number): {
  y: number;
  cx: number;
  cz: number;
  rx: number;
  rzFront: number;
  rzBack: number;
  idxFloat: number;
} {
  const n = stations.length;
  const scaled = THREE.MathUtils.clamp(tNorm, 0, 1) * (n - 1);
  const i1 = Math.min(Math.floor(scaled), n - 2);
  const i0 = Math.max(0, i1 - 1);
  const i2 = Math.min(n - 1, i1 + 1);
  const i3 = Math.min(n - 1, i1 + 2);
  const u = scaled - i1;

  const catmull = (p0: number, p1: number, p2: number, p3: number) => {
    const u2 = u * u;
    const u3 = u2 * u;
    return (
      0.5 *
      (2 * p1 +
        (-p0 + p2) * u +
        (2 * p0 - 5 * p1 + 4 * p2 - p3) * u2 +
        (-p0 + 3 * p1 - 3 * p2 + p3) * u3)
    );
  };

  return {
    y: catmull(stations[i0].y, stations[i1].y, stations[i2].y, stations[i3].y),
    cx: catmull(stations[i0].cx, stations[i1].cx, stations[i2].cx, stations[i3].cx),
    cz: catmull(stations[i0].cz, stations[i1].cz, stations[i2].cz, stations[i3].cz),
    rx: Math.max(0.0005, catmull(stations[i0].rx, stations[i1].rx, stations[i2].rx, stations[i3].rx)),
    rzFront: Math.max(
      0.0005,
      catmull(stations[i0].rzFront, stations[i1].rzFront, stations[i2].rzFront, stations[i3].rzFront)
    ),
    rzBack: Math.max(
      0.0005,
      catmull(stations[i0].rzBack, stations[i1].rzBack, stations[i2].rzBack, stations[i3].rzBack)
    ),
    idxFloat: scaled,
  };
}

function buildAnatomicalLoft(
  stations: VerticalStation[],
  verticalSegs: number,
  radialSegs: number,
  options?: {
    capBottom?: boolean;
    capTop?: boolean;
    sculptFn?: (
      y: number,
      theta: number,
      x: number,
      z: number,
      tNorm: number
    ) => [number, number, number];
  }
): THREE.BufferGeometry {
  const capBottom = options?.capBottom ?? true;
  const capTop = options?.capTop ?? true;
  const sculptFn = options?.sculptFn;

  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let i = 0; i <= verticalSegs; i++) {
    const tNorm = i / verticalSegs;
    const st = sampleStation(stations, tNorm);

    let capScale = 1;
    if (capBottom && i === 0) capScale = 0.001;
    else if (capTop && i === verticalSegs) capScale = 0.001;

    for (let j = 0; j <= radialSegs; j++) {
      const u = j / radialSegs;
      // theta = 0 -> anterior (+Z), PI/2 -> anatomical left (+X), PI -> posterior (-Z), 3PI/2 -> right (-X)
      const theta = u * Math.PI * 2;
      const sinT = Math.sin(theta);
      const cosT = Math.cos(theta);

      const rz = cosT >= 0 ? st.rzFront : st.rzBack;
      let x = st.cx + sinT * st.rx * capScale;
      let y = st.y;
      let z = st.cz + cosT * rz * capScale;

      if (sculptFn && capScale > 0.01) {
        const [dx, dy, dz] = sculptFn(y, theta, x, z, tNorm);
        x += dx;
        y += dy;
        z += dz;
      }

      positions.push(x, y, z);
      uvs.push(u, tNorm);
    }
  }

  const stride = radialSegs + 1;
  for (let i = 0; i < verticalSegs; i++) {
    for (let j = 0; j < radialSegs; j++) {
      const a = i * stride + j;
      const b = (i + 1) * stride + j;
      const c = (i + 1) * stride + (j + 1);
      const d = i * stride + (j + 1);
      indices.push(a, d, b);
      indices.push(b, d, c);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * 1. Sculpted Head, Facial Profile & Neck (calibrated to Z-Anatomy Parietal apex y=0.833 & Mandible y=0.630)
 */
function createHeadNeckGeometry(): THREE.BufferGeometry {
  const stations: VerticalStation[] = [
    // Neck base blending smoothly into upper trapezius & sternal notch
    { y: 0.545, cx: 0, cz: -0.004, rx: 0.068, rzFront: 0.060, rzBack: 0.064 },
    { y: 0.575, cx: 0, cz: -0.002, rx: 0.054, rzFront: 0.054, rzBack: 0.056 },
    { y: 0.610, cx: 0, cz: 0.002, rx: 0.052, rzFront: 0.054, rzBack: 0.054 },
    // Submental / chin & upper neck transition
    { y: 0.634, cx: 0, cz: 0.015, rx: 0.058, rzFront: 0.088, rzBack: 0.062 },
    // Jawline & lower face (soft-tissue margin over mandible & maxilla)
    { y: 0.662, cx: 0, cz: 0.015, rx: 0.070, rzFront: 0.094, rzBack: 0.074 },
    // Mid-face (zygomatic cheekbones & occipital base)
    { y: 0.702, cx: 0, cz: 0.008, rx: 0.080, rzFront: 0.096, rzBack: 0.090 },
    // Brow & upper occiput
    { y: 0.748, cx: 0, cz: -0.002, rx: 0.083, rzFront: 0.095, rzBack: 0.100 },
    // Upper forehead / parietal fullness
    { y: 0.795, cx: 0, cz: -0.008, rx: 0.078, rzFront: 0.086, rzBack: 0.094 },
    // Superior parietal vault
    { y: 0.830, cx: 0, cz: -0.010, rx: 0.056, rzFront: 0.062, rzBack: 0.068 },
    // Crown apex (tight scalp contour above Z-Anatomy cranium y=0.833)
    { y: 0.852, cx: 0, cz: -0.010, rx: 0.018, rzFront: 0.020, rzBack: 0.022 },
  ];

  return buildAnatomicalLoft(stations, 40, 44, {
    capBottom: false,
    capTop: true,
    sculptFn: (y, theta, x) => {
      const cosT = Math.cos(theta);
      const absX = Math.abs(x);
      let dx = 0;
      let dy = 0;
      let dz = 0;

      // Natural soft nose bridge & rounded tip (y ≈ 0.692..0.754, anterior midline — comfortably clears nasal cartilage)
      if (cosT > 0.65 && y > 0.678 && y < 0.760) {
        const noseY = Math.exp(-(((y - 0.706) / 0.022) ** 2));
        const noseBridge = Math.exp(-(((y - 0.732) / 0.019) ** 2)) * 0.55;
        const noseX = Math.exp(-((absX / 0.019) ** 2));
        dz += (0.0185 * noseY + 0.009 * noseBridge) * noseX;
      }

      // Soft brow ridge & gentle orbital eye-socket recess
      if (cosT > 0.45 && y > 0.710 && y < 0.772) {
        const browY = Math.exp(-(((y - 0.752) / 0.011) ** 2));
        const eyeY = Math.exp(-(((y - 0.730) / 0.011) ** 2));
        const eyeX = Math.exp(-(((absX - 0.028) / 0.016) ** 2));
        dz += 0.005 * browY * Math.max(0, cosT) - 0.006 * eyeY * eyeX;
      }

      // Subtle mouth/lip contour & chin definition
      if (cosT > 0.6 && y > 0.625 && y < 0.692) {
        const lipY = Math.exp(-(((y - 0.672) / 0.009) ** 2));
        const mentolabial = Math.exp(-(((y - 0.656) / 0.007) ** 2));
        const chinY = Math.exp(-(((y - 0.640) / 0.012) ** 2));
        const midX = Math.exp(-((absX / 0.022) ** 2));
        dz += (0.005 * lipY - 0.004 * mentolabial + 0.006 * chinY) * midX;
      }

      // Taper jaw smoothly into crisp triangular chin anteriorly
      if (cosT > 0.2 && y > 0.628 && y < 0.688) {
        const jawBand = Math.sin(THREE.MathUtils.clamp((y - 0.628) / 0.06, 0, 1) * Math.PI);
        dx -= Math.sign(x) * 0.009 * jawBand * Math.pow(Math.max(0, cosT), 1.4);
      }

      // Subtle auricular (ear) contour on lateral head
      if (Math.abs(cosT) < 0.35 && y > 0.682 && y < 0.742) {
        const earY = Math.exp(-(((y - 0.712) / 0.017) ** 2));
        const earZ = Math.exp(-(((cosT + 0.14) / 0.16) ** 2));
        dx += Math.sign(x) * 0.007 * earY * earZ;
      }

      // Subtle neck sternocleidomastoid taper anteriorly
      if (y < 0.615 && y > 0.555 && cosT > 0.5) {
        const neckBand = Math.sin(((y - 0.555) / 0.06) * Math.PI);
        const hollow = Math.exp(-((absX / 0.018) ** 2));
        dz -= 0.004 * neckBand * hollow;
      }

      return [dx, dy, dz];
    },
  });
}

/**
 * 2. Continuous Asymmetric Torso (Trapezius shoulder slope, Pectorals, Ribcage, Waist,
 *    Lumbar Lordosis, Iliac Crest & Gluteus Maximus — aligned to Z-Anatomy muscles & skeleton)
 */
function createTorsoGeometry(): THREE.BufferGeometry {
  const stations: VerticalStation[] = [
    // Pelvic floor / perineal taper
    { y: -0.116, cx: 0, cz: -0.008, rx: 0.048, rzFront: 0.058, rzBack: 0.072 },
    // Lower gluteal fold & hip transition
    { y: -0.072, cx: 0, cz: -0.006, rx: 0.152, rzFront: 0.098, rzBack: 0.118 },
    // Maximum gluteal & greater trochanter fullness
    { y: -0.014, cx: 0, cz: -0.004, rx: 0.166, rzFront: 0.106, rzBack: 0.128 },
    // Iliac crest / upper pelvis
    { y: 0.068, cx: 0, cz: 0.004, rx: 0.158, rzFront: 0.112, rzBack: 0.096 },
    // Natural waist & authentic lumbar lordosis hollow posteriorly
    { y: 0.165, cx: 0, cz: 0.014, rx: 0.140, rzFront: 0.118, rzBack: 0.080 },
    // Lower ribcage / epigastrium
    { y: 0.275, cx: 0, cz: 0.010, rx: 0.160, rzFront: 0.128, rzBack: 0.110 },
    // Pectoral / mid-thoracic kyphosis fullness (clears Pectoralis major & Trapezius comfortably)
    { y: 0.395, cx: 0, cz: 0.004, rx: 0.184, rzFront: 0.138, rzBack: 0.132 },
    // Axilla / upper chest shoulder breadth
    { y: 0.480, cx: 0, cz: -0.006, rx: 0.198, rzFront: 0.118, rzBack: 0.120 },
    // Clavicular & acromial shoulder shelf
    { y: 0.528, cx: 0, cz: -0.008, rx: 0.172, rzFront: 0.084, rzBack: 0.090 },
    // Trapezius slope into neck
    { y: 0.558, cx: 0, cz: -0.005, rx: 0.076, rzFront: 0.060, rzBack: 0.066 },
    { y: 0.576, cx: 0, cz: -0.003, rx: 0.056, rzFront: 0.054, rzBack: 0.058 },
  ];

  return buildAnatomicalLoft(stations, 48, 52, {
    capBottom: true,
    capTop: false,
    sculptFn: (y, theta, x) => {
      const cosT = Math.cos(theta);
      const absX = Math.abs(x);
      let dx = 0;
      let dy = 0;
      let dz = 0;

      // Subtle anterior sternal & linea alba midline groove
      if (cosT > 0.65 && y > 0.04 && y < 0.48) {
        const chestBand = Math.exp(-(((y - 0.39) / 0.09) ** 2));
        const midGroove = Math.exp(-((absX / 0.022) ** 2));
        const pecFullness = Math.exp(-(((absX - 0.082) / 0.045) ** 2));
        dz += (0.009 * pecFullness - 0.007 * midGroove) * chestBand * cosT;
      }

      // Subtle dorsal midline spinal furrow (thoracic & lumbar)
      if (cosT < -0.55 && y > 0.04 && y < 0.50) {
        const spineBand = Math.sin(THREE.MathUtils.clamp((y - 0.04) / 0.46, 0, 1) * Math.PI);
        const furrow = Math.exp(-((absX / 0.020) ** 2));
        dz += 0.011 * spineBand * furrow * Math.abs(cosT);
      }

      // Subtle gluteal cleft & twin gluteus maximus rounding posteriorly
      if (cosT < -0.45 && y > -0.105 && y < 0.07) {
        const gluteBand = Math.sin(THREE.MathUtils.clamp((y + 0.105) / 0.175, 0, 1) * Math.PI);
        const cleft = Math.exp(-((absX / 0.018) ** 2));
        const cheek = Math.exp(-(((absX - 0.072) / 0.044) ** 2));
        dz += (0.014 * cleft - 0.010 * cheek) * gluteBand * Math.abs(cosT);
      }

      // Gentle anatomical flattening of anterior chest & pelvis so silhouette isn't barrel-round
      if (Math.abs(cosT) > 0.5 && y > -0.06 && y < 0.48) {
        dx += Math.sign(x) * 0.004 * Math.sin(Math.abs(theta));
      }

      return [dx, dy, dz];
    },
  });
}

/**
 * 3. Seamless Continuous Upper Limb (Deltoid Cap -> Upper Arm -> Elbow -> Forearm -> Wrist -> Palm & Fingers)
 *    calibrated to Z-Anatomy Deltoid, Humerus, Radius/Ulna & Third Metacarpal coordinates.
 */
function createArmGeometry(side: -1 | 1): THREE.BufferGeometry {
  const s = side;
  const stations: VerticalStation[] = [
    // Distal fingertips curving anteriorly to wrap Z-Anatomy phalanges cleanly
    { y: -0.174, cx: s * 0.288, cz: 0.092, rx: 0.022, rzFront: 0.011, rzBack: 0.011 },
    // Proximal fingers sweeping anteriorly
    { y: -0.120, cx: s * 0.286, cz: 0.072, rx: 0.038, rzFront: 0.016, rzBack: 0.015 },
    // Mid-palm (Third metacarpal center x=±0.271, y=-0.070, z=0.039..0.055)
    { y: -0.068, cx: s * 0.279, cz: 0.050, rx: 0.042, rzFront: 0.020, rzBack: 0.018 },
    // Wrist (narrow elliptical carpus)
    { y: -0.016, cx: s * 0.268, cz: 0.028, rx: 0.030, rzFront: 0.024, rzBack: 0.022 },
    // Distal forearm
    { y: 0.058, cx: s * 0.254, cz: 0.013, rx: 0.036, rzFront: 0.033, rzBack: 0.032 },
    // Proximal muscular forearm (brachioradialis & flexor mass)
    { y: 0.152, cx: s * 0.238, cz: -0.003, rx: 0.047, rzFront: 0.045, rzBack: 0.045 },
    // Elbow joint (humeral epicondyles)
    { y: 0.224, cx: s * 0.224, cz: -0.014, rx: 0.043, rzFront: 0.042, rzBack: 0.043 },
    // Mid upper arm (biceps anteriorly, triceps posteriorly)
    { y: 0.355, cx: s * 0.200, cz: -0.018, rx: 0.050, rzFront: 0.053, rzBack: 0.055 },
    // Deltoid fullness (clears Deltoid fascia comfortably)
    { y: 0.455, cx: s * 0.184, cz: -0.022, rx: 0.060, rzFront: 0.060, rzBack: 0.063 },
    // Upper deltoid shoulder cap blending cleanly into torso (open top prevents internal disk seam)
    { y: 0.514, cx: s * 0.166, cz: -0.022, rx: 0.054, rzFront: 0.052, rzBack: 0.056 },
    { y: 0.538, cx: s * 0.150, cz: -0.020, rx: 0.036, rzFront: 0.036, rzBack: 0.040 },
  ];

  return buildAnatomicalLoft(stations, 44, 28, {
    capBottom: true,
    capTop: false,
    sculptFn: (y, theta) => {
      const cosT = Math.cos(theta);
      const sinT = Math.sin(theta);
      let dz = 0;

      // Subtle biceps anterior peak & triceps posterior sweep
      if (y > 0.25 && y < 0.44) {
        const armBand = Math.sin(((y - 0.25) / 0.19) * Math.PI);
        if (cosT > 0.2) dz += 0.004 * armBand * cosT;
        if (cosT < -0.2) dz -= 0.005 * armBand * Math.abs(cosT);
      }

      // Slight lateral thumb-side bevel on palm
      if (y < -0.02 && y > -0.14 && s * sinT > 0.3) {
        dz += 0.004 * (s * sinT);
      }

      return [0, 0, dz];
    },
  });
}

/**
 * 3b. Sculpted Abducted Anatomical Thumb aligned to Z-Anatomy 1st distal phalanx ([±0.325, -0.086, +0.074])
 */
function createThumbGeometry(side: -1 | 1): THREE.BufferGeometry {
  const s = side;
  const stations: VerticalStation[] = [
    { y: -0.096, cx: s * 0.332, cz: 0.074, rx: 0.0085, rzFront: 0.008, rzBack: 0.008 },
    { y: -0.076, cx: s * 0.321, cz: 0.064, rx: 0.0105, rzFront: 0.010, rzBack: 0.010 },
    { y: -0.052, cx: s * 0.304, cz: 0.051, rx: 0.013, rzFront: 0.0125, rzBack: 0.0125 },
    { y: -0.028, cx: s * 0.285, cz: 0.038, rx: 0.017, rzFront: 0.015, rzBack: 0.015 },
  ];
  return buildAnatomicalLoft(stations, 12, 16, { capBottom: true, capTop: true });
}

/**
 * 4. Seamless Continuous Lower Limb (Pelvis/Hip -> Quadriceps -> Knee/Patella -> Gastrocnemius Calf -> Ankle)
 *    calibrated to Z-Anatomy Femur, Vastus Lateralis, Patella, Tibia & Gastrocnemius coordinates.
 */
function createLegGeometry(side: -1 | 1): THREE.BufferGeometry {
  const s = side;
  const stations: VerticalStation[] = [
    // Ankle base blending seamlessly into sculpted foot
    { y: -0.822, cx: s * 0.084, cz: -0.016, rx: 0.037, rzFront: 0.048, rzBack: 0.044 },
    // Narrow Achilles tendon & supramalleolar ankle
    { y: -0.770, cx: s * 0.084, cz: -0.018, rx: 0.034, rzFront: 0.039, rzBack: 0.040 },
    // Lower calf / soleus taper
    { y: -0.680, cx: s * 0.086, cz: -0.020, rx: 0.046, rzFront: 0.044, rzBack: 0.056 },
    // Gastrocnemius calf peak (prominent posterior bulge clearing muscular calf cleanly)
    { y: -0.555, cx: s * 0.087, cz: -0.018, rx: 0.058, rzFront: 0.050, rzBack: 0.074 },
    // Popliteal / tibial tuberosity below knee
    { y: -0.478, cx: s * 0.085, cz: -0.008, rx: 0.054, rzFront: 0.054, rzBack: 0.050 },
    // Knee & Patella (clears anterior patella z=+0.031 with soft-tissue margin)
    { y: -0.428, cx: s * 0.085, cz: -0.002, rx: 0.056, rzFront: 0.062, rzBack: 0.050 },
    // Distal thigh / vastus medialis & lateralis
    { y: -0.335, cx: s * 0.087, cz: 0.002, rx: 0.066, rzFront: 0.072, rzBack: 0.064 },
    // Mid-thigh (Rectus femoris anteriorly & hamstrings posteriorly)
    { y: -0.200, cx: s * 0.088, cz: 0.002, rx: 0.076, rzFront: 0.084, rzBack: 0.078 },
    // Upper thigh & subgluteal fullness (open top prevents internal pelvic ring line)
    { y: -0.082, cx: s * 0.086, cz: -0.002, rx: 0.081, rzFront: 0.084, rzBack: 0.092 },
    { y: -0.032, cx: s * 0.084, cz: -0.004, rx: 0.078, rzFront: 0.078, rzBack: 0.086 },
  ];

  return buildAnatomicalLoft(stations, 44, 32, {
    capBottom: false,
    capTop: false,
    sculptFn: (y, theta) => {
      const cosT = Math.cos(theta);
      let dz = 0;

      // Subtle patellar prominence anteriorly & popliteal hollow posteriorly at knee
      if (y > -0.468 && y < -0.390) {
        const kneeBand = Math.exp(-(((y + 0.428) / 0.020) ** 2));
        if (cosT > 0.5) dz += 0.005 * kneeBand * cosT;
        if (cosT < -0.5) dz += 0.006 * kneeBand * Math.abs(cosT);
      }

      return [0, 0, dz];
    },
  });
}

/**
 * 5. Sculpted Anatomical Foot (Heel -> Arched Instep -> Metatarsal Forefoot -> Tapered Toes)
 *    resting flush on the Y = -0.872 studio floor and aligned to Calcaneus & 1st–5th Metatarsals.
 */
function createFootGeometry(side: -1 | 1): THREE.BufferGeometry {
  const s = side;
  const zSegs = 28;
  const rSegs = 26;

  interface FootSlice {
    z: number;
    cx: number;
    yBottom: number;
    yTop: number;
    rxMedial: number;
    rxLateral: number;
  }

  const slices: FootSlice[] = [
    // Posterior calcaneal heel
    { z: -0.062, cx: s * 0.082, yBottom: -0.866, yTop: -0.828, rxMedial: 0.020, rxLateral: 0.020 },
    { z: -0.042, cx: s * 0.082, yBottom: -0.871, yTop: -0.806, rxMedial: 0.028, rxLateral: 0.029 },
    // Ankle / talar instep
    { z: -0.012, cx: s * 0.084, yBottom: -0.871, yTop: -0.804, rxMedial: 0.031, rxLateral: 0.034 },
    // Midfoot arch
    { z: 0.028, cx: s * 0.088, yBottom: -0.868, yTop: -0.818, rxMedial: 0.032, rxLateral: 0.038 },
    // Metatarsal ball of foot (widest; 1st MT x=±0.061, 5th MT x=±0.138)
    { z: 0.076, cx: s * 0.094, yBottom: -0.871, yTop: -0.830, rxMedial: 0.040, rxLateral: 0.048 },
    // Proximal toes
    { z: 0.116, cx: s * 0.090, yBottom: -0.871, yTop: -0.840, rxMedial: 0.035, rxLateral: 0.042 },
    // Great toe / forefoot tip (comfortable margin ahead of Z-Anatomy 1st distal phalanx z=+0.127)
    { z: 0.148, cx: s * 0.080, yBottom: -0.868, yTop: -0.852, rxMedial: 0.022, rxLateral: 0.026 },
  ];

  const sampleFoot = (t: number) => {
    const n = slices.length;
    const scaled = THREE.MathUtils.clamp(t, 0, 1) * (n - 1);
    const i1 = Math.min(Math.floor(scaled), n - 2);
    const i0 = Math.max(0, i1 - 1);
    const i2 = Math.min(n - 1, i1 + 1);
    const i3 = Math.min(n - 1, i1 + 2);
    const u = scaled - i1;
    const cm = (p0: number, p1: number, p2: number, p3: number) => {
      const u2 = u * u;
      const u3 = u2 * u;
      return (
        0.5 *
        (2 * p1 +
          (-p0 + p2) * u +
          (2 * p0 - 5 * p1 + 4 * p2 - p3) * u2 +
          (-p0 + 3 * p1 - 3 * p2 + p3) * u3)
      );
    };
    return {
      z: cm(slices[i0].z, slices[i1].z, slices[i2].z, slices[i3].z),
      cx: cm(slices[i0].cx, slices[i1].cx, slices[i2].cx, slices[i3].cx),
      yBottom: cm(slices[i0].yBottom, slices[i1].yBottom, slices[i2].yBottom, slices[i3].yBottom),
      yTop: cm(slices[i0].yTop, slices[i1].yTop, slices[i2].yTop, slices[i3].yTop),
      rxMedial: Math.max(0.001, cm(slices[i0].rxMedial, slices[i1].rxMedial, slices[i2].rxMedial, slices[i3].rxMedial)),
      rxLateral: Math.max(0.001, cm(slices[i0].rxLateral, slices[i1].rxLateral, slices[i2].rxLateral, slices[i3].rxLateral)),
    };
  };

  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let i = 0; i <= zSegs; i++) {
    const t = i / zSegs;
    const sl = sampleFoot(t);
    const cap = i === 0 || i === zSegs ? 0.001 : 1;
    const yMid = (sl.yBottom + sl.yTop) * 0.5;
    const yHalf = Math.max(0.001, (sl.yTop - sl.yBottom) * 0.5);

    for (let j = 0; j <= rSegs; j++) {
      const u = j / rSegs;
      const theta = u * Math.PI * 2;
      const cosT = Math.cos(theta); // +1 lateral/medial X
      const sinT = Math.sin(theta); // +1 dorsal (+Y), -1 plantar (-Y)

      // Flat plantar sole contact on floor, smoothly domed dorsal surface
      const isLateral = s * cosT > 0;
      const rx = isLateral ? sl.rxLateral : sl.rxMedial;
      const x = sl.cx + cosT * rx * cap;

      let yOffset: number;
      if (sinT < 0) {
        // Flatten underside onto the studio floor cleanly
        yOffset = -Math.pow(Math.abs(sinT), 0.55) * yHalf * cap;
      } else {
        yOffset = Math.pow(sinT, 0.85) * yHalf * cap;
      }
      // Subtle medial longitudinal plantar arch lift
      const archLift =
        sinT < -0.2 && !isLateral && sl.z > -0.01 && sl.z < 0.055
          ? 0.007 * Math.sin(((sl.z + 0.01) / 0.065) * Math.PI) * Math.abs(sinT)
          : 0;

      const y = yMid + yOffset + archLift;
      // Angle toe tips back slightly on lateral (5th toe) side
      const toeBevel = t > 0.72 && isLateral ? -0.018 * ((t - 0.72) / 0.28) * Math.abs(cosT) : 0;

      positions.push(x, y, sl.z + toeBevel);
      uvs.push(u, t);
    }
  }

  const stride = rSegs + 1;
  for (let i = 0; i < zSegs; i++) {
    for (let j = 0; j < rSegs; j++) {
      const a = i * stride + j;
      const b = (i + 1) * stride + j;
      const c = (i + 1) * stride + (j + 1);
      const d = i * stride + (j + 1);
      indices.push(a, d, b);
      indices.push(b, d, c);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Creates a single shared Fresnel glass-shell MeshStandardMaterial:
 * crystal-clear straight-on so internal organs remain sharp and unobstructed,
 * with a crisp anatomical rim contour along grazing silhouette edges.
 */
function createFresnelSilhouetteMaterial(): THREE.MeshStandardMaterial {
  const mat = new THREE.MeshStandardMaterial({
    color: '#8BA4CC',
    emissive: '#1E3A6D',
    emissiveIntensity: 0.2,
    transparent: true,
    opacity: 0.2,
    roughness: 0.32,
    metalness: 0.08,
    depthWrite: false,
    side: THREE.FrontSide,
  });

  mat.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <opaque_fragment>',
      `
      float anatolabNdotV = clamp( abs( dot( normalize( normal ), normalize( geometryViewDir ) ) ), 0.0, 1.0 );
      float anatolabFresnel = pow( 1.0 - anatolabNdotV, 1.85 );
      diffuseColor.a = clamp( diffuseColor.a * mix( 0.28, 2.15, anatolabFresnel ), 0.0, 0.85 );
      outgoingLight += diffuseColor.rgb * anatolabFresnel * 0.42;
      #include <opaque_fragment>
      `
    );
  };
  mat.customProgramCacheKey = () => 'anatolab-fresnel-silhouette-v1';
  return mat;
}

/**
 * Anatomically sculpted translucent full-body glass-shell silhouette calibrated
 * directly to Z-Anatomy's skeleton & muscular coordinates. Supports 0%-100% virtual
 * dissection opacity and real-time MRI/CT clipping without intercepting clicks.
 */
export function BodyMannequin() {
  const invalidate = useThree((s) => s.invalidate);
  const liteMode = useAnatoLabStore((s) => s.liteMode);
  const showMannequin = useAnatoLabStore((s) => s.showMannequin);
  const mannequinOpacity = useAnatoLabStore((s) => s.mannequinOpacity);
  const isolatedId = useAnatoLabStore((s) => s.isolatedId);
  const fadeOthersMode = useAnatoLabStore((s) => s.fadeOthersMode);
  const xrayMode = useAnatoLabStore((s) => s.xrayMode);
  const slicerMode = useAnatoLabStore((s) => s.slicerMode);
  const theme = useAnatoLabStore((s) => s.theme);

  const geometries = useMemo(
    () => ({
      headNeck: createHeadNeckGeometry(),
      torso: createTorsoGeometry(),
      armL: createArmGeometry(1),
      armR: createArmGeometry(-1),
      thumbL: createThumbGeometry(1),
      thumbR: createThumbGeometry(-1),
      legL: createLegGeometry(1),
      legR: createLegGeometry(-1),
      footL: createFootGeometry(1),
      footR: createFootGeometry(-1),
    }),
    []
  );

  const material = useMemo(() => {
    if (liteMode) {
      return new THREE.MeshLambertMaterial({
        color: '#8BA4CC',
        emissive: '#1E3A6D',
        emissiveIntensity: 0.16,
        transparent: true,
        opacity: 0.14,
        depthWrite: false,
        side: THREE.FrontSide,
      });
    }
    return createFresnelSilhouetteMaterial();
  }, [liteMode]);

  useEffect(() => {
    return () => {
      Object.values(geometries).forEach((g) => g.dispose());
      material.dispose();
    };
  }, [geometries, material]);

  const isVisible = showMannequin && mannequinOpacity > 0.01;
  const isSlicing = slicerMode !== 'off';

  useEffect(() => {
    const baseMax =
      isolatedId || fadeOthersMode
        ? 0.06
        : xrayMode
          ? 0.09
          : theme === 'dark'
            ? 0.19
            : 0.22;

    const nextOpacity = baseMax * mannequinOpacity;
    const nextSide = isSlicing ? THREE.DoubleSide : THREE.FrontSide;
    const nextClipPlanes = isSlicing ? ACTIVE_CLIP_PLANES : EMPTY_CLIP_PLANES;

    const shaderKeyChanged =
      material.side !== nextSide ||
      (material.clippingPlanes?.length ?? 0) !== nextClipPlanes.length;

    material.color.set(theme === 'dark' ? '#82B6FF' : '#7A96C2');
    material.emissive.set(theme === 'dark' ? '#254C8F' : '#B8CBE8');
    material.emissiveIntensity = theme === 'dark' ? 0.34 : 0.16;
    material.opacity = nextOpacity;
    material.side = nextSide;
    material.clippingPlanes = nextClipPlanes;
    if (shaderKeyChanged) {
      material.needsUpdate = true;
    }
    invalidate();
  }, [material, mannequinOpacity, isolatedId, fadeOthersMode, xrayMode, isSlicing, theme, invalidate]);

  if (!isVisible) return null;

  return (
    <group name="body-mannequin" raycast={() => null}>
      <mesh geometry={geometries.headNeck} material={material} raycast={() => null} />
      <mesh geometry={geometries.torso} material={material} raycast={() => null} />
      <mesh geometry={geometries.armL} material={material} raycast={() => null} />
      <mesh geometry={geometries.armR} material={material} raycast={() => null} />
      <mesh geometry={geometries.thumbL} material={material} raycast={() => null} />
      <mesh geometry={geometries.thumbR} material={material} raycast={() => null} />
      <mesh geometry={geometries.legL} material={material} raycast={() => null} />
      <mesh geometry={geometries.legR} material={material} raycast={() => null} />
      <mesh geometry={geometries.footL} material={material} raycast={() => null} />
      <mesh geometry={geometries.footR} material={material} raycast={() => null} />
    </group>
  );
}
