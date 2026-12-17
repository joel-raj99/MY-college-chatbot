"use client";

import React, { useEffect, useRef } from 'react';

export default function BlueMouseDragEffect() {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = null;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const trail = [];
    const particles = [];
    const ripples = [];
    const pointer = { x: -100, y: -100, isDragging: false, active: false };

    const BLUE_PALETTE = ['#2563eb', '#3b82f6', '#0ea5e9', '#38bdf8', '#60a5fa'];

    const spawnParticles = (x, y, count, speedScale = 1) => {
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = (0.6 + Math.random() * 2.4) * speedScale;
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          radius: 1.5 + Math.random() * 3.2,
          life: 1,
          decay: 0.02 + Math.random() * 0.022,
          color: BLUE_PALETTE[Math.floor(Math.random() * BLUE_PALETTE.length)],
        });
      }
      if (particles.length > 160) {
        particles.splice(0, particles.length - 160);
      }
    };

    const addTrailPoint = (x, y, isDrag) => {
      trail.push({
        x,
        y,
        life: 1,
        isDrag,
      });
      if (trail.length > 36) {
        trail.shift();
      }
    };

    const handlePointerDown = (e) => {
      pointer.isDragging = true;
      pointer.active = true;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      addTrailPoint(e.clientX, e.clientY, true);
      spawnParticles(e.clientX, e.clientY, 8, 1.25);
      ripples.push({ x: e.clientX, y: e.clientY, radius: 4, maxRadius: 42, life: 1 });
    };

    const handlePointerMove = (e) => {
      pointer.active = true;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      addTrailPoint(e.clientX, e.clientY, pointer.isDragging);

      if (pointer.isDragging) {
        spawnParticles(e.clientX, e.clientY, 3, 1.1);
      } else if (Math.random() < 0.35) {
        spawnParticles(e.clientX, e.clientY, 1, 0.55);
      }
    };

    const handlePointerUp = (e) => {
      if (pointer.isDragging) {
        ripples.push({ x: e.clientX, y: e.clientY, radius: 6, maxRadius: 56, life: 1 });
        spawnParticles(e.clientX, e.clientY, 10, 1.4);
      }
      pointer.isDragging = false;
    };

    const handlePointerLeave = () => {
      pointer.isDragging = false;
      pointer.active = false;
    };

    window.addEventListener('resize', resize);
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerup', handlePointerUp, { passive: true });
    window.addEventListener('pointercancel', handlePointerUp, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);

    const render = () => {
      animId = requestAnimationFrame(render);
      ctx.clearRect(0, 0, width, height);

      // 1. Subtle glowing blue pointer aura
      if (pointer.active) {
        const auraRadius = pointer.isDragging ? 38 : 22;
        const grad = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, auraRadius);
        grad.addColorStop(0, pointer.isDragging ? 'rgba(56, 189, 248, 0.45)' : 'rgba(59, 130, 246, 0.22)');
        grad.addColorStop(0.55, pointer.isDragging ? 'rgba(37, 99, 235, 0.22)' : 'rgba(37, 99, 235, 0.08)');
        grad.addColorStop(1, 'rgba(37, 99, 235, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, auraRadius, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Smooth fluid blue trail ribbon (thick glowing electric blue on drag)
      for (let i = trail.length - 1; i >= 0; i--) {
        trail[i].life -= trail[i].isDrag ? 0.032 : 0.055;
        if (trail[i].life <= 0) {
          trail.splice(i, 1);
        }
      }

      if (trail.length > 1) {
        ctx.save();
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        for (let i = 1; i < trail.length; i++) {
          const p0 = trail[i - 1];
          const p1 = trail[i];
          const ratio = i / trail.length;
          const alpha = Math.min(p1.life, 1) * (p1.isDrag ? 0.85 : 0.42);
          const lineWidth = (p1.isDrag ? 8.5 : 3.2) * ratio * p1.life;

          ctx.strokeStyle = p1.isDrag
            ? `rgba(56, 189, 248, ${alpha})`
            : `rgba(59, 130, 246, ${alpha})`;
          ctx.lineWidth = Math.max(lineWidth, 0.6);
          ctx.shadowColor = '#2563eb';
          ctx.shadowBlur = p1.isDrag ? 16 : 8;

          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.stroke();
        }
        ctx.restore();
      }

      // 3. Expanding blue click/release ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.radius += (rp.maxRadius - rp.radius) * 0.14;
        rp.life -= 0.045;

        if (rp.life <= 0) {
          ripples.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.strokeStyle = `rgba(56, 189, 248, ${rp.life * 0.65})`;
        ctx.lineWidth = 2;
        ctx.shadowColor = '#3b82f6';
        ctx.shadowBlur = 12;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.radius, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // 4. Blue glowing drag particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const pt = particles[i];
        pt.x += pt.vx;
        pt.y += pt.vy;
        pt.vx *= 0.96;
        pt.vy *= 0.96;
        pt.life -= pt.decay;

        if (pt.life <= 0) {
          particles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = pt.life;
        ctx.fillStyle = pt.color;
        ctx.shadowColor = '#3b82f6';
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.radius * pt.life, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    };

    render();

    return () => {
      if (animId) cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerUp);
      document.removeEventListener('mouseleave', handlePointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[9999]"
      aria-hidden="true"
    />
  );
}
