"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

interface ParticlePortraitProps {
  reduceMotion: boolean;
  onWebGLUnsupported?: () => void;
}

const VERTEX_SHADER = /* glsl */ `
  attribute float aSize;
  attribute float aAlpha;
  attribute float aEnergy;
  attribute vec3 aColor;

  varying vec3 vColor;
  varying float vAlpha;
  varying float vEnergy;

  uniform float uPixelRatio;

  void main() {
    vColor = aColor;
    vAlpha = aAlpha;
    vEnergy = aEnergy;

    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float distScale = 2.65 / max(1.0, -mvPosition.z);
    float energyBoost = 1.0 + aEnergy * 0.36;
    gl_PointSize = clamp(aSize * uPixelRatio * distScale * energyBoost, 1.15, 10.5);
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;
  varying float vEnergy;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float r = length(uv);
    if (r > 0.5) discard;

    float core = smoothstep(0.5, 0.08, r);
    float alpha = core * vAlpha;

    vec3 rimGlow = vec3(0.92, 0.76, 0.54);
    vec3 col = mix(vColor, rimGlow, clamp(vEnergy * 0.45, 0.0, 0.55));

    gl_FragColor = vec4(col, alpha);
  }
`;

function canUseWebGL(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    return false;
  }
}

export function ParticlePortrait({
  reduceMotion,
  onWebGLUnsupported,
}: ParticlePortraitProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduceMotionRef = useRef(reduceMotion);
  const [webglReady, setWebglReady] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);
  const pointerRef = useRef({
    x: 9999,
    y: 9999,
    nx: 0,
    ny: 0,
    active: false,
    lastMove: 0,
  });

  useEffect(() => {
    reduceMotionRef.current = reduceMotion;
  }, [reduceMotion]);

  // Build the WebGL scene once and pause/crossfade cleanly on reduceMotion toggles
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    if (!canUseWebGL()) {
      setWebglFailed(true);
      onWebGLUnsupported?.();
      return;
    }

    let disposed = false;
    let rafId = 0;
    let isVisible = true;
    let renderer: THREE.WebGLRenderer | null = null;
    let geometry: THREE.BufferGeometry | null = null;
    let material: THREE.ShaderMaterial | null = null;
    let observer: IntersectionObserver | null = null;

    const width = Math.max(container.clientWidth, 300);
    const height = Math.max(container.clientHeight, 300);
    const isCompact = window.innerWidth < 768;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 20);
    camera.position.z = isCompact ? 2.72 : 3.0;

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: false,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglFailed(true);
      onWebGLUnsupported?.();
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, isCompact ? 1.5 : 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);

    container.innerHTML = "";
    container.appendChild(renderer.domElement);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    renderer.domElement.setAttribute("aria-hidden", "true");

    const img = new Image();
    img.decoding = "async";
    img.src = "/images/sakib-portrait.jpg";

    const updateSize = () => {
      if (!container || !renderer) return;
      const w = Math.max(container.clientWidth, 260);
      const h = Math.max(container.clientHeight, 260);
      camera.aspect = w / h;
      camera.position.z = window.innerWidth < 768 ? 2.72 : 3.0;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (!container || reduceMotionRef.current) return;
      const rect = container.getBoundingClientRect();
      if (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      ) {
        pointerRef.current.active = false;
        return;
      }
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);

      const vFov = (camera.fov * Math.PI) / 180;
      const planeH = 2 * Math.tan(vFov / 2) * camera.position.z;
      const planeW = planeH * camera.aspect;

      pointerRef.current.x = (nx * planeW) / 2;
      pointerRef.current.y = (ny * planeH) / 2;
      pointerRef.current.nx = nx;
      pointerRef.current.ny = ny;
      pointerRef.current.active = true;
      pointerRef.current.lastMove = performance.now();
    };

    const handlePointerLeave = () => {
      pointerRef.current.active = false;
      pointerRef.current.x = 9999;
      pointerRef.current.y = 9999;
    };

    const handleVisibility = () => {
      isVisible = !document.hidden;
    };

    img.onload = () => {
      if (disposed || !renderer) return;

      const sampleW = isCompact ? 168 : 264;
      const aspect = img.naturalHeight / img.naturalWidth;
      const sampleH = Math.round(sampleW * aspect);

      const off = document.createElement("canvas");
      off.width = sampleW;
      off.height = sampleH;
      const ctx = off.getContext("2d", { willReadFrequently: true });
      if (!ctx) {
        setWebglFailed(true);
        return;
      }

      ctx.drawImage(img, 0, 0, sampleW, sampleH);
      const data = ctx.getImageData(0, 0, sampleW, sampleH).data;

      const worldH = isCompact ? 1.82 : 2.04;
      const worldW = worldH / aspect;

      const posArr: number[] = [];
      const baseArr: number[] = [];
      const velArr: number[] = [];
      const colArr: number[] = [];
      const sizeArr: number[] = [];
      const alphaArr: number[] = [];
      const energyArr: number[] = [];
      const seedArr: number[] = [];
      const isDustArr: number[] = [];

      const lumaAt = (ix: number, iy: number) => {
        const cx = Math.min(sampleW - 1, Math.max(0, ix));
        const cy = Math.min(sampleH - 1, Math.max(0, iy));
        const o = (cy * sampleW + cx) * 4;
        return (
          (0.299 * data[o] + 0.587 * data[o + 1] + 0.114 * data[o + 2]) / 255
        );
      };

      let rng = 13379;
      const rand = () => {
        rng = (rng * 16807) % 2147483647;
        return (rng - 1) / 2147483646;
      };

      for (let y = 0; y < sampleH; y++) {
        const v = y / (sampleH - 1);
        for (let x = 0; x < sampleW; x++) {
          const u = x / (sampleW - 1);
          const idx = (y * sampleW + x) * 4;
          const r = data[idx] / 255;
          const g = data[idx + 1] / 255;
          const b = data[idx + 2] / 255;
          const luma = 0.299 * r + 0.587 * g + 0.114 * b;

          const edge =
            Math.abs(luma - lumaAt(x + 1, y)) +
            Math.abs(luma - lumaAt(x, y + 1));

          if (luma < 0.032 && edge < 0.03) continue;

          const isFaceZone = u > 0.28 && u < 0.72 && v > 0.16 && v < 0.52;
          const keepProb = isFaceZone
            ? 0.995
            : luma > 0.26 || edge > 0.055
            ? 0.9
            : 0.44;
          if (rand() > keepProb) continue;

          const px =
            (u - 0.5) * worldW + (rand() - 0.5) * (worldW / sampleW) * 0.48;
          const py =
            (0.5 - v) * worldH -
            (isCompact ? 0.03 : 0.07) +
            (rand() - 0.5) * (worldH / sampleH) * 0.48;

          const pz =
            (luma - 0.22) * 0.22 +
            (isFaceZone ? 0.06 : 0) +
            (rand() - 0.5) * 0.035;

          const warmR = Math.min(1, r * 1.07 + luma * 0.09 + edge * 0.24);
          const warmG = Math.min(1, g * 0.99 + luma * 0.05 + edge * 0.15);
          const warmB = Math.min(1, b * 0.84 + edge * 0.04);

          const isBottomFade = v > 0.84 ? (1 - v) / 0.16 : 1;
          const size = isFaceZone
            ? 1.9 + luma * 1.8 + rand() * 0.35
            : 1.7 + luma * 2.15 + edge * 2.2 + rand() * 0.6;
          const alpha =
            Math.min(0.96, 0.3 + luma * 0.64 + edge * 0.82) *
            Math.max(0.2, isBottomFade);

          posArr.push(px, py, pz);
          baseArr.push(px, py, pz);
          velArr.push(0, 0, 0);
          colArr.push(warmR, warmG, warmB);
          sizeArr.push(size);
          alphaArr.push(alpha);
          energyArr.push(0);
          seedArr.push(rand() * Math.PI * 2);
          isDustArr.push(0);

          const isOuterRim =
            edge > 0.09 ||
            (v > 0.5 && (u < 0.22 || u > 0.78)) ||
            (v < 0.34 && luma > 0.15 && edge > 0.055);
          if (isOuterRim && rand() < (isCompact ? 0.16 : 0.26)) {
            const sideDir = u < 0.5 ? -1 : 1;
            const spread = 0.03 + rand() * (v > 0.5 ? 0.34 : 0.15);
            const dx = px + sideDir * spread * (0.45 + rand() * 0.85);
            const dy = py + (rand() - 0.35) * spread * 0.58;
            const dz = pz - 0.04 + (rand() - 0.5) * 0.2;

            posArr.push(dx, dy, dz);
            baseArr.push(dx, dy, dz);
            velArr.push(0, 0, 0);
            colArr.push(
              0.86 + rand() * 0.12,
              0.67 + rand() * 0.14,
              0.43 + rand() * 0.11
            );
            sizeArr.push(1.1 + rand() * 1.85);
            alphaArr.push(0.22 + rand() * 0.52);
            energyArr.push(0.24);
            seedArr.push(rand() * Math.PI * 2);
            isDustArr.push(1);
          }
        }
      }

      const ambientCount = isCompact ? 120 : 280;
      for (let i = 0; i < ambientCount; i++) {
        const ax = (rand() - 0.5) * 3.8;
        const ay = (rand() - 0.5) * 2.4;
        const az = -0.7 + rand() * 1.3;
        posArr.push(ax, ay, az);
        baseArr.push(ax, ay, az);
        velArr.push(0, 0, 0);
        colArr.push(
          0.83 + rand() * 0.12,
          0.66 + rand() * 0.12,
          0.42 + rand() * 0.1
        );
        sizeArr.push(0.95 + rand() * 1.7);
        alphaArr.push(0.1 + rand() * 0.3);
        energyArr.push(0);
        seedArr.push(rand() * Math.PI * 2);
        isDustArr.push(1);
      }

      geometry = new THREE.BufferGeometry();
      const positions = new Float32Array(posArr);
      const basePositions = new Float32Array(baseArr);
      const velocities = new Float32Array(velArr);
      const colors = new Float32Array(colArr);
      const sizes = new Float32Array(sizeArr);
      const alphas = new Float32Array(alphaArr);
      const energies = new Float32Array(energyArr);
      const seeds = new Float32Array(seedArr);
      const isDust = new Uint8Array(isDustArr);

      geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      geometry.setAttribute("aColor", new THREE.BufferAttribute(colors, 3));
      geometry.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
      geometry.setAttribute("aAlpha", new THREE.BufferAttribute(alphas, 1));
      geometry.setAttribute("aEnergy", new THREE.BufferAttribute(energies, 1));

      material = new THREE.ShaderMaterial({
        vertexShader: VERTEX_SHADER,
        fragmentShader: FRAGMENT_SHADER,
        uniforms: {
          uPixelRatio: { value: dpr },
        },
        transparent: true,
        depthWrite: false,
        blending: THREE.NormalBlending,
      });

      const points = new THREE.Points(geometry, material);
      scene.add(points);

      const posAttr = geometry.getAttribute("position") as THREE.BufferAttribute;
      const energyAttr = geometry.getAttribute("aEnergy") as THREE.BufferAttribute;
      const count = positions.length / 3;

      let lastTime = performance.now();

      const animate = (now: number) => {
        if (disposed) return;
        rafId = requestAnimationFrame(animate);
        if (!isVisible || reduceMotionRef.current || !renderer) return;

        const dt = Math.min(0.05, (now - lastTime) / 1000);
        lastTime = now;
        const t = now * 0.001;

        const ptr = pointerRef.current;
        const ptrActive = ptr.active && now - ptr.lastMove < 1600;

        // Delicate radius & force so face stays recognizable while sand swirls gracefully
        const radius = isCompact ? 0.22 : 0.27;
        const radiusSq = radius * radius;

        const camTargetX = ptrActive ? ptr.nx * 0.065 : 0;
        const camTargetY = ptrActive ? ptr.ny * 0.042 : 0;
        camera.position.x += (camTargetX - camera.position.x) * Math.min(1, dt * 3.0);
        camera.position.y += (camTargetY - camera.position.y) * Math.min(1, dt * 3.0);
        camera.lookAt(0, -0.02, 0);

        for (let i = 0; i < count; i++) {
          const i3 = i * 3;
          const bx = basePositions[i3];
          const by = basePositions[i3 + 1];
          const bz = basePositions[i3 + 2];
          const seed = seeds[i];
          const dust = isDust[i] === 1;

          const driftAmp = dust ? 0.032 : 0.004;
          const driftSpeed = dust ? 0.5 : 0.85;
          const tx = bx + Math.sin(t * driftSpeed + seed) * driftAmp;
          const ty =
            by +
            Math.cos(t * driftSpeed * 0.82 + seed * 1.3) *
              driftAmp *
              (dust ? 1.3 : 0.65);
          const tz = bz + Math.sin(t * 0.65 + seed * 0.7) * (dust ? 0.026 : 0.005);

          let px = positions[i3];
          let py = positions[i3 + 1];
          let pz = positions[i3 + 2];
          let vx = velocities[i3];
          let vy = velocities[i3 + 1];
          let vz = velocities[i3 + 2];
          let energy = energies[i];

          if (ptrActive) {
            const dx = px - ptr.x;
            const dy = py - ptr.y;
            const dSq = dx * dx + dy * dy;
            if (dSq < radiusSq && dSq > 0.00001) {
              const d = Math.sqrt(dSq);
              const falloff = 1 - d / radius;
              const force =
                falloff * falloff * (dust ? 1.65 : 0.72) * dt * 60 * 0.011;
              const nx = dx / d;
              const ny = dy / d;
              const curl = (seed > Math.PI ? 1 : -1) * 0.4;
              vx += (nx - ny * curl) * force;
              vy += (ny + nx * curl) * force;
              vz += (0.22 + Math.sin(seed) * 0.14) * force;
              energy = Math.min(1, energy + falloff * 0.2);
            }
          }

          const spring = dust ? 0.024 : 0.105;
          const damp = dust ? 0.9 : 0.8;

          vx = (vx + (tx - px) * spring) * damp;
          vy = (vy + (ty - py) * spring) * damp;
          vz = (vz + (tz - pz) * spring) * damp;

          px += vx;
          py += vy;
          pz += vz;

          energy *= 0.91;

          positions[i3] = px;
          positions[i3 + 1] = py;
          positions[i3 + 2] = pz;
          velocities[i3] = vx;
          velocities[i3 + 1] = vy;
          velocities[i3 + 2] = vz;
          energies[i] = energy;
        }

        posAttr.needsUpdate = true;
        energyAttr.needsUpdate = true;
        renderer.render(scene, camera);
      };

      renderer.render(scene, camera);
      setWebglReady(true);
      rafId = requestAnimationFrame(animate);
    };

    img.onerror = () => {
      if (!disposed) {
        setWebglFailed(true);
        onWebGLUnsupported?.();
      }
    };

    window.addEventListener("resize", updateSize);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerleave", handlePointerLeave);
    document.addEventListener("visibilitychange", handleVisibility);

    observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", updateSize);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);
      document.removeEventListener("visibilitychange", handleVisibility);
      observer?.disconnect();
      geometry?.dispose();
      material?.dispose();
      renderer?.dispose();
      if (renderer?.domElement && renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [onWebGLUnsupported]);

  const showStatic = reduceMotion || webglFailed || !webglReady;

  return (
    <div className="relative h-full w-full select-none">
      {/* Crisp static portrait fallback (always ready, instant toggle with zero refetch) */}
      <div
        className={`pointer-events-none absolute inset-0 flex items-center justify-center transition-opacity duration-500 ${
          showStatic ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="relative h-[88%] w-auto max-w-[92vw] lg:h-[84%]">
          <picture>
            <source srcSet="/images/sakib-portrait.webp" type="image/webp" />
            <img
              src="/images/sakib-portrait.jpg"
              alt="Portrait of Sakib"
              className="portrait-fallback-mask h-full w-auto object-contain object-center opacity-95 brightness-[0.98] contrast-[1.04]"
              fetchPriority="high"
            />
          </picture>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-6 -z-10 rounded-full bg-[radial-gradient(circle,rgba(207,164,112,0.18)_0%,rgba(11,10,9,0)_68%)] blur-2xl"
          />
        </div>
      </div>

      {/* Live interactive Three.js sand-particle portrait (kept mounted for instant re-enable) */}
      <div
        ref={containerRef}
        className={`absolute inset-0 transition-opacity duration-500 ${
          !showStatic ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />
    </div>
  );
}
