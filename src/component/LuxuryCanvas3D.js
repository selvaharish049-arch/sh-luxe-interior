import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Lightweight Three.js architectural 3D ambient sculpture for hero & luxury showcases.
 * Automatically disables on narrow mobile screens or reduced-motion preferences for smooth performance.
 */
const LuxuryCanvas3D = ({ className = '', intensity = 1 }) => {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || (typeof window !== 'undefined' && window.innerWidth < 640)) {
      return;
    }

    let renderer;
    let scene;
    let camera;
    let frameId;
    let disposed = false;

    const geometries = [];
    const materials = [];

    try {
      const width = container.clientWidth || 600;
      const height = container.clientHeight || 500;

      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
      camera.position.set(0, 0.2, 6.2);

      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.setSize(width, height);
      renderer.setClearColor(0x000000, 0);
      container.appendChild(renderer.domElement);

      // Soft warm architectural lighting
      const ambientLight = new THREE.AmbientLight(0xfaf8f2, 1.1);
      scene.add(ambientLight);

      const keyLight = new THREE.DirectionalLight(0xf2ebdd, 1.4);
      keyLight.position.set(4, 5, 5);
      scene.add(keyLight);

      const rimLight = new THREE.PointLight(0x743b46, 1.8, 18);
      rimLight.position.set(-3, -2, 3);
      scene.add(rimLight);

      const group = new THREE.Group();
      group.position.set(1.3, 0, 0);
      scene.add(group);

      // Outer architectural wireframe frame
      const outerGeo = new THREE.IcosahedronGeometry(1.55, 0);
      const outerMat = new THREE.MeshBasicMaterial({
        color: 0xfaf8f2,
        wireframe: true,
        transparent: true,
        opacity: 0.28 * intensity
      });
      geometries.push(outerGeo);
      materials.push(outerMat);
      const outerMesh = new THREE.Mesh(outerGeo, outerMat);
      group.add(outerMesh);

      // Inner translucent sculptural core
      const coreGeo = new THREE.OctahedronGeometry(0.95, 1);
      const coreMat = new THREE.MeshStandardMaterial({
        color: 0xa3a995,
        roughness: 0.35,
        metalness: 0.25,
        transparent: true,
        opacity: 0.32 * intensity
      });
      geometries.push(coreGeo);
      materials.push(coreMat);
      const coreMesh = new THREE.Mesh(coreGeo, coreMat);
      group.add(coreMesh);

      // Warm Burgundy orbital ring
      const ringGeo = new THREE.TorusGeometry(1.95, 0.02, 16, 72);
      const ringMat = new THREE.MeshBasicMaterial({
        color: 0x743b46,
        transparent: true,
        opacity: 0.45 * intensity
      });
      geometries.push(ringGeo);
      materials.push(ringMat);
      const ringMesh = new THREE.Mesh(ringGeo, ringMat);
      ringMesh.rotation.x = Math.PI / 3;
      ringMesh.rotation.y = Math.PI / 6;
      group.add(ringMesh);

      // Subtle floating ivory dust particles
      const count = 42;
      const positions = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 9;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 5.5;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 4;
      }
      const pGeo = new THREE.BufferGeometry();
      pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      const pMat = new THREE.PointsMaterial({
        color: 0xfaf8f2,
        size: 0.055,
        transparent: true,
        opacity: 0.5
      });
      geometries.push(pGeo);
      materials.push(pMat);
      const particles = new THREE.Points(pGeo, pMat);
      scene.add(particles);

      let targetX = 0;
      let targetY = 0;

      const handlePointerMove = (e) => {
        const nx = (e.clientX / window.innerWidth) * 2 - 1;
        const ny = (e.clientY / window.innerHeight) * 2 - 1;
        targetX = nx * 0.35;
        targetY = ny * 0.25;
      };

      const handleResize = () => {
        if (!container || !renderer || !camera) return;
        const w = container.clientWidth || 600;
        const h = container.clientHeight || 500;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };

      window.addEventListener('pointermove', handlePointerMove, { passive: true });
      window.addEventListener('resize', handleResize);

      const clock = new THREE.Clock();
      const animate = () => {
        if (disposed) return;
        frameId = requestAnimationFrame(animate);
        const t = clock.getElapsedTime();

        outerMesh.rotation.y = t * 0.16 + targetX * 0.6;
        outerMesh.rotation.x = Math.sin(t * 0.25) * 0.18 + targetY * 0.4;

        coreMesh.rotation.y = -t * 0.22;
        coreMesh.rotation.z = t * 0.12;

        ringMesh.rotation.z = t * 0.1;
        group.position.y = Math.sin(t * 0.8) * 0.12;

        particles.rotation.y = t * 0.03;

        renderer.render(scene, camera);
      };

      animate();

      return () => {
        disposed = true;
        if (frameId) cancelAnimationFrame(frameId);
        window.removeEventListener('pointermove', handlePointerMove);
        window.removeEventListener('resize', handleResize);
        geometries.forEach((g) => g.dispose());
        materials.forEach((m) => m.dispose());
        if (renderer) {
          renderer.dispose();
          if (renderer.domElement && renderer.domElement.parentNode === container) {
            container.removeChild(renderer.domElement);
          }
        }
      };
    } catch (err) {
      // Fallback silently when WebGL is unavailable
      return undefined;
    }
  }, [intensity]);

  return <div ref={mountRef} className={`luxury-canvas-3d ${className}`} aria-hidden="true" />;
};

export default LuxuryCanvas3D;
