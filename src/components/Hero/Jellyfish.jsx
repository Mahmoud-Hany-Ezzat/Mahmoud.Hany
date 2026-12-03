import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { AdditiveBlending, Color } from "three";

/**
 * A procedural bioluminescent jellyfish: ~2,700 points, no model, no texture.
 * Every motion (bell pulse, tentacle waves, travelling "data pings") is
 * computed in the vertex shader, so the CPU only advances one time uniform
 * per frame. The whole creature leans toward the cursor.
 */

const BELL_POINTS = 1100;
const RIM_POINTS = 160;
const TENTACLES = 16;
const TENTACLE_POINTS = 72;
const ARMS = 5;
const ARM_POINTS = 60;
const BELL_RADIUS = 1.45;
const BELL_HEIGHT = 1.05;

function buildGeometry() {
  const positions = [];
  const kind = []; // 0 = bell, 1 = tentacle / arm
  const along = []; // 0 at the bell, 1 at the tip
  const seed = [];

  // Bell: Fibonacci spiral over the upper hemisphere, squashed into a dome.
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < BELL_POINTS; i++) {
    const y = i / (BELL_POINTS - 1); // 0 rim → 1 crown
    const r = Math.sqrt(1 - y * y);
    const theta = golden * i;
    const jitter = 1 + (Math.random() - 0.5) * 0.05;
    positions.push(Math.cos(theta) * r * BELL_RADIUS * jitter, y * BELL_HEIGHT, Math.sin(theta) * r * BELL_RADIUS * jitter);
    kind.push(0);
    along.push(0);
    seed.push(Math.random());
  }

  // Rim: a denser ring that gives the bell a crisp edge.
  for (let i = 0; i < RIM_POINTS; i++) {
    const a = (i / RIM_POINTS) * Math.PI * 2;
    const wobble = 1 + Math.sin(a * 8) * 0.025;
    positions.push(Math.cos(a) * BELL_RADIUS * wobble, -0.02, Math.sin(a) * BELL_RADIUS * wobble);
    kind.push(0);
    along.push(0);
    seed.push(Math.random());
  }

  // Tentacles hang from the rim; oral arms hang from near the centre.
  const strand = (count, points, radius, length, spiral) => {
    for (let s = 0; s < count; s++) {
      const a = (s / count) * Math.PI * 2 + Math.random() * 0.2;
      const strandSeed = Math.random();
      for (let p = 0; p < points; p++) {
        const t = p / (points - 1);
        const twist = a + t * spiral;
        const rr = radius * (1 - t * 0.35);
        positions.push(Math.cos(twist) * rr, -t * length, Math.sin(twist) * rr);
        kind.push(1);
        along.push(t);
        seed.push(strandSeed);
      }
    }
  };
  strand(TENTACLES, TENTACLE_POINTS, BELL_RADIUS * 0.92, 3.6, 0.4);
  strand(ARMS, ARM_POINTS, 0.28, 2.1, 2.6);

  return {
    position: new Float32Array(positions),
    aKind: new Float32Array(kind),
    aT: new Float32Array(along),
    aSeed: new Float32Array(seed),
    count: kind.length,
  };
}

const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uSize;
  uniform float uPixelRatio;
  uniform float uPulse;
  attribute float aKind;
  attribute float aT;
  attribute float aSeed;
  varying float vT;
  varying float vPing;
  varying float vAlpha;
  varying float vKind;

  void main() {
    vec3 p = position;
    float beat = sin(uTime * uPulse);
    // The bell contracts at its rim and lifts as it beats.
    float h = clamp(p.y / ${BELL_HEIGHT.toFixed(2)}, 0.0, 1.0);
    float squeeze = 1.0 - 0.11 * beat * (1.0 - h);

    if (aKind < 0.5) {
      p.xz *= squeeze;
      p.y *= 1.0 + 0.07 * beat;
      vT = 0.0;
      vPing = 0.0;
      vAlpha = 0.5 + 0.25 * h;
    } else {
      float t = aT;
      float phase = uTime * 1.3 - t * 5.5 + aSeed * 6.2831;
      p.x += sin(phase) * 0.26 * t;
      p.z += cos(phase * 0.85) * 0.26 * t;
      p.xz *= mix(squeeze, 1.0, t);
      p.y += 0.12 * beat * (1.0 - t);
      // A packet of light travels down each strand.
      float head = fract(uTime * 0.32 + aSeed);
      vPing = smoothstep(0.07, 0.0, abs(t - head));
      vT = t;
      vAlpha = mix(0.75, 0.08, t);
    }

    vKind = aKind;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    float size = uSize * (aKind < 0.5 ? 1.0 : mix(1.0, 0.5, aT)) * (1.0 + vPing * 1.6);
    gl_PointSize = size * uPixelRatio / -mv.z;
  }
`;

const fragmentShader = /* glsl */ `
  uniform vec3 uBell;
  uniform vec3 uTip;
  uniform vec3 uPingColor;
  varying float vT;
  varying float vPing;
  varying float vAlpha;
  varying float vKind;

  void main() {
    float d = length(gl_PointCoord - 0.5);
    float glow = smoothstep(0.5, 0.0, d);
    vec3 color = mix(uBell, uTip, vT);
    color = mix(color, uPingColor, vPing);
    gl_FragColor = vec4(color, glow * (vAlpha + vPing * 0.9));
  }
`;

export default function Jellyfish() {
  const groupRef = useRef(null);
  const { viewport, size, gl } = useThree();
  const geometry = useMemo(buildGeometry, []);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uSize: { value: 62 },
      uPixelRatio: { value: Math.min(gl.getPixelRatio(), 1.5) },
      uPulse: { value: 1.5 },
      uBell: { value: new Color("#7ff5e6") },
      uTip: { value: new Color("#2a7fd4") },
      uPingColor: { value: new Color("#ffad7a") },
    }),
    [gl]
  );

  // Sit to the right of the text on wide screens, centred otherwise.
  const wide = size.width / size.height > 1.15;
  const baseX = wide ? viewport.width * 0.2 : 0;
  const baseY = wide ? 1.15 : 1.6;

  useFrame((state, delta) => {
    uniforms.uTime.value += delta;
    const g = groupRef.current;
    if (!g) return;
    const t = state.clock.elapsedTime;
    const { x, y } = state.pointer;
    // Drift: a slow bob, plus an unhurried lean toward the cursor.
    g.position.x += (baseX + x * 0.45 - g.position.x) * 0.02;
    g.position.y += (baseY + Math.sin(t * 0.6) * 0.18 + y * 0.25 - g.position.y) * 0.02;
    g.rotation.z += (-x * 0.18 - g.rotation.z) * 0.03;
    g.rotation.x += (0.18 - y * 0.12 - g.rotation.x) * 0.03;
    g.rotation.y += delta * 0.08;
  });

  return (
    <group ref={groupRef} position={[baseX, baseY, 0]} rotation={[0.18, 0, 0]}>
      <points frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[geometry.position, 3]} />
          <bufferAttribute attach="attributes-aKind" args={[geometry.aKind, 1]} />
          <bufferAttribute attach="attributes-aT" args={[geometry.aT, 1]} />
          <bufferAttribute attach="attributes-aSeed" args={[geometry.aSeed, 1]} />
        </bufferGeometry>
        <shaderMaterial
          vertexShader={vertexShader}
          fragmentShader={fragmentShader}
          uniforms={uniforms}
          transparent
          depthWrite={false}
          blending={AdditiveBlending}
        />
      </points>
    </group>
  );
}
