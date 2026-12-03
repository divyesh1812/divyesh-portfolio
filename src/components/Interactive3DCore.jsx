import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function Interactive3DCore() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 320;
    const height = container.clientHeight || 320;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 6.2);

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return undefined;
    }
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    // Inner glowing core
    const coreGeo = new THREE.IcosahedronGeometry(1.15, 0);
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0xff1e38,
      wireframe: true,
      transparent: true,
      opacity: 0.9
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    group.add(coreMesh);

    // Solid dark inner core with subtle red emissive feel
    const innerGeo = new THREE.OctahedronGeometry(0.75, 0);
    const innerMat = new THREE.MeshBasicMaterial({
      color: 0x6e0010,
      transparent: true,
      opacity: 0.75
    });
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    group.add(innerMesh);

    // Outer cyber cage
    const cageGeo = new THREE.DodecahedronGeometry(1.75, 0);
    const cageMat = new THREE.MeshBasicMaterial({
      color: 0xff4d64,
      wireframe: true,
      transparent: true,
      opacity: 0.28
    });
    const cageMesh = new THREE.Mesh(cageGeo, cageMat);
    group.add(cageMesh);

    // Two tilted orbital rings
    const ringGeo1 = new THREE.TorusGeometry(2.15, 0.025, 12, 72);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: 0xff1e38,
      transparent: true,
      opacity: 0.65
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.x = Math.PI / 3;
    ring1.rotation.y = Math.PI / 6;
    group.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(2.4, 0.018, 12, 72);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.22
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.x = -Math.PI / 3;
    ring2.rotation.z = Math.PI / 5;
    group.add(ring2);

    // Orbiting nodes
    const nodeGeo = new THREE.SphereGeometry(0.065, 12, 12);
    const nodeMat = new THREE.MeshBasicMaterial({ color: 0xff5a6e });
    const nodes = [];
    for (let i = 0; i < 6; i++) {
      const node = new THREE.Mesh(nodeGeo, nodeMat);
      node.userData = {
        angle: (i / 6) * Math.PI * 2,
        radius: 2.15,
        speed: 0.9 + (i % 2) * 0.35
      };
      group.add(node);
      nodes.push(node);
    }

    // Drag-to-rotate interaction
    let isDragging = false;
    let isHovered = false;
    let prevX = 0;
    let prevY = 0;
    let velX = 0.008;
    let velY = 0.012;

    const onPointerDown = (e) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
      container.setPointerCapture?.(e.pointerId);
    };

    const onPointerMove = (e) => {
      if (!isDragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      velY = dx * 0.008;
      velX = dy * 0.008;
      group.rotation.y += velY;
      group.rotation.x += velX;
      prevX = e.clientX;
      prevY = e.clientY;
    };

    const onPointerUp = (e) => {
      isDragging = false;
      container.releasePointerCapture?.(e.pointerId);
    };

    const onPointerEnter = () => {
      isHovered = true;
    };
    const onPointerLeave = () => {
      isHovered = false;
      isDragging = false;
    };

    container.addEventListener('pointerdown', onPointerDown);
    container.addEventListener('pointermove', onPointerMove);
    container.addEventListener('pointerup', onPointerUp);
    container.addEventListener('pointerenter', onPointerEnter);
    container.addEventListener('pointerleave', onPointerLeave);

    let resizeRaf = 0;
    const resizeObserver = new ResizeObserver(() => {
      cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(() => {
        const w = container.clientWidth || 320;
        const h = container.clientHeight || 320;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      });
    });
    resizeObserver.observe(container);

    const clock = new THREE.Clock();
    let frameId = 0;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      if (!isDragging) {
        const boost = isHovered ? 1.8 : 1.0;
        velX *= 0.96;
        velY *= 0.96;
        group.rotation.y += velY + 0.006 * boost;
        group.rotation.x += velX + Math.sin(t * 0.7) * 0.0015;
      }

      coreMesh.rotation.y = -t * 0.45;
      innerMesh.rotation.x = t * 0.6;
      cageMesh.rotation.z = t * 0.2;
      ring1.rotation.z = t * 0.35;
      ring2.rotation.y = -t * 0.25;

      const pulse = 1 + Math.sin(t * 2.4) * (isHovered ? 0.08 : 0.04);
      coreMesh.scale.setScalar(pulse);

      nodes.forEach((node, idx) => {
        const a = node.userData.angle + t * node.userData.speed;
        const r = node.userData.radius;
        node.position.set(
          Math.cos(a) * r,
          Math.sin(a * 1.5 + idx) * 0.85,
          Math.sin(a) * r
        );
      });

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      cancelAnimationFrame(resizeRaf);
      resizeObserver.disconnect();
      container.removeEventListener('pointerdown', onPointerDown);
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerup', onPointerUp);
      container.removeEventListener('pointerenter', onPointerEnter);
      container.removeEventListener('pointerleave', onPointerLeave);

      [coreGeo, innerGeo, cageGeo, ringGeo1, ringGeo2, nodeGeo].forEach((g) => g.dispose());
      [coreMat, innerMat, cageMat, ringMat1, ringMat2, nodeMat].forEach((m) => m.dispose());
      renderer.dispose();
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="interactive-3d-core"
      title="Drag to rotate 3D core"
      role="img"
      aria-label="Interactive 3D futuristic wireframe core — drag to rotate"
    />
  );
}
