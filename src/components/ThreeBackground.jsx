import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const CODE_TOKENS = ['{ }', '</>', '01', 'DBMS', 'int', 'def', 'CSS', '0xFF', 'SQL', '() =>'];

function createCodeTokenTexture(text, color = '#ff2a44') {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.font = '600 24px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.shadowColor = color;
  ctx.shadowBlur = 12;
  ctx.fillStyle = color;
  ctx.fillText(text, canvas.width / 2, canvas.height / 2);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

export default function ThreeBackground() {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x050507, 0.032);

    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      120
    );
    camera.position.set(0, 1.5, 16);

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance'
      });
    } catch {
      return undefined;
    }
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x050507, 1);
    container.appendChild(renderer.domElement);

    const disposableGeometries = [];
    const disposableMaterials = [];
    const disposableTextures = [];

    // 1. Cybernetic Perspective Grid Floor
    const gridSize = 60;
    const gridDivisions = 42;
    const gridGeo = new THREE.PlaneGeometry(gridSize, gridSize, gridDivisions, gridDivisions);
    gridGeo.rotateX(-Math.PI / 2);
    const gridMat = new THREE.MeshBasicMaterial({
      color: 0xb80d24,
      wireframe: true,
      transparent: true,
      opacity: 0.16
    });
    const gridMesh = new THREE.Mesh(gridGeo, gridMat);
    gridMesh.position.y = -6.5;
    gridMesh.position.z = -10;
    scene.add(gridMesh);
    disposableGeometries.push(gridGeo);
    disposableMaterials.push(gridMat);

    const gridPositions = gridGeo.attributes.position;
    const initialGridY = new Float32Array(gridPositions.count);
    for (let i = 0; i < gridPositions.count; i++) {
      initialGridY[i] = gridPositions.getY(i);
    }

    // 2. Particle Starfield & Crimson Data Nodes
    const particleCount = 420;
    const particlePositions = new Float32Array(particleCount * 3);
    const particleColors = new Float32Array(particleCount * 3);

    const redColor = new THREE.Color(0xff1e38);
    const softRed = new THREE.Color(0xff5268);
    const whiteColor = new THREE.Color(0xd4d4d8);

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      particlePositions[i3] = (Math.random() - 0.5) * 44;
      particlePositions[i3 + 1] = (Math.random() - 0.5) * 28;
      particlePositions[i3 + 2] = (Math.random() - 0.5) * 34 - 4;

      const pick = Math.random();
      const c = pick < 0.55 ? redColor : pick < 0.8 ? softRed : whiteColor;
      particleColors[i3] = c.r;
      particleColors[i3 + 1] = c.g;
      particleColors[i3 + 2] = c.b;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(particleColors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: 0.11,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending
    });
    const particlePoints = new THREE.Points(particleGeo, particleMat);
    scene.add(particlePoints);
    disposableGeometries.push(particleGeo);
    disposableMaterials.push(particleMat);

    // 3. Floating 3D Geometric Wireframe Shapes
    const wireGroup = new THREE.Group();
    scene.add(wireGroup);

    const shapeSpecs = [
      {
        geo: new THREE.IcosahedronGeometry(2.3, 1),
        pos: [-8.5, 3.2, -7],
        color: 0xff1e38,
        opacity: 0.22,
        speed: [0.16, 0.24]
      },
      {
        geo: new THREE.OctahedronGeometry(1.7, 0),
        pos: [9.5, -2.1, -6],
        color: 0xff334b,
        opacity: 0.25,
        speed: [-0.2, 0.18]
      },
      {
        geo: new THREE.TorusKnotGeometry(1.8, 0.42, 90, 14),
        pos: [8.2, 4.4, -12],
        color: 0xd90429,
        opacity: 0.16,
        speed: [0.12, -0.15]
      },
      {
        geo: new THREE.TorusGeometry(2.6, 0.05, 12, 64),
        pos: [-7.5, -3.5, -10],
        color: 0xff1e38,
        opacity: 0.26,
        speed: [0.22, 0.1]
      }
    ];

    const floatingShapes = shapeSpecs.map((spec) => {
      const mat = new THREE.MeshBasicMaterial({
        color: spec.color,
        wireframe: true,
        transparent: true,
        opacity: spec.opacity
      });
      const mesh = new THREE.Mesh(spec.geo, mat);
      mesh.position.set(...spec.pos);
      mesh.userData = {
        baseY: spec.pos[1],
        speedX: spec.speed[0],
        speedY: spec.speed[1],
        phase: Math.random() * Math.PI * 2
      };
      wireGroup.add(mesh);
      disposableGeometries.push(spec.geo);
      disposableMaterials.push(mat);
      return mesh;
    });

    // 4. Floating Coding Syntax Sprites in 3D Depth
    const codeSprites = [];
    for (let i = 0; i < 18; i++) {
      const token = CODE_TOKENS[i % CODE_TOKENS.length];
      const texture = createCodeTokenTexture(
        token,
        i % 3 === 0 ? 'rgba(255, 255, 255, 0.42)' : 'rgba(255, 42, 68, 0.58)'
      );
      const spriteMat = new THREE.SpriteMaterial({
        map: texture,
        transparent: true,
        opacity: 0.48,
        depthWrite: false
      });
      const sprite = new THREE.Sprite(spriteMat);
      sprite.position.set(
        (Math.random() - 0.5) * 34,
        (Math.random() - 0.5) * 18,
        -4 - Math.random() * 18
      );
      sprite.scale.set(1.5, 0.75, 1);
      sprite.userData = {
        baseY: sprite.position.y,
        floatSpeed: 0.4 + Math.random() * 0.6,
        phase: Math.random() * Math.PI * 2
      };
      scene.add(sprite);
      codeSprites.push(sprite);
      disposableTextures.push(texture);
      disposableMaterials.push(spriteMat);
    }

    // Pointer & Scroll Interactivity
    const targetPointer = { x: 0, y: 0 };
    const currentPointer = { x: 0, y: 0 };
    let scrollFactor = 0;

    const handlePointerMove = (e) => {
      targetPointer.x = (e.clientX / window.innerWidth - 0.5) * 2;
      targetPointer.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const handleScroll = () => {
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      scrollFactor = window.scrollY / maxScroll;
    };

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize);

    const clock = new THREE.Clock();
    let animFrameId = 0;

    const animate = () => {
      animFrameId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      currentPointer.x += (targetPointer.x - currentPointer.x) * 0.05;
      currentPointer.y += (targetPointer.y - currentPointer.y) * 0.05;

      // Camera subtle parallax + scroll depth
      camera.position.x = currentPointer.x * 1.4;
      camera.position.y = 1.5 - currentPointer.y * 0.9 - scrollFactor * 2.2;
      camera.lookAt(0, -scrollFactor * 1.5, -6);

      // Animate cyber grid wave
      for (let i = 0; i < gridPositions.count; i++) {
        const x = gridPositions.getX(i);
        const z = gridPositions.getZ(i);
        const wave = Math.sin(x * 0.25 + elapsed * 1.2) * Math.cos(z * 0.25 + elapsed * 0.9) * 0.35;
        gridPositions.setY(i, initialGridY[i] + wave);
      }
      gridPositions.needsUpdate = true;

      // Rotate particles gently
      particlePoints.rotation.y = elapsed * 0.03 + currentPointer.x * 0.08;
      particlePoints.rotation.x = currentPointer.y * 0.05;

      // Animate wireframe shapes
      floatingShapes.forEach((mesh) => {
        const { baseY, speedX, speedY, phase } = mesh.userData;
        mesh.rotation.x += speedX * 0.01;
        mesh.rotation.y += speedY * 0.01;
        mesh.position.y = baseY + Math.sin(elapsed * 0.8 + phase) * 0.55;
      });
      wireGroup.rotation.y = currentPointer.x * 0.12 + scrollFactor * 0.45;

      // Drift code tokens
      codeSprites.forEach((sprite) => {
        const { baseY, floatSpeed, phase } = sprite.userData;
        sprite.position.y = baseY + Math.sin(elapsed * floatSpeed + phase) * 0.45;
      });

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animFrameId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);

      disposableGeometries.forEach((g) => g.dispose());
      disposableMaterials.forEach((m) => m.dispose());
      disposableTextures.forEach((t) => t.dispose());
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className="three-bg-canvas" aria-hidden="true" />;
}
