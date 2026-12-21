import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

function isWebGLAvailable(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl')),
    );
  } catch {
    return false;
  }
}

const BACKDROP_VERTEX = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.9999, 1.0);
  }
`;

const BACKDROP_FRAGMENT = /* glsl */ `
  uniform float uTime;
  uniform float uScroll;
  uniform float uDark;
  varying vec2 vUv;

  float wave(vec2 p, float freq, float speed) {
    return sin(p.x * freq + uTime * speed) * cos(p.y * freq - uTime * speed * 0.7);
  }

  void main() {
    vec2 uv = vUv;
    float w1 = wave(uv + vec2(uScroll * 0.35, -uScroll * 0.2), 5.0, 0.25);
    float w2 = wave(uv * 1.4 - vec2(uScroll * 0.2, uScroll * 0.4), 9.0, 0.18);
    float contour = smoothstep(0.42, 0.46, abs(w1 + w2 * 0.5) * 0.5);

    vec3 paperLight = vec3(0.945, 0.937, 0.910);
    vec3 warmLight = vec3(0.902, 0.890, 0.855);
    vec3 paperDark = vec3(0.063, 0.067, 0.063);
    vec3 warmDark = vec3(0.095, 0.102, 0.095);

    vec3 paper = mix(paperLight, paperDark, uDark);
    vec3 warmTint = mix(warmLight, warmDark, uDark);
    vec3 cobaltTint = vec3(0.337, 0.345, 0.847);
    vec3 limeTint = vec3(0.780, 0.953, 0.420);

    vec3 base = mix(paper, warmTint, smoothstep(0.0, 1.0, uv.y) * 0.45);
    base = mix(base, cobaltTint, (1.0 - contour) * mix(0.032, 0.08, uDark));
    float limeGlow = smoothstep(0.85, 0.15, distance(uv, vec2(0.78, 0.25 + uScroll * 0.3)));
    base = mix(base, limeTint, limeGlow * mix(0.06, 0.045, uDark));

    gl_FragColor = vec4(base, 1.0);
  }
