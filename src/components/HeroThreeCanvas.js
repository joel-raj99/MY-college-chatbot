"use client";

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function HeroThreeCanvas() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let animationFrameId = null;
    let renderer = null;

    try {
      const width = container.clientWidth || window.innerWidth;
      const height = container.clientHeight || window.innerHeight;

      const scene = new THREE.Scene();

      const camera = new THREE.PerspectiveCamera(55, width / height, 0.1, 100);
      camera.position.z = 8.5;

      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance'
      });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setClearColor(0x000000, 0);
      container.appendChild(renderer.domElement);

      // Ambient & Directional Lights for subtle 3D depth
      const ambientLight = new THREE.AmbientLight(0xffffff, 0.9);
      scene.add(ambientLight);

      const pointLight1 = new THREE.PointLight(0x8b5cf6, 2.8, 30);
      pointLight1.position.set(5, 4, 6);
      scene.add(pointLight1);

      const pointLight2 = new THREE.PointLight(0x22d3ee, 2.2, 30);
      pointLight2.position.set(-6, -3, 5);
      scene.add(pointLight2);

      // Main 3D Academic/AI Geometric Group (positioned softly to the right on wide screens)
      const heroGroup = new THREE.Group();
      heroGroup.position.set(width >= 1024 ? 2.6 : 0, 0.1, 0);
      scene.add(heroGroup);

      // Outer Wireframe Icosahedron
      const icoGeo = new THREE.IcosahedronGeometry(2.05, 1);
      const icoMat = new THREE.MeshBasicMaterial({
        color: 0xa78bfa,
        wireframe: true,
        transparent: true,
        opacity: 0.32
      });
      const icoMesh = new THREE.Mesh(icoGeo, icoMat);
      heroGroup.add(icoMesh);

      // Inner Glowing Core Geometry
      const coreGeo = new THREE.OctahedronGeometry(1.15, 2);
      const coreMat = new THREE.MeshStandardMaterial({
        color: 0x6366f1,
        emissive: 0x4338ca,
        emissiveIntensity: 0.55,
        roughness: 0.25,
        metalness: 0.75,
        transparent: true,
        opacity: 0.85
      });
      const coreMesh = new THREE.Mesh(coreGeo, coreMat);
      heroGroup.add(coreMesh);

      // Orbital Torus Ring
      const torusGeo = new THREE.TorusGeometry(2.85, 0.025, 16, 120);
      const torusMat = new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.45
      });
      const torusMesh = new THREE.Mesh(torusGeo, torusMat);
      torusMesh.rotation.x = Math.PI / 2.6;
      torusMesh.rotation.y = Math.PI / 6;
      heroGroup.add(torusMesh);

      // Second Cross Orbital Ring
      const torus2Geo = new THREE.TorusGeometry(3.25, 0.018, 12, 120);
      const torus2Mat = new THREE.MeshBasicMaterial({
        color: 0xc084fc,
        transparent: true,
        opacity: 0.28
      });
      const torus2Mesh = new THREE.Mesh(torus2Geo, torus2Mat);
      torus2Mesh.rotation.x = -Math.PI / 3.2;
      torus2Mesh.rotation.z = Math.PI / 5;
      heroGroup.add(torus2Mesh);

      // Floating Particle Constellation Field
      const particleCount = 420;
      const positions = new Float32Array(particleCount * 3);
      const colors = new Float32Array(particleCount * 3);

      const c1 = new THREE.Color(0x8b5cf6);
      const c2 = new THREE.Color(0x38bdf8);
      const c3 = new THREE.Color(0xe0e7ff);

      for (let i = 0; i < particleCount; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 22;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 14;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 12;

        const picked = i % 3 === 0 ? c1 : i % 3 === 1 ? c2 : c3;
        colors[i * 3] = picked.r;
        colors[i * 3 + 1] = picked.g;
        colors[i * 3 + 2] = picked.b;
      }

      const particleGeo = new THREE.BufferGeometry();
      particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

      const particleMat = new THREE.PointsMaterial({
        size: 0.055,
        vertexColors: true,
        transparent: true,
        opacity: 0.78
      });
      const particles = new THREE.Points(particleGeo, particleMat);
      scene.add(particles);

      // Mouse & Scroll Parallax Targets
      let targetMouseX = 0;
      let targetMouseY = 0;
      let currentMouseX = 0;
      let currentMouseY = 0;

      const handlePointerMove = (e) => {
        targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
        targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2;
      };

      const handleResize = () => {
        if (!container || !renderer) return;
        const w = container.clientWidth || window.innerWidth;
        const h = container.clientHeight || window.innerHeight;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
        heroGroup.position.x = w >= 1024 ? 2.6 : 0;
      };

      window.addEventListener('pointermove', handlePointerMove, { passive: true });
      window.addEventListener('resize', handleResize);

      const clock = new THREE.Clock();

      const animate = () => {
        animationFrameId = requestAnimationFrame(animate);
        const elapsed = clock.getElapsedTime();
        const scrollProgress = Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1.5);

        currentMouseX += (targetMouseX - currentMouseX) * 0.05;
        currentMouseY += (targetMouseY - currentMouseY) * 0.05;

        // Smooth 3D Mesh Rotation + Scroll Depth
        icoMesh.rotation.y = elapsed * 0.22 + currentMouseX * 0.35;
        icoMesh.rotation.x = elapsed * 0.14 - currentMouseY * 0.25;

        coreMesh.rotation.y = -elapsed * 0.35;
        coreMesh.rotation.z = elapsed * 0.2;

        torusMesh.rotation.z = elapsed * 0.18;
        torus2Mesh.rotation.y = -elapsed * 0.15;

        heroGroup.position.y = 0.1 - scrollProgress * 1.4 + Math.sin(elapsed * 0.9) * 0.12;
        heroGroup.rotation.z = scrollProgress * 0.25;

        particles.rotation.y = elapsed * 0.03 + currentMouseX * 0.08;
        particles.rotation.x = -currentMouseY * 0.06;
        particles.position.y = -scrollProgress * 1.1;

        camera.position.x = currentMouseX * 0.35;
        camera.position.y = -currentMouseY * 0.25;
        camera.lookAt(0, 0, 0);

        renderer.render(scene, camera);
      };

      animate();

      return () => {
        window.removeEventListener('pointermove', handlePointerMove);
        window.removeEventListener('resize', handleResize);
        if (animationFrameId) cancelAnimationFrame(animationFrameId);

        icoGeo.dispose();
        icoMat.dispose();
        coreGeo.dispose();
        coreMat.dispose();
        torusGeo.dispose();
        torusMat.dispose();
        torus2Geo.dispose();
        torus2Mat.dispose();
        particleGeo.dispose();
        particleMat.dispose();

        if (renderer) {
          renderer.dispose();
          if (renderer.domElement && renderer.domElement.parentNode === container) {
            container.removeChild(renderer.domElement);
          }
        }
      };
    } catch (err) {
      console.warn('WebGL Three.js scene unavailable:', err);
    }
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 pointer-events-none z-10 overflow-hidden"
      aria-hidden="true"
    />
  );
}
