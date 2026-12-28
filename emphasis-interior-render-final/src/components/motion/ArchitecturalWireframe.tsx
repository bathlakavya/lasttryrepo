"use client";

import { useEffect, useRef, useState } from "react";

/**
 * At most one subtle Three.js architectural wireframe line structure.
 * Automatically falls back to a static SVG on reduced-motion, mobile, or WebGL error.
 */
export function ArchitecturalWireframe({ className = "" }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [fallback, setFallback] = useState(true);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isSmallScreen = window.innerWidth < 1024;
    if (prefersReduced || isSmallScreen) {
      setFallback(true);
      return;
    }

    let cleanup: (() => void) | undefined;
    let cancelled = false;

    const init = async () => {
      try {
        const THREE = await import("three");
        const container = containerRef.current;
        if (!container || cancelled) return;

        const width = container.clientWidth || 320;
        const height = container.clientHeight || 320;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
        camera.position.set(3.2, 2.1, 4.4);
        camera.lookAt(0, 0, 0);

        const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
        renderer.setSize(width, height);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
        container.innerHTML = "";
        container.appendChild(renderer.domElement);
        setFallback(false);

        const group = new THREE.Group();
        const mat = new THREE.LineBasicMaterial({
          color: 0xc8a96e,
          transparent: true,
          opacity: 0.38,
        });

        const outerGeo = new THREE.EdgesGeometry(new THREE.BoxGeometry(2.1, 1.4, 2.1));
        group.add(new THREE.LineSegments(outerGeo, mat));

        const innerGeo = new THREE.EdgesGeometry(new THREE.BoxGeometry(1.15, 2.0, 1.15));
        const innerMat = new THREE.LineBasicMaterial({
          color: 0xf4efe6,
          transparent: true,
          opacity: 0.22,
        });
        const inner = new THREE.LineSegments(innerGeo, innerMat);
        inner.position.set(0.35, 0.2, -0.2);
        group.add(inner);

        scene.add(group);

        let raf = 0;
        const animate = () => {
          group.rotation.y += 0.0022;
          group.rotation.x = Math.sin(performance.now() * 0.00025) * 0.08;
          renderer.render(scene, camera);
          raf = window.requestAnimationFrame(animate);
        };
        raf = window.requestAnimationFrame(animate);

        cleanup = () => {
          window.cancelAnimationFrame(raf);
          outerGeo.dispose();
          innerGeo.dispose();
          mat.dispose();
          innerMat.dispose();
          renderer.dispose();
        };
      } catch {
        setFallback(true);
      }
    };

    init();
    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, []);

  return (
    <div ref={containerRef} className={`relative ${className}`} aria-hidden="true">
      {fallback && (
        <svg viewBox="0 0 240 200" fill="none" className="h-full w-full opacity-45">
          <rect x="42" y="48" width="132" height="104" stroke="#C8A96E" strokeWidth="0.9" />
          <rect x="78" y="28" width="120" height="120" stroke="#F4EFE6" strokeOpacity="0.45" strokeWidth="0.7" />
          <line x1="42" y1="48" x2="78" y2="28" stroke="#C8A96E" strokeOpacity="0.6" strokeWidth="0.7" />
          <line x1="174" y1="48" x2="198" y2="28" stroke="#C8A96E" strokeOpacity="0.6" strokeWidth="0.7" />
          <line x1="42" y1="152" x2="78" y2="148" stroke="#C8A96E" strokeOpacity="0.6" strokeWidth="0.7" />
          <line x1="174" y1="152" x2="198" y2="148" stroke="#C8A96E" strokeOpacity="0.6" strokeWidth="0.7" />
        </svg>
      )}
    </div>
  );
}
