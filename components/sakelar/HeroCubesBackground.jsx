"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { useTheme } from "./ThemeContext";

/*
  Exact Three.js + GLSL isometric 3D stepped-cube grid inspired by sakelar.web.id:
  - True isometric OrthographicCamera at (10, 10, 10)
  - InstancedBufferGeometry BoxGeometry(1 - 0.035, 16, 1 - 0.035).translate(0, -8, 0)
  - 120Hz fixed-timestep 9-point isotropic Laplacian wave equation solver
  - Raycast pointer interaction on y=0 plane with 0.35-cell interpolation & Gaussian impulses
  - Ambient idle ripples every 1.8s after 3s inactivity + auto-sleep when calm
  - Custom GLSL flat face shading, trough darkening, and upper-edge rim glow
*/

const VERTEX_SHADER = `
  attribute vec2 aOffset;
  attribute float aHeight;
  attribute float aGlow;
  uniform float uAmplitude;
  varying vec3 vNormal;
  varying float vHeight;
  varying float vGlow;
  varying float vDepth;

  void main() {
    vec3 p = position;
    p.xz += aOffset;
    float x = aHeight;
    vHeight = mix(x * 1.5, tanh(x), smoothstep(-0.6, 0.6, x));
    p.y += vHeight * uAmplitude;
    vNormal = normal;
    vGlow = aGlow;
    vDepth = position.y;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  uniform vec3 uTop;
  uniform vec3 uLeft;
  uniform vec3 uRight;
  uniform vec3 uGlowColor;
  uniform float uGlow;
  varying vec3 vNormal;
  varying float vHeight;
  varying float vGlow;
  varying float vDepth;

  void main() {
    bool isTop = vNormal.y > 0.5;
    vec3 color = isTop ? uTop : (abs(vNormal.x) > 0.5 ? uLeft : uRight);
    if (isTop) {
      color = mix(color, uLeft, clamp(-vHeight, 0.0, 1.0) * 0.6);
    }

    float glow = clamp(vGlow * uGlow, 0.0, 1.0);
    float falloff = isTop ? 0.2 : exp(vDepth * 1.6) * 0.6;
    color = mix(color, uGlowColor, glow * falloff);

    gl_FragColor = vec4(color, 1.0);
    #include <colorspace_fragment>
  }
`;

const PALETTES = {
  dark: {
    top: "#272727",
    left: "#141414",
    right: "#3b3b3b",
    glow: "#dddddd",
  },
  light: {
    top: "#d6d9de",
    left: "#b4bac4",
    right: "#f0f1f4",
    glow: "#ffffff",
  },
};

