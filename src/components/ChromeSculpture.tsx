import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface ChromeSculptureProps {
  theme: 'light' | 'dark';
  scrollProgressRef: React.MutableRefObject<number>;
  scrollVelocityRef: React.MutableRefObject<number>;
}

/**
 * Real-time Three.js reflective liquid-chrome sculpture inspired by lenis.dev.
 * Uses a procedural studio PMREM environment so it renders crisp metallic
 * reflections with zero external HDR dependencies.
 */
export function ChromeSculpture({
  theme,
  scrollProgressRef,
  scrollVelocityRef,
}: ChromeSculptureProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const themeRef = useRef(theme);
  themeRef.current = theme;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      38,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, 7.2);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    container.appendChild(renderer.domElement);

    // Procedural Studio Environment Map (polished gunmetal-titanium studio reflections + coral-pink rim)
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color(0x464956);

    const addLightPanel = (
      color: number,
      pos: [number, number, number],
      scale: [number, number, number]
    ) => {
      const geo = new THREE.PlaneGeometry(1, 1);
      const mat = new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(...pos);
      mesh.scale.set(...scale);
      mesh.lookAt(0, 0, 0);
      envScene.add(mesh);
    };

    // Crisp studio softboxes + subtle dark reflection bands for mirror-like titanium shine
    addLightPanel(0xffffff, [0, 8, 5], [16, 7, 1]);
    addLightPanel(0xf0f4ff, [-9, 3, 5], [9, 13, 1]);
    addLightPanel(0xff6b9d, [9, -2, 4], [9, 11, 1]);
    addLightPanel(0xff98b4, [4, -8, 3], [12, 5, 1]);
    addLightPanel(0x1e2028, [-3, -6, 6], [6, 5, 1]);
    addLightPanel(0x2c2f3b, [0, 0, -9], [16, 16, 1]);

    const envRT = pmremGenerator.fromScene(envScene, 0.04);
    scene.environment = envRT.texture;
    pmremGenerator.dispose();

    // Sculptural Group
    const group = new THREE.Group();
    scene.add(group);

    // Polished Liquid Titanium / Smoked-Silver Chrome Material
    const chromeMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(0x6e7282),
      metalness: 1.0,
      roughness: 0.08,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      reflectivity: 1.0,
      envMapIntensity: 1.45,
    });

    const accentChromeMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(0xff84a9),
      metalness: 0.92,
      roughness: 0.14,
      clearcoat: 0.9,
      clearcoatRoughness: 0.08,
      envMapIntensity: 1.35,
    });

    // Primary Organic Liquid-Chrome Torus Knot
    const knotGeo = new THREE.TorusKnotGeometry(1.38, 0.42, 220, 48, 2, 3);
    const knotMesh = new THREE.Mesh(knotGeo, chromeMat);
    group.add(knotMesh);

    // Precision Orbiting Chrome Rings
    const ring1Geo = new THREE.TorusGeometry(2.25, 0.028, 24, 160);
    const ring1 = new THREE.Mesh(ring1Geo, chromeMat);
    ring1.rotation.x = Math.PI * 0.34;
    ring1.rotation.y = Math.PI * 0.12;
    group.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(2.6, 0.018, 20, 160);
    const ring2 = new THREE.Mesh(ring2Geo, accentChromeMat);
    ring2.rotation.x = -Math.PI * 0.28;
    ring2.rotation.z = Math.PI * 0.18;
    group.add(ring2);

    // Floating Chrome Satellites
    const satGeo = new THREE.OctahedronGeometry(0.16, 1);
    const satellites: { mesh: THREE.Mesh; radius: number; speed: number; offset: number; yAmp: number }[] = [];
    for (let i = 0; i < 6; i++) {
      const m = new THREE.Mesh(satGeo, i % 2 === 0 ? chromeMat : accentChromeMat);
      const radius = 2.0 + (i % 3) * 0.45;
      satellites.push({
        mesh: m,
        radius,
        speed: 0.35 + i * 0.08,
        offset: (i / 6) * Math.PI * 2,
        yAmp: 0.4 + (i % 2) * 0.35,
      });
      group.add(m);
    }

    // Subtle key & rim lights
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.4);
    keyLight.position.set(4, 6, 5);
    scene.add(keyLight);

    const pinkRim = new THREE.PointLight(0xff5c8a, 4.5, 18);
    pinkRim.position.set(4.5, -2.5, 3);
    scene.add(pinkRim);

    const coolRim = new THREE.PointLight(0x7dd3fc, 2.2, 16);
    coolRim.position.set(-5, 3, 2);
    scene.add(coolRim);

    // Mouse tracking
    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const onMouseMove = (e: MouseEvent) => {
      mouse.targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.targetY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', onMouseMove, { passive: true });

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', onResize);

    // Animation loop
    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const progress = scrollProgressRef.current;
      const velocity = scrollVelocityRef.current;

      // Smooth mouse lerp
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      // Polished gunmetal-titanium on light bg, brighter liquid-platinum on dark bg
      const isDark = themeRef.current === 'dark';
      chromeMat.color.lerp(new THREE.Color(isDark ? 0xb8bccb : 0x6e7282), 0.05);
      chromeMat.envMapIntensity += ((isDark ? 1.65 : 1.45) - chromeMat.envMapIntensity) * 0.05;

      // Scroll-choreographed X / Y / Scale positioning:
      // 0.0 (Hero): frames right side cleanly without blocking NIRANJAN GOWDA
      // 0.20 - 0.72 (Cascading Cards): sits right-center behind the frosted cards like lenis.dev
      // 0.72 - 1.0 (Quant Lab & Footer): drifts gently to the side
      let targetX = 2.05;
      let targetY = -0.1;
      let targetScale = 0.86;

      if (progress < 0.2) {
        const p = progress / 0.2;
        targetX = 2.05 * (1 - p) + 2.25 * p;
        targetY = -0.1 * (1 - p) + 0.05 * p;
        targetScale = 0.86 + p * 0.06;
      } else if (progress < 0.74) {
        const p = (progress - 0.2) / 0.54;
        targetX = 2.25 + Math.sin(p * Math.PI) * 0.25;
        targetY = Math.cos(p * Math.PI * 1.4) * 0.22;
        targetScale = 0.92 + Math.sin(p * Math.PI) * 0.08;
      } else {
        const p = (progress - 0.74) / 0.26;
        targetX = 2.25 * (1 - p) + 1.45 * p;
        targetY = -0.18 * p;
        targetScale = 0.86 - p * 0.1;
      }

      // On mobile keep centered and slightly smaller
      if (window.innerWidth < 768) {
        targetX *= 0.25;
        targetScale *= 0.72;
      }

      group.position.x += (targetX + mouse.x * 0.35 - group.position.x) * 0.05;
      group.position.y += (targetY - mouse.y * 0.28 + Math.sin(t * 0.8) * 0.1 - group.position.y) * 0.05;

      const s = group.scale.x + (targetScale - group.scale.x) * 0.05;
      group.scale.setScalar(s);

      // Scroll-driven rotation + live Lenis velocity spin
      const velSpin = Math.min(Math.abs(velocity) * 0.004, 0.18);
      knotMesh.rotation.x = t * 0.18 + progress * Math.PI * 3.2 + mouse.y * 0.35;
      knotMesh.rotation.y = t * 0.26 + progress * Math.PI * 4.5 + mouse.x * 0.45 + velSpin;
      knotMesh.rotation.z = Math.sin(t * 0.3) * 0.2;

      ring1.rotation.z = t * 0.32 + progress * Math.PI * 2;
      ring1.rotation.x = Math.PI * 0.34 + mouse.y * 0.25;

      ring2.rotation.y = -t * 0.28 - progress * Math.PI * 2.5;
      ring2.rotation.z = Math.PI * 0.18 + mouse.x * 0.2;

      satellites.forEach((sat) => {
        const a = t * sat.speed + sat.offset + progress * 4.0;
        sat.mesh.position.set(
          Math.cos(a) * sat.radius,
          Math.sin(a * 1.4) * sat.yAmp,
          Math.sin(a) * sat.radius * 0.7
        );
        sat.mesh.rotation.x = a;
        sat.mesh.rotation.y = a * 0.7;
      });

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);
      knotGeo.dispose();
      ring1Geo.dispose();
      ring2Geo.dispose();
      satGeo.dispose();
      chromeMat.dispose();
      accentChromeMat.dispose();
      envRT.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [scrollProgressRef, scrollVelocityRef]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 z-[1] pointer-events-none"
    />
  );
}
