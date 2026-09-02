import * as THREE from "three";

const NODE_COUNT = 90;
const CONNECT_DISTANCE = 1.15;
const RADIUS = 1.6;

function supportsWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return !!(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

function fibonacciSphere(count: number, radius: number): THREE.Vector3[] {
  const points: THREE.Vector3[] = [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const theta = goldenAngle * i;
    const x = Math.cos(theta) * r;
    const z = Math.sin(theta) * r;
    // small jitter so it reads as an organic network, not a perfect lattice
    const jitter = 1 + (Math.sin(i * 12.9898) * 0.05);
    points.push(new THREE.Vector3(x, y, z).multiplyScalar(radius * jitter));
  }
  return points;
}

function buildConnections(points: THREE.Vector3[]): number[] {
  const positions: number[] = [];
  for (let i = 0; i < points.length; i++) {
    for (let j = i + 1; j < points.length; j++) {
      if (points[i].distanceTo(points[j]) < CONNECT_DISTANCE) {
        positions.push(points[i].x, points[i].y, points[i].z, points[j].x, points[j].y, points[j].z);
      }
    }
  }
  return positions;
}

export interface OrbHandle {
  setPulse: (intensity: number) => void;
  destroy: () => void;
}

export function initOrb(canvas: HTMLCanvasElement): OrbHandle {
  if (!supportsWebGL()) {
    return init2DFallback(canvas);
  }
  return initThreeOrb(canvas);
}

function initThreeOrb(canvas: HTMLCanvasElement): OrbHandle {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
  camera.position.z = 5;

  const points = fibonacciSphere(NODE_COUNT, RADIUS);

  const nodeGeometry = new THREE.BufferGeometry().setFromPoints(points);
  const nodeMaterial = new THREE.PointsMaterial({
    color: 0xff6b1a,
    size: 0.045,
    sizeAttenuation: true,
    transparent: true,
    opacity: 0.95,
  });
  const nodeCloud = new THREE.Points(nodeGeometry, nodeMaterial);

  const linePositions = buildConnections(points);
  const lineGeometry = new THREE.BufferGeometry();
  lineGeometry.setAttribute("position", new THREE.Float32BufferAttribute(linePositions, 3));
  const lineMaterial = new THREE.LineBasicMaterial({
    color: 0xf2ede4,
    transparent: true,
    opacity: 0.12,
  });
  const lines = new THREE.LineSegments(lineGeometry, lineMaterial);

  const group = new THREE.Group();
  group.add(lines, nodeCloud);
  scene.add(group);

  let pulse = 0;
  let raf = 0;
  let running = true;

  function resize() {
    const size = canvas.clientWidth || canvas.parentElement?.clientWidth || 420;
    renderer.setSize(size, size, false);
    camera.aspect = 1;
    camera.updateProjectionMatrix();
  }

  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(canvas);
  resize();

  const clock = new THREE.Clock();

  function tick() {
    if (!running) return;
    const dt = clock.getDelta();
    group.rotation.y += dt * (0.18 + pulse * 0.35);
    group.rotation.x = Math.sin(clock.elapsedTime * 0.25) * 0.15;
    nodeMaterial.opacity = 0.8 + pulse * 0.2;
    lineMaterial.opacity = 0.08 + pulse * 0.18;
    renderer.render(scene, camera);
    raf = requestAnimationFrame(tick);
  }
  tick();

  return {
    setPulse(intensity: number) {
      pulse = Math.max(0, Math.min(1, intensity));
    },
    destroy() {
      running = false;
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      nodeGeometry.dispose();
      lineGeometry.dispose();
      nodeMaterial.dispose();
      lineMaterial.dispose();
      renderer.dispose();
    },
  };
}

function init2DFallback(canvas: HTMLCanvasElement): OrbHandle {
  const ctx = canvas.getContext("2d")!;
  const points3d = fibonacciSphere(NODE_COUNT, RADIUS);
  let angle = 0;
  let pulse = 0;
  let raf = 0;
  let running = true;

  function frame() {
    if (!running) return;
    const size = canvas.clientWidth || 420;
    const dpr = Math.min(window.devicePixelRatio, 2);
    if (canvas.width !== size * dpr) {
      canvas.width = size * dpr;
      canvas.height = size * dpr;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, size, size);

    const cx = size / 2;
    const cy = size / 2;
    const scale = size / 4.2;
    angle += 0.004 + pulse * 0.006;

    const projected = points3d.map((p) => {
      const x = p.x * Math.cos(angle) - p.z * Math.sin(angle);
      const z = p.x * Math.sin(angle) + p.z * Math.cos(angle);
      const perspective = 4 / (4 + z);
      return {
        x: cx + x * scale * perspective,
        y: cy + p.y * scale * perspective,
        z,
      };
    });

    ctx.strokeStyle = `rgba(242, 237, 228, ${0.08 + pulse * 0.15})`;
    ctx.lineWidth = 1;
    for (let i = 0; i < projected.length; i++) {
      for (let j = i + 1; j < projected.length; j++) {
        if (points3d[i].distanceTo(points3d[j]) < CONNECT_DISTANCE) {
          ctx.beginPath();
          ctx.moveTo(projected[i].x, projected[i].y);
          ctx.lineTo(projected[j].x, projected[j].y);
          ctx.stroke();
        }
      }
    }

    ctx.fillStyle = `rgba(255, 107, 26, ${0.85 + pulse * 0.15})`;
    for (const p of projected) {
      const r = 2.2 * (4 / (4 + p.z));
      ctx.beginPath();
      ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
      ctx.fill();
    }

    raf = requestAnimationFrame(frame);
  }
  frame();

  return {
    setPulse(intensity: number) {
      pulse = Math.max(0, Math.min(1, intensity));
    },
    destroy() {
      running = false;
      cancelAnimationFrame(raf);
    },
  };
}
