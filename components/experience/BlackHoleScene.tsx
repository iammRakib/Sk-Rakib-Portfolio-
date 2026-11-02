"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

interface BlackHoleSceneProps {
  scrollProgress?: number; // 0 to 1 progress from parent transition
  className?: string;
}

function checkWebGLSupport(): boolean {
  if (typeof window === "undefined") return true;
  try {
    const canvas = document.createElement("canvas");
    return !!(canvas.getContext("webgl") || canvas.getContext("experimental-webgl"));
  } catch {
    return false;
  }
}

export function BlackHoleScene({
  scrollProgress = 0,
  className = "",
}: BlackHoleSceneProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [hasWebGL] = useState(checkWebGLSupport);

  // References for render loop coordination
  const progressRef = useRef(scrollProgress);
  useEffect(() => {
    progressRef.current = scrollProgress;
  }, [scrollProgress]);

  useEffect(() => {
    if (!hasWebGL) return;

    // Check reduced motion
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const container = mountRef.current;
    if (!container) return;

    let animationFrameId: number;
    let isVisible = true;

    // 1. Scene, Camera, Renderer Setup
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x050508, 0.0015);

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 8, 38);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // Create soft circular glow texture for realistic plasma particles
    const particleCanvas = document.createElement("canvas");
    particleCanvas.width = 64;
    particleCanvas.height = 64;
    const pCtx = particleCanvas.getContext("2d");
    if (pCtx) {
      const pGrad = pCtx.createRadialGradient(32, 32, 0, 32, 32, 32);
      pGrad.addColorStop(0, "rgba(255, 255, 255, 1)");
      pGrad.addColorStop(0.2, "rgba(255, 220, 150, 0.85)");
      pGrad.addColorStop(0.5, "rgba(255, 80, 20, 0.35)");
      pGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
      pCtx.fillStyle = pGrad;
      pCtx.fillRect(0, 0, 64, 64);
    }
    const particleTexture = new THREE.CanvasTexture(particleCanvas);

    // 2. Central Event Horizon (Absolute Pitch Black Void Sphere)
    const horizonRadius = 4.8;
    const horizonGeo = new THREE.SphereGeometry(horizonRadius, 64, 64);
    const horizonMat = new THREE.MeshBasicMaterial({
      color: 0x000000,
      depthTest: true,
      depthWrite: true,
    });
    const horizonMesh = new THREE.Mesh(horizonGeo, horizonMat);
    horizonMesh.renderOrder = 10; // Keep central void dominant
    scene.add(horizonMesh);

    // 3. Photon Sphere Ring (Intense razor-sharp white-hot rim)
    const photonGeo = new THREE.RingGeometry(horizonRadius * 1.005, horizonRadius * 1.10, 64);
    const photonMat = new THREE.ShaderMaterial({
      transparent: true,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uColor1: { value: new THREE.Color("#FFFFFF") },
        uColor2: { value: new THREE.Color("#FF4500") },
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        varying vec2 vUv;
        uniform vec3 uColor1;
        uniform vec3 uColor2;
        void main() {
          float dist = distance(vUv, vec2(0.5));
          float intensity = pow(1.0 - smoothstep(0.46, 0.5, dist), 3.0);
          vec3 col = mix(uColor1, uColor2, smoothstep(0.35, 0.5, dist));
          gl_FragColor = vec4(col, intensity * 0.95);
        }
      `,
    });
    const photonMesh = new THREE.Mesh(photonGeo, photonMat);
    photonMesh.rotation.x = Math.PI / 2;
    scene.add(photonMesh);

    // 4. Gravitational Lensing Arc (Upper & Lower Warped Light Rings)
    const lensingGeo = new THREE.RingGeometry(horizonRadius * 1.06, horizonRadius * 2.4, 96);
    const lensingMat = new THREE.ShaderMaterial({
      transparent: true,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      uniforms: {
        uTime: { value: 0 },
        uColorCore: { value: new THREE.Color("#FFFFFF") },
        uColorAmber: { value: new THREE.Color("#FFB020") },
        uColorOrange: { value: new THREE.Color("#FF3B00") },
        uColorViolet: { value: new THREE.Color("#4B0082") },
      },
      vertexShader: `
        varying vec2 vUv;
        varying vec3 vPos;
        void main() {
          vUv = uv;
          vPos = position;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        varying vec2 vUv;
        varying vec3 vPos;
        uniform float uTime;
        uniform vec3 uColorCore;
        uniform vec3 uColorAmber;
        uniform vec3 uColorOrange;
        uniform vec3 uColorViolet;

        void main() {
          float r = length(vPos.xy);
          float normR = clamp((r - 5.1) / 6.5, 0.0, 1.0);
          
          // Doppler beaming
          float angle = atan(vPos.y, vPos.x) + uTime * 0.3;
          float beaming = 0.55 + 0.45 * sin(angle);
          
          vec3 color = mix(uColorCore, uColorAmber, smoothstep(0.0, 0.25, normR));
          color = mix(color, uColorOrange, smoothstep(0.25, 0.70, normR));
          color = mix(color, uColorViolet, smoothstep(0.70, 1.0, normR));

          float alpha = (1.0 - normR) * (0.6 + 0.4 * beaming);
          alpha *= smoothstep(0.0, 0.08, normR);

          gl_FragColor = vec4(color, alpha * 0.75);
        }
      `,
    });

    const upperLensingMesh = new THREE.Mesh(lensingGeo, lensingMat);
    upperLensingMesh.rotation.x = Math.PI * 0.20;
    scene.add(upperLensingMesh);

    // 5. Equatorial Accretion Disk (Flat Primary Rotating Disk)
    const diskGeo = new THREE.RingGeometry(horizonRadius * 1.15, horizonRadius * 3.8, 128);
    const diskMat = new THREE.ShaderMaterial({
      transparent: true,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      uniforms: {
        uTime: { value: 0 },
        uColorWhite: { value: new THREE.Color("#FFFFFF") },
        uColorLime: { value: new THREE.Color("#D9FF43") },
        uColorFire: { value: new THREE.Color("#FF3600") },
        uColorDeep: { value: new THREE.Color("#1A0524") },
      },
      vertexShader: `
        varying vec2 vUv;
        varying vec3 vPos;
        void main() {
          vUv = uv;
          vPos = position;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        varying vec2 vUv;
        varying vec3 vPos;
        uniform float uTime;
        uniform vec3 uColorWhite;
        uniform vec3 uColorLime;
        uniform vec3 uColorFire;
        uniform vec3 uColorDeep;

        void main() {
          float r = length(vPos.xy);
          float normR = clamp((r - 5.5) / 12.5, 0.0, 1.0);

          float theta = atan(vPos.y, vPos.x);
          float spiral = sin(theta * 4.0 - uTime * 0.9 + r * 1.5);
          float streaks = 0.85 + 0.15 * spiral;
          float doppler = 0.5 + 0.5 * cos(theta);

          vec3 color = mix(uColorWhite, uColorLime, smoothstep(0.0, 0.18, normR));
          color = mix(color, uColorFire, smoothstep(0.18, 0.65, normR));
          color = mix(color, uColorDeep, smoothstep(0.65, 1.0, normR));

          float alpha = pow(1.0 - normR, 1.5) * streaks * (0.6 + 0.4 * doppler);
          alpha *= smoothstep(0.0, 0.12, normR);

          gl_FragColor = vec4(color, alpha * 0.85);
        }
      `,
    });
    const diskMesh = new THREE.Mesh(diskGeo, diskMat);
    diskMesh.rotation.x = Math.PI / 2.3;
    scene.add(diskMesh);

    // 6. Keplerian Orbiting Particle Dust Stream
    const particleCount = width < 768 ? 900 : 1800;
    const particlePositions = new Float32Array(particleCount * 3);
    const particleColors = new Float32Array(particleCount * 3);
    const particleData: Array<{
      radius: number;
      angle: number;
      speed: number;
      elevation: number;
      color: THREE.Color;
    }> = [];

    const innerRadius = horizonRadius * 1.25;
    const outerRadius = horizonRadius * 4.2;

    const colWhite = new THREE.Color("#FFFFFF");
    const colAmber = new THREE.Color("#FFB020");
    const colRed = new THREE.Color("#FF2200");
    const colViolet = new THREE.Color("#6A0DAD");

    for (let i = 0; i < particleCount; i++) {
      const rRatio = Math.pow(Math.random(), 1.6);
      const r = innerRadius + rRatio * (outerRadius - innerRadius);
      const angle = Math.random() * Math.PI * 2;
      const speed = (0.7 + Math.random() * 0.3) / Math.sqrt(r * 0.25);
      const elevation = (Math.random() - 0.5) * 0.6 * (r / outerRadius);

      const tColor = rRatio;
      const particleCol = new THREE.Color();
      if (tColor < 0.25) {
        particleCol.lerpColors(colWhite, colAmber, tColor / 0.25);
      } else if (tColor < 0.65) {
        particleCol.lerpColors(colAmber, colRed, (tColor - 0.25) / 0.4);
      } else {
        particleCol.lerpColors(colRed, colViolet, (tColor - 0.65) / 0.35);
      }

      particlePositions[i * 3] = r * Math.cos(angle);
      particlePositions[i * 3 + 1] = elevation;
      particlePositions[i * 3 + 2] = r * Math.sin(angle);

      particleColors[i * 3] = particleCol.r;
      particleColors[i * 3 + 1] = particleCol.g;
      particleColors[i * 3 + 2] = particleCol.b;

      particleData.push({
        radius: r,
        angle,
        speed,
        elevation,
        color: particleCol,
      });
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(particlePositions, 3)
    );
    particleGeo.setAttribute(
      "color",
      new THREE.BufferAttribute(particleColors, 3)
    );

    const particleMat = new THREE.PointsMaterial({
      size: width < 768 ? 0.9 : 1.25,
      map: particleTexture,
      vertexColors: true,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const particles = new THREE.Points(particleGeo, particleMat);
    particles.rotation.x = Math.PI / 2.3;
    scene.add(particles);

    // 7. Background Starfield
    const starCount = width < 768 ? 400 : 800;
    const starGeo = new THREE.BufferGeometry();
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount * 3; i += 3) {
      starPos[i] = (Math.random() - 0.5) * 180;
      starPos[i + 1] = (Math.random() - 0.5) * 180;
      starPos[i + 2] = (Math.random() - 0.5) * 120 - 40;
    }
    starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
    const starMat = new THREE.PointsMaterial({
      size: 1.2,
      color: 0xcccccc,
      transparent: true,
      opacity: 0.5,
    });
    const starField = new THREE.Points(starGeo, starMat);
    scene.add(starField);

    // 8. Pointer Response
    let mouseX = 0;
    let mouseY = 0;
    let targetCameraX = 0;
    let targetCameraY = 8;

    const handlePointerMove = (e: MouseEvent) => {
      const xNorm = (e.clientX / window.innerWidth) * 2 - 1;
      const yNorm = -(e.clientY / window.innerHeight) * 2 + 1;
      mouseX = xNorm;
      mouseY = yNorm;
      targetCameraX = mouseX * 5;
      targetCameraY = 8 + mouseY * 3;
    };
    window.addEventListener("mousemove", handlePointerMove, { passive: true });

    // 9. Resize Handler
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    // 10. Intersection Observer (Pause rendering when offscreen)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isVisible = entry.isIntersecting;
        });
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    // 11. Delta-Time Aware Render Loop
    let lastTime = performance.now();
    const animate = (time: number) => {
      animationFrameId = requestAnimationFrame(animate);

      if (!isVisible) return;

      const delta = Math.min((time - lastTime) / 1000, 0.1);
      lastTime = time;

      const progress = progressRef.current;
      const speedFactor = motionQuery.matches ? 0.15 : 1.0;

      // Update Shader Uniforms
      diskMat.uniforms.uTime.value += delta * speedFactor;
      lensingMat.uniforms.uTime.value += delta * speedFactor;

      // Rotate Main Disk & Upper Lensing Rings
      diskMesh.rotation.z += delta * 0.12 * speedFactor;
      upperLensingMesh.rotation.z += delta * 0.08 * speedFactor;

      // Update Keplerian Particles
      const positions = particleGeo.attributes.position.array as Float32Array;
      for (let i = 0; i < particleCount; i++) {
        const p = particleData[i];
        p.angle += p.speed * delta * 0.4 * speedFactor;

        // Subtle inward spiral towards horizon
        p.radius -= delta * 0.18 * speedFactor;
        if (p.radius < innerRadius) {
          p.radius = outerRadius - Math.random() * 0.5;
        }

        positions[i * 3] = p.radius * Math.cos(p.angle);
        positions[i * 3 + 1] = p.elevation;
        positions[i * 3 + 2] = p.radius * Math.sin(p.angle);
      }
      particleGeo.attributes.position.needsUpdate = true;

      // Scroll-driven camera fly-through coordination
      // As progress approaches 1, the camera gently pulls closer to the event horizon
      const baseDistance = 38 - progress * 16;
      camera.position.x += (targetCameraX - camera.position.x) * 0.04;
      camera.position.y += (targetCameraY - camera.position.y) * 0.04;
      camera.position.z = THREE.MathUtils.lerp(camera.position.z, baseDistance, 0.05);
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };

    animationFrameId = requestAnimationFrame(animate);

    // Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("mousemove", handlePointerMove);
      window.removeEventListener("resize", handleResize);
      observer.disconnect();

      if (container && renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }

      horizonGeo.dispose();
      horizonMat.dispose();
      photonGeo.dispose();
      photonMat.dispose();
      lensingGeo.dispose();
      lensingMat.dispose();
      diskGeo.dispose();
      diskMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      starGeo.dispose();
      starMat.dispose();
      renderer.dispose();
    };
  }, [hasWebGL]);

  if (!hasWebGL) {
    // Graceful CSS Fallback when WebGL is unsupported
    return (
      <div
        className={`relative w-full h-full min-h-[500px] flex items-center justify-center bg-black overflow-hidden ${className}`}
      >
        <div className="relative w-64 h-64 sm:w-96 sm:h-96 rounded-full border border-orange-500/30 flex items-center justify-center">
          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-red-600 via-amber-400 to-indigo-700 blur-2xl opacity-60 animate-pulse" />
          <div className="relative z-10 w-48 h-48 sm:w-72 sm:h-72 rounded-full bg-black border-2 border-white/80 shadow-[0_0_50px_rgba(255,120,40,0.8)]" />
        </div>
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      className={`relative w-full h-full min-h-[500px] overflow-hidden pointer-events-none ${className}`}
      aria-label="Real-time 3D Black Hole relativistic accretion simulation"
    />
  );
}

