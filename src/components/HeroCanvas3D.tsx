import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useReducedMotion } from '../hooks/useReducedMotion';

export const HeroCanvas3D: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    let rafId = 0;

    try {
      const scene = new THREE.Scene();
      scene.fog = new THREE.FogExp2(0x06060b, 0.038);

      const width = container.clientWidth || window.innerWidth;
      const height = container.clientHeight || window.innerHeight;

      const camera = new THREE.PerspectiveCamera(55, width / height, 0.1, 120);
      camera.position.set(0, 2.8, 13);

      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setClearColor(0x000000, 0);
      container.appendChild(renderer.domElement);

      // 1. Cyber Terrain Wireframe Plane
      const gridGeo = new THREE.PlaneGeometry(54, 42, 48, 36);
      gridGeo.rotateX(-Math.PI / 2);
      const posAttr = gridGeo.attributes.position;
      const baseHeights = new Float32Array(posAttr.count);
      for (let i = 0; i < posAttr.count; i++) {
        const x = posAttr.getX(i);
        const z = posAttr.getZ(i);
        const wave = Math.sin(x * 0.25) * 0.65 + Math.cos(z * 0.28) * 0.65;
        baseHeights[i] = wave;
        posAttr.setY(i, wave - 3.6);
      }
      gridGeo.computeVertexNormals();

      const gridMat = new THREE.MeshBasicMaterial({
        color: 0x3b82f6,
        wireframe: true,
        transparent: true,
        opacity: 0.16,
      });
      const terrain = new THREE.Mesh(gridGeo, gridMat);
      scene.add(terrain);

      // 2. Floating Geometric Core + Orbital Rings
      const coreGroup = new THREE.Group();
      coreGroup.position.set(5.4, 1.5, -5.2);

      const icoGeo = new THREE.IcosahedronGeometry(2.1, 1);
      const icoMat = new THREE.MeshBasicMaterial({
        color: 0xa855f7,
        wireframe: true,
        transparent: true,
        opacity: 0.22,
      });
      const icosahedron = new THREE.Mesh(icoGeo, icoMat);
      coreGroup.add(icosahedron);

      const ringGeo = new THREE.TorusGeometry(3.15, 0.025, 16, 100);
      const ringMat = new THREE.MeshBasicMaterial({
        color: 0x00d4ff,
        transparent: true,
        opacity: 0.4,
      });
      const ringOne = new THREE.Mesh(ringGeo, ringMat);
      ringOne.rotation.x = Math.PI / 2.4;
      coreGroup.add(ringOne);

      const ringTwo = new THREE.Mesh(
        new THREE.TorusGeometry(3.85, 0.02, 16, 100),
        new THREE.MeshBasicMaterial({
          color: 0xd946ef,
          transparent: true,
          opacity: 0.28,
        }),
      );
      ringTwo.rotation.y = Math.PI / 3;
      coreGroup.add(ringTwo);

      scene.add(coreGroup);

      // 3. Electric Particle Field
      const particleCount = 460;
      const pGeo = new THREE.BufferGeometry();
      const positions = new Float32Array(particleCount * 3);
      const colors = new Float32Array(particleCount * 3);
      const blue = new THREE.Color(0x3b82f6);
      const purple = new THREE.Color(0xa855f7);
      const cyan = new THREE.Color(0x00d4ff);

      for (let i = 0; i < particleCount; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 34;
        positions[i * 3 + 1] = (Math.random() - 0.35) * 18;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 26;

        const c = i % 3 === 0 ? cyan : i % 2 === 0 ? purple : blue;
        colors[i * 3] = c.r;
        colors[i * 3 + 1] = c.g;
        colors[i * 3 + 2] = c.b;
      }

      pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      pGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

      const pMat = new THREE.PointsMaterial({
        size: 0.095,
        vertexColors: true,
        transparent: true,
        opacity: 0.85,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const particles = new THREE.Points(pGeo, pMat);
      scene.add(particles);

      let mouseX = 0;
      let mouseY = 0;
      const onPointerMove = (e: PointerEvent) => {
        mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
        mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
      };
      window.addEventListener('pointermove', onPointerMove, { passive: true });

      const onResize = () => {
        if (!container || !renderer) return;
        const w = container.clientWidth || window.innerWidth;
        const h = container.clientHeight || window.innerHeight;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };
      window.addEventListener('resize', onResize);

      const clock = new THREE.Clock();

      const renderFrame = () => {
        const elapsed = clock.getElapsedTime();

        if (!reducedMotion) {
          // Gently animate terrain waves
          for (let i = 0; i < posAttr.count; i++) {
            const x = posAttr.getX(i);
            const z = posAttr.getZ(i);
            const wave =
              Math.sin(x * 0.25 + elapsed * 0.55) * 0.55 +
              Math.cos(z * 0.28 + elapsed * 0.45) * 0.55;
            posAttr.setY(i, wave - 3.6);
          }
          posAttr.needsUpdate = true;

          icosahedron.rotation.y = elapsed * 0.22;
          icosahedron.rotation.x = elapsed * 0.14;
          ringOne.rotation.z = elapsed * 0.3;
          ringTwo.rotation.z = -elapsed * 0.2;
          particles.rotation.y = elapsed * 0.03;

          camera.position.x += (mouseX * 1.15 - camera.position.x) * 0.04;
          camera.position.y += (2.8 - mouseY * 0.65 - camera.position.y) * 0.04;
          camera.lookAt(0, 0, -2);
        }

        renderer?.render(scene, camera);

        if (!reducedMotion) {
          rafId = window.requestAnimationFrame(renderFrame);
        }
      };

      renderFrame();

      return () => {
        window.cancelAnimationFrame(rafId);
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('resize', onResize);
        gridGeo.dispose();
        gridMat.dispose();
        icoGeo.dispose();
        icoMat.dispose();
        ringGeo.dispose();
        ringMat.dispose();
        pGeo.dispose();
        pMat.dispose();
        renderer?.dispose();
        if (renderer?.domElement && renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      };
    } catch {
      // Fallback gracefully if WebGL context cannot be initialized
      return undefined;
    }
  }, [reducedMotion]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 opacity-90"
    />
  );
};