export default function HeroCubesBackground() {
  const containerRef = useRef(null);
  const materialRef = useRef(null);
  const { theme } = useTheme();

  // Sync shader uniform colors smoothly when dark/light theme changes
  useEffect(() => {
    const mat = materialRef.current;
    if (!mat) return;
    const pal = PALETTES[theme] || PALETTES.dark;
    mat.uniforms.uTop.value.set(pal.top);
    mat.uniforms.uLeft.value.set(pal.left);
    mat.uniforms.uRight.value.set(pal.right);
    mat.uniforms.uGlowColor.value.set(pal.glow);
  }, [theme]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const cellSize = 86;
    const gap = 0.035;
    const speed = 7;
    const damping = 0.08;
    const amplitude = prefersReduced ? 0 : 1.15;
    const glowIntensity = 0.35;
    const idleDelay = 3;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.className = "block h-full w-full";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, -100, 100);
    camera.position.set(10, 10, 10);
    camera.lookAt(0, 0, 0);

    const initialPal =
      PALETTES[document.documentElement.getAttribute("data-theme") || "dark"] ||
      PALETTES.dark;

    const material = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      uniforms: {
        uTop: { value: new THREE.Color(initialPal.top) },
        uLeft: { value: new THREE.Color(initialPal.left) },
        uRight: { value: new THREE.Color(initialPal.right) },
        uGlowColor: { value: new THREE.Color(initialPal.glow) },
        uGlow: { value: glowIntensity },
        uAmplitude: { value: amplitude },
      },
    });
    materialRef.current = material;

    // Base box geometry (top at y = 0, pillar extends down 16 units)
    const baseBox = new THREE.BoxGeometry(1 - gap, 16, 1 - gap);
    baseBox.translate(0, -8, 0);

    let gridSize = 0;
    let mesh = null;
    let instGeom = null;

    // Simulation buffers
    let currH = new Float32Array(0);
    let prevH = new Float32Array(0);
    let vel = new Float32Array(0);
    let glowBuf = new Float32Array(0);
    let heightAttr = null;
    let glowAttr = null;

    const rebuildGrid = (newSize) => {
      const count = newSize * newSize;
      const offsets = new Float32Array(count * 2);
      const half = (newSize - 1) / 2;

      for (let row = 0; row < newSize; row++) {
        for (let col = 0; col < newSize; col++) {
          const i = row * newSize + col;
          offsets[i * 2] = col - half;
          offsets[i * 2 + 1] = row - half;
        }
      }

      const nextH = new Float32Array(count);
      const nextPrevH = new Float32Array(count);
      const nextVel = new Float32Array(count);
      const nextGlow = new Float32Array(count);

      // Copy existing center state if expanding
      if (gridSize > 0) {
        const shift = Math.floor((newSize - gridSize) / 2);
        for (let r = 0; r < gridSize; r++) {
          for (let c = 0; c < gridSize; c++) {
            const oldIdx = r * gridSize + c;
            const nr = r + shift;
            const nc = c + shift;
            if (nr >= 0 && nr < newSize && nc >= 0 && nc < newSize) {
              const newIdx = nr * newSize + nc;
              nextH[newIdx] = currH[oldIdx];
              nextPrevH[newIdx] = prevH[oldIdx];
              nextVel[newIdx] = vel[oldIdx];
              nextGlow[newIdx] = glowBuf[oldIdx];
            }
          }
        }
      }

      currH = nextH;
      prevH = nextPrevH;
      vel = nextVel;
      glowBuf = nextGlow;
      gridSize = newSize;

      if (mesh) {
        scene.remove(mesh);
        instGeom?.dispose();
      }

      instGeom = new THREE.InstancedBufferGeometry();
      instGeom.index = baseBox.index;
      instGeom.attributes.position = baseBox.attributes.position;
      instGeom.attributes.normal = baseBox.attributes.normal;
      instGeom.instanceCount = count;

      instGeom.setAttribute("aOffset", new THREE.InstancedBufferAttribute(offsets, 2));

      heightAttr = new THREE.InstancedBufferAttribute(new Float32Array(count), 1);
      heightAttr.setUsage(THREE.DynamicDrawUsage);
      instGeom.setAttribute("aHeight", heightAttr);

      glowAttr = new THREE.InstancedBufferAttribute(new Float32Array(count), 1);
      glowAttr.setUsage(THREE.DynamicDrawUsage);
      instGeom.setAttribute("aGlow", glowAttr);

      mesh = new THREE.Mesh(instGeom, material);
      mesh.frustumCulled = false;
      scene.add(mesh);
    };

    const updateSize = () => {
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(w, h, false);

      const scale = cellSize / Math.SQRT2;
      camera.left = -w / 2 / scale;
      camera.right = w / 2 / scale;
      camera.top = h / 2 / scale;
      camera.bottom = -h / 2 / scale;
      camera.updateProjectionMatrix();

      const needed = Math.ceil(((w + h * 2) / cellSize) * 1.1) + 4;
      if (needed > gridSize) {
        rebuildGrid(needed);
      }
      renderer.render(scene, camera);
    };

    const injectGaussian = (gx, gz, strength, radius) => {
      if (gridSize === 0) return;
      const r2 = 2 * radius * radius;
      const reach = Math.ceil(radius * 3);
      const minX = Math.max(1, Math.floor(gx - reach));
      const maxX = Math.min(gridSize - 2, Math.ceil(gx + reach));
      const minZ = Math.max(1, Math.floor(gz - reach));
      const maxZ = Math.min(gridSize - 2, Math.ceil(gz + reach));

      for (let z = minZ; z <= maxZ; z++) {
        const dz = z - gz;
        const rowOff = z * gridSize;
        for (let x = minX; x <= maxX; x++) {
          const dx = x - gx;
          const d2 = dx * dx + dz * dz;
          vel[rowOff + x] -= strength * Math.exp(-d2 / r2);
        }
      }
    };

    // Raycaster for exact pointer-to-grid mapping
    const raycaster = new THREE.Raycaster();
    const ndc = new THREE.Vector2();
    const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
    const hitPoint = new THREE.Vector3();

    let pointerGrid = null;
    let prevPointerGrid = null;
    let pointerActive = false;
    let idleTimer = 0;
    let settleTimer = 0;
    let nextRippleTimer = 0.6;
    let isAwake = true;

    const onPointerMove = (e) => {
      if (prefersReduced || gridSize === 0) return;
      const rect = container.getBoundingClientRect();
      if (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      ) {
        pointerActive = false;
        prevPointerGrid = null;
        return;
      }

      ndc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      ndc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(ndc, camera);
      if (raycaster.ray.intersectPlane(plane, hitPoint)) {
        const half = (gridSize - 1) / 2;
        pointerGrid = { x: hitPoint.x + half, z: hitPoint.z + half };
        pointerActive = true;
        idleTimer = 0;
        settleTimer = 0;
        isAwake = true;
      }
    };

    const onPointerLeave = () => {
      pointerActive = false;
      prevPointerGrid = null;
    };

    updateSize();

    // Trigger a subtle opening ripple right after mount so the hero immediately feels alive
    if (!prefersReduced && gridSize > 4) {
      injectGaussian(gridSize * 0.56, gridSize * 0.48, 0.34, 1.9);
      isAwake = true;
    }

    const ro = new ResizeObserver(updateSize);
    ro.observe(container);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave);

    // 120Hz fixed-timestep wave physics constants (matching Sakelar)
    const FIXED_HZ = 120;
    const FIXED_DT = 1 / FIXED_HZ;
    const waveK = Math.min((speed / FIXED_HZ) ** 2, 0.5);
    const baseVelDamp = -Math.log(Math.min(Math.max(damping, 1e-4), 1));
    const settleVelDamp = -Math.log(0.02);
    const basePosDamp = 0.8;
    const settlePosDamp = 3.5;

    let accumulator = 0;
    let lastFrameTime = performance.now();
    let rafId = 0;

    const animate = (now) => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min((now - lastFrameTime) / 1000, 0.05);
      lastFrameTime = now;

      if (prefersReduced || gridSize < 3) {
        return;
      }

      // Pointer trail impulse injection
      if (pointerActive && pointerGrid) {
        if (prevPointerGrid) {
          const dx = pointerGrid.x - prevPointerGrid.x;
          const dz = pointerGrid.z - prevPointerGrid.z;
          const dist = Math.hypot(dx, dz);
          if (dist > 0.01) {
            const steps = Math.max(1, Math.ceil(dist / 0.35));
            const impulse = (Math.min(dist, 3) * 0.16) / steps;
            for (let s = 1; s <= steps; s++) {
              const t = s / steps;
              injectGaussian(
                prevPointerGrid.x + dx * t,
                prevPointerGrid.z + dz * t,
                impulse,
                1.1
              );
            }
          }
        } else {
          injectGaussian(pointerGrid.x, pointerGrid.z, 0.18, 1.15);
        }
        prevPointerGrid = { ...pointerGrid };
      }

      // Idle ambient ripples
      if (!pointerActive) {
        idleTimer += dt;
        settleTimer += dt;
        if (idleTimer > idleDelay) {
          nextRippleTimer -= dt;
          if (nextRippleTimer <= 0) {
            nextRippleTimer = 1.8;
            const rx = gridSize * 0.5 + (Math.random() - 0.5) * gridSize * 0.3;
            const rz = gridSize * 0.5 + (Math.random() - 0.5) * gridSize * 0.3;
            injectGaussian(rx, rz, 0.28, 1.8);
            settleTimer = 0;
            isAwake = true;
          }
        }
      }

      if (!isAwake) return;

      accumulator += dt;
      let steps = 0;
      let maxEnergy = 0;

      // Smoothstep damping ramp when pointer is inactive
      const settleT = Math.max(0, Math.min(1, (settleTimer - 0.15) / 0.8));
      const smoothSettle = settleT * settleT * (3 - 2 * settleT);
      const curVelDamp = baseVelDamp + (settleVelDamp - baseVelDamp) * smoothSettle;
      const curPosDamp = basePosDamp + (settlePosDamp - basePosDamp) * smoothSettle;
      const velMul = Math.exp(-curVelDamp * FIXED_DT);
      const posMul = Math.exp(-curPosDamp * FIXED_DT);

      while (accumulator >= FIXED_DT && steps < 8) {
        accumulator -= FIXED_DT;
        steps++;
        prevH.set(currH);

        // 9-point isotropic Laplacian stencil
        for (let z = 1; z < gridSize - 1; z++) {
          const rowOff = z * gridSize;
          for (let x = 1; x < gridSize - 1; x++) {
            const idx = rowOff + x;
            const lap =
              (4 *
                (prevH[idx - 1] +
                  prevH[idx + 1] +
                  prevH[idx - gridSize] +
                  prevH[idx + gridSize]) +
                (prevH[idx - gridSize - 1] +
                  prevH[idx - gridSize + 1] +
                  prevH[idx + gridSize - 1] +
                  prevH[idx + gridSize + 1]) -
                20 * prevH[idx]) /
              6;

            vel[idx] = (vel[idx] + waveK * lap) * velMul;
          }
        }

        maxEnergy = 0;
        for (let z = 1; z < gridSize - 1; z++) {
          const rowOff = z * gridSize;
          for (let x = 1; x < gridSize - 1; x++) {
            const idx = rowOff + x;
            const nh = (prevH[idx] + vel[idx]) * posMul;
            currH[idx] = nh;

            const ne =
              (Math.abs(nh) * 4 +
                Math.abs(prevH[idx - 1]) +
                Math.abs(prevH[idx + 1]) +
                Math.abs(prevH[idx - gridSize]) +
                Math.abs(prevH[idx + gridSize])) /
              8;
            const gPrev = glowBuf[idx];
            const gNext = gPrev + (ne - gPrev) * (ne > gPrev ? 0.08 : 0.015);
            glowBuf[idx] = gNext;

            const e = Math.max(Math.abs(nh), Math.abs(vel[idx]), gNext);
            if (e > maxEnergy) maxEnergy = e;
          }
        }
      }

      if (steps > 0 && heightAttr && glowAttr) {
        const alpha = accumulator / FIXED_DT;
        const hArr = heightAttr.array;
        const gArr = glowAttr.array;
        const len = currH.length;
        for (let i = 0; i < len; i++) {
          hArr[i] = prevH[i] + (currH[i] - prevH[i]) * alpha;
          gArr[i] = glowBuf[i];
        }
        heightAttr.needsUpdate = true;
        glowAttr.needsUpdate = true;
        renderer.render(scene, camera);

        if (maxEnergy < 1e-4 && !pointerActive && idleTimer < idleDelay) {
          isAwake = false;
        }
      }
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
      baseBox.dispose();
      instGeom?.dispose();
      material.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const fallbackBg = theme === "light" ? "#d6d9de" : "#272727";

  return (
    <div className="sk-hero-art pointer-events-auto absolute inset-0 -z-10 overflow-hidden">
      {/* CSS Isometric diamond fallback underneath WebGL canvas */}
      <div className="sk-cube-fallback absolute inset-0" />

      {/* Three.js WebGL Canvas Container */}
      <div
        ref={containerRef}
        className="absolute inset-0 overflow-hidden"
        style={{ backgroundColor: fallbackBg }}
      />

      {/* Directional shade overlay (matches Sakelar .cube-shade) */}
      <div aria-hidden="true" className="sk-cube-shade pointer-events-none absolute inset-0" />
    </div>
  );
}