`;

type SpatialStage3DProps = {
  scrollProgress: number;
  theme: 'light' | 'dark';
  paused?: boolean;
};

export function SpatialStage3D({ scrollProgress, theme, paused = false }: SpatialStage3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const scrollRef = useRef(scrollProgress);
  const themeRef = useRef(theme);
  const pausedRef = useRef(paused);
  const reducedMotion = usePrefersReducedMotion();
  const [fallback] = useState(() => !isWebGLAvailable());

  useEffect(() => {
    scrollRef.current = scrollProgress;
  }, [scrollProgress]);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    if (fallback) return;
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const isMobile = window.innerWidth < 768;
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;

    const canvas = renderer.domElement;
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.display = 'block';
    container.appendChild(canvas);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 120);
    camera.position.set(0, 0.2, 7.5);

    // Studio lighting
    const ambient = new THREE.AmbientLight(0xf1efe8, 1.4);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.3);
    keyLight.position.set(5, 6, 6);
    scene.add(keyLight);

    const cobaltLight = new THREE.DirectionalLight(0x5658d8, 1.3);
    cobaltLight.position.set(-6, -2, 4);
    scene.add(cobaltLight);

    const limeLight = new THREE.DirectionalLight(0xc7f36b, 1.5);
    limeLight.position.set(3, -5, -2);
    scene.add(limeLight);

    // Custom GLSL Shader Backdrop
    const shaderUniforms = {
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uDark: { value: themeRef.current === 'dark' ? 1.0 : 0.0 },
    };
    const backdropGeo = new THREE.PlaneGeometry(2, 2);
    const backdropMat = new THREE.ShaderMaterial({
      vertexShader: BACKDROP_VERTEX,
      fragmentShader: BACKDROP_FRAGMENT,
      uniforms: shaderUniforms,
      depthWrite: false,
      depthTest: false,
    });
    const backdropMesh = new THREE.Mesh(backdropGeo, backdropMat);
    backdropMesh.frustumCulled = false;
    backdropMesh.renderOrder = -1;
    scene.add(backdropMesh);

    // World root
    const world = new THREE.Group();
    scene.add(world);

    // Shared materials
    const inkMat = new THREE.MeshPhysicalMaterial({
      color: 0x191b1a,
      metalness: 0.72,
      roughness: 0.22,
      clearcoat: 0.85,
      clearcoatRoughness: 0.12,
    });
    const cobaltMat = new THREE.MeshPhysicalMaterial({
      color: 0x5658d8,
      metalness: 0.28,
      roughness: 0.24,
      clearcoat: 0.7,
    });
    const limeMat = new THREE.MeshPhysicalMaterial({
      color: 0xc7f36b,
      metalness: 0.15,
      roughness: 0.26,
      clearcoat: 0.65,
    });
    const ceramicMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      metalness: 0.06,
      roughness: 0.18,
      clearcoat: 0.9,
    });
    const wireMat = new THREE.LineBasicMaterial({
      color: 0x5658d8,
      transparent: true,
      opacity: 0.35,
    });

    // Station 0: Origin Monolith (Hero)
    const station0 = new THREE.Group();
    station0.position.set(isMobile ? 0 : 1.75, 0, 0);
    world.add(station0);

    const knotGeo = new THREE.TorusKnotGeometry(
      0.86,
      0.24,
      isMobile ? 84 : 140,
      isMobile ? 16 : 26,
      2,
      3,
    );
    const knotMesh = new THREE.Mesh(knotGeo, inkMat);
    station0.add(knotMesh);

    const cageGeo = new THREE.IcosahedronGeometry(1.48, 1);
    const cageEdges = new THREE.EdgesGeometry(cageGeo);
    const cageMesh = new THREE.LineSegments(cageEdges, wireMat);
    station0.add(cageMesh);

    const ringGeo = new THREE.TorusGeometry(1.92, 0.015, 12, isMobile ? 56 : 96);
    const ringMesh = new THREE.Mesh(ringGeo, inkMat);
    ringMesh.rotation.set(Math.PI / 2.6, Math.PI / 6, 0);
    station0.add(ringMesh);

    const satLimeGeo = new THREE.OctahedronGeometry(0.22, 0);
    const satLime = new THREE.Mesh(satLimeGeo, limeMat);
    satLime.position.set(1.65, 0.85, 0.45);
    station0.add(satLime);

    const satCubeGeo = new THREE.BoxGeometry(0.25, 0.25, 0.25);
    const satCube = new THREE.Mesh(satCubeGeo, ceramicMat);
    satCube.position.set(-1.55, -0.75, 0.55);
    station0.add(satCube);

    // Station 1: Identity Planes (About)
    const station1 = new THREE.Group();
    station1.position.set(isMobile ? 0 : -2.3, -1.6, -6.5);
    world.add(station1);

    const planeGeo = new THREE.BoxGeometry(1.8, 2.3, 0.06);
    const planeA = new THREE.Mesh(planeGeo, ceramicMat);
    planeA.rotation.y = 0.28;
    station1.add(planeA);

    const planeWire = new THREE.LineSegments(new THREE.EdgesGeometry(planeGeo), wireMat);
    planeWire.position.set(0.35, -0.25, 0.45);
    planeWire.rotation.y = -0.22;
    station1.add(planeWire);

    // Station 2: Craft & Stack Orbital Ring
    const station2 = new THREE.Group();
    station2.position.set(isMobile ? 0 : 2.1, -0.4, -13.0);
    world.add(station2);

    const orbitRingGeo = new THREE.TorusGeometry(1.6, 0.018, 12, 80);
    const orbitRing = new THREE.Mesh(orbitRingGeo, cobaltMat);
    orbitRing.rotation.x = Math.PI / 3;
    station2.add(orbitRing);

    const nodeGeo = new THREE.IcosahedronGeometry(0.2, 0);
    const skillNodes: THREE.Mesh[] = [];
    for (let i = 0; i < 6; i++) {
      const angle = (i / 6) * Math.PI * 2;
      const mat = i % 3 === 0 ? limeMat : i % 3 === 1 ? cobaltMat : inkMat;
      const node = new THREE.Mesh(nodeGeo, mat);
      node.position.set(Math.cos(angle) * 1.6, Math.sin(angle) * 0.9, Math.sin(angle) * 0.8);
      station2.add(node);
      skillNodes.push(node);
    }

    // Station 3: Selected Work Twin Monoliths (Notoria + Trackwise)
    const station3 = new THREE.Group();
    station3.position.set(0, 0.2, -19.5);
    world.add(station3);

    const slabGeo = new THREE.BoxGeometry(1.35, 2.1, 0.16);
    const slabNotoria = new THREE.Mesh(slabGeo, cobaltMat);
    slabNotoria.position.set(-1.35, 0.25, 0);
    slabNotoria.rotation.y = 0.22;
    station3.add(slabNotoria);

    const slabTrackwise = new THREE.Mesh(slabGeo, limeMat);
    slabTrackwise.position.set(1.35, -0.25, -0.4);
    slabTrackwise.rotation.y = -0.22;
    station3.add(slabTrackwise);

    // Station 4 & 5: Trajectory Pillars & Connect Halo
    const station4 = new THREE.Group();
    station4.position.set(isMobile ? 0 : -1.8, 0, -25.5);
    world.add(station4);

    const pillarGeo = new THREE.BoxGeometry(0.32, 1.4, 0.32);
    for (let i = 0; i < 4; i++) {
      const pillar = new THREE.Mesh(pillarGeo, i === 0 ? limeMat : inkMat);
      pillar.position.set((i - 1.5) * 0.65, (i - 1.5) * 0.35, -i * 0.35);
      station4.add(pillar);
    }

    // Ambient floating dust particles
    const particleCount = isMobile ? 45 : 90;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      particlePositions[i * 3] = (Math.random() - 0.5) * 14;
      particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 10;
      particlePositions[i * 3 + 2] = -Math.random() * 28 + 3;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0x5658d8,
      size: 0.045,
      transparent: true,
      opacity: 0.45,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Pointer & animation loop
    const pointer = { x: 0, y: 0 };
    let smoothScroll = 0;
    let rafId: number | null = null;
    const clock = new THREE.Clock();

    const onPointerMove = (e: PointerEvent) => {
      if (reducedMotion) return;
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
    };

    const onResize = () => {
      if (!container || !renderer) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const renderFrame = (elapsed: number) => {
      if (!renderer) return;
      const targetScroll = scrollRef.current;
      smoothScroll += (targetScroll - smoothScroll) * (reducedMotion ? 1 : 0.075);

      const isDark = themeRef.current === 'dark';
      shaderUniforms.uTime.value = reducedMotion ? 0 : elapsed;
      shaderUniforms.uScroll.value = smoothScroll;
      shaderUniforms.uDark.value += ((isDark ? 1.0 : 0.0) - shaderUniforms.uDark.value) * 0.08;
      inkMat.color.setHex(isDark ? 0xd8d6ce : 0x191b1a);

      // Camera flies along Z-axis through stations (z: 7.5 -> -21.5)
      const camZ = 7.5 - smoothScroll * 28.5;
      const camX = Math.sin(smoothScroll * Math.PI * 2) * (isMobile ? 0.25 : 0.85) + pointer.x * 0.35;
      const camY = 0.2 - Math.cos(smoothScroll * Math.PI * 1.5) * 0.35 - pointer.y * 0.25;

      camera.position.set(camX, camY, camZ);
      camera.lookAt(camX * 0.25, camY * 0.25, camZ - 7.5);

      if (!reducedMotion) {
        knotMesh.rotation.y = elapsed * 0.25;
        knotMesh.rotation.x = Math.sin(elapsed * 0.2) * 0.18;
        cageMesh.rotation.y = -elapsed * 0.12;
        ringMesh.rotation.z = elapsed * 0.15;

        satLime.position.y = 0.85 + Math.sin(elapsed * 1.3) * 0.14;
        satLime.rotation.y = elapsed * 0.8;
        satCube.rotation.x = elapsed * 0.5;
        satCube.rotation.y = elapsed * 0.4;

        station1.rotation.y = Math.sin(elapsed * 0.3) * 0.15;
        station2.rotation.z = elapsed * 0.12;
        skillNodes.forEach((n, idx) => {
          n.rotation.y = elapsed * 0.6 + idx;
        });

        slabNotoria.rotation.y = 0.22 + Math.sin(elapsed * 0.4) * 0.1;
        slabTrackwise.rotation.y = -0.22 - Math.sin(elapsed * 0.4) * 0.1;
        station4.rotation.y = Math.sin(elapsed * 0.25) * 0.2;
        particles.rotation.y = elapsed * 0.02;
      }

      renderer.render(scene, camera);
    };

    const tick = () => {
      if (document.hidden || pausedRef.current) {
        rafId = null;
        return;
      }
      renderFrame(clock.getElapsedTime());
      rafId = requestAnimationFrame(tick);
    };

    const resumeIfActive = () => {
      if (!document.hidden && !pausedRef.current && !reducedMotion && rafId === null) {
        clock.start();
        rafId = requestAnimationFrame(tick);
      }
    };

    const onVisibilityChange = () => {
      if (!document.hidden && !pausedRef.current && !reducedMotion && rafId === null) {
        resumeIfActive();
      } else if ((document.hidden || pausedRef.current) && rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const pausePoll = window.setInterval(() => {
      if (!pausedRef.current && !document.hidden && !reducedMotion && rafId === null) {
        resumeIfActive();
      }
    }, 250);

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('resize', onResize);
    document.addEventListener('visibilitychange', onVisibilityChange);

    if (reducedMotion) {
      renderFrame(0);
    } else {
      rafId = requestAnimationFrame(tick);
    }

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.clearInterval(pausePoll);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibilityChange);

      backdropGeo.dispose();
      backdropMat.dispose();
      knotGeo.dispose();
      cageGeo.dispose();
      cageEdges.dispose();
      ringGeo.dispose();
      satLimeGeo.dispose();
      satCubeGeo.dispose();
      planeGeo.dispose();
      orbitRingGeo.dispose();
      nodeGeo.dispose();
      slabGeo.dispose();
      pillarGeo.dispose();
      particleGeo.dispose();

      inkMat.dispose();
      cobaltMat.dispose();
      limeMat.dispose();
      ceramicMat.dispose();
      wireMat.dispose();
      particleMat.dispose();

      renderer?.dispose();
      if (canvas.parentNode === container) {
        container.removeChild(canvas);
      }
    };
  }, [reducedMotion, fallback]);

  if (fallback) {
    return (
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-0 bg-bg editorial-grid opacity-80"
      />
    );
  }

  return (
    <div
      ref={containerRef}
      aria-hidden
      className={`pointer-events-none fixed inset-0 z-0 overflow-hidden transition-opacity duration-300 ${
        paused ? 'invisible opacity-0' : 'visible opacity-100'
      }`}
    />
  );
}
