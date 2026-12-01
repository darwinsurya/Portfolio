import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { Line2 } from 'three/addons/lines/Line2.js';
import { LineGeometry } from 'three/addons/lines/LineGeometry.js';
import { LineMaterial } from 'three/addons/lines/LineMaterial.js';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

type Frame = [number, number];

function track(progress: number, frames: Frame[]) {
  if (progress <= frames[0][0]) return frames[0][1];
  for (let index = 0; index < frames.length - 1; index += 1) {
    const [startTime, startValue] = frames[index];
    const [endTime, endValue] = frames[index + 1];
    if (progress <= endTime) {
      const local = (progress - startTime) / Math.max(endTime - startTime, 0.0001);
      const eased = local * local * (3 - 2 * local);
      return startValue + (endValue - startValue) * eased;
    }
  }
  return frames[frames.length - 1][1];
}

function disposeScene(scene: THREE.Scene) {
  scene.traverse((object) => {
    if (
      object instanceof THREE.Line ||
      object instanceof THREE.Points ||
      object instanceof THREE.Mesh
    ) {
      object.geometry.dispose();
      const materials = Array.isArray(object.material) ? object.material : [object.material];
      materials.forEach((material) => material.dispose());
    }
  });
}

export default function DigitalSculpture() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const mobile = window.matchMedia('(max-width: 767px)').matches;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x080808, 0.042);

    const camera = new THREE.PerspectiveCamera(
      46,
      window.innerWidth / window.innerHeight,
      0.1,
      120,
    );
    camera.position.set(0, 0, 15);

    if (reduced) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, mobile ? 1.5 : 1.8));
    renderer.setClearColor(0x080808, 1);
    container.appendChild(renderer.domElement);

    const sculpture = new THREE.Group();
    scene.add(sculpture);

    const core = new THREE.Mesh(
      new THREE.TorusKnotGeometry(1.74, 0.105, mobile ? 192 : 320, 16, 2, 3),
      new THREE.MeshPhysicalMaterial({
        color: 0xaeb7c4,
        metalness: 0.48,
        roughness: 0.24,
        clearcoat: 0.65,
        clearcoatRoughness: 0.2,
      }),
    );
    sculpture.add(core);

    const keyLight = new THREE.DirectionalLight(0xf2f6ff, 2.6);
    keyLight.position.set(-4, 5, 7);
    const rimLight = new THREE.DirectionalLight(0xb0c5e7, 2.1);
    rimLight.position.set(5, -2, -4);
    scene.add(keyLight, rimLight, new THREE.HemisphereLight(0xd0def4, 0x252830, 0.65));

    /* ── Orbital rings ──────────────────────────────────── */
    const rings: Line2[] = [];
    const ringConfigs = [
      { radius: 3.9, tiltX: Math.PI / 2.7, tiltY: 0.2, tiltZ: 0.35, color: 0xe0e0e0, opacity: 0.54 },
      { radius: 4.9, tiltX: -Math.PI / 3.6, tiltY: 0.9, tiltZ: -0.2, color: 0xb8b8b8, opacity: 0.44 },
      { radius: 6.1, tiltX: Math.PI / 5, tiltY: -0.7, tiltZ: 0.9, color: 0x989898, opacity: 0.38 },
      { radius: 7.4, tiltX: -Math.PI / 8, tiltY: 0.3, tiltZ: -0.5, color: 0x909090, opacity: 0.28 },
    ];

    ringConfigs.forEach((config) => {
      const positions: number[] = [];
      for (let index = 0; index <= 180; index += 1) {
        const theta = (index / 180) * Math.PI * 2;
        positions.push(Math.cos(theta) * config.radius, Math.sin(theta) * config.radius, 0);
      }
      const geometry = new LineGeometry().setPositions(positions);
      const material = new LineMaterial({
        color: config.color,
        transparent: true,
        depthWrite: false,
      });
      const ring = new Line2(geometry, material);
      ring.rotation.set(config.tiltX, config.tiltY, config.tiltZ);
      sculpture.add(ring);
      rings.push(ring);
    });

    const axisGeometry = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(0, -8.5, 0),
      new THREE.Vector3(0, 8.5, 0),
    ]);
    const axisMaterial = new THREE.LineBasicMaterial({
      color: 0x303030,
      transparent: true,
      opacity: 0.35,
    });
    const axis = new THREE.Line(axisGeometry, axisMaterial);
    sculpture.add(axis);

    /* ── Connected constellation ────────────────────────── */
    const constellationCount = 26;
    const constellationPoints: THREE.Vector3[] = [];
    for (let index = 0; index < constellationCount; index += 1) {
      const y = 1 - (index / (constellationCount - 1)) * 2;
      const radius = Math.sqrt(1 - y * y);
      const theta = index * 2.399963229728653;
      constellationPoints.push(
        new THREE.Vector3(
          Math.cos(theta) * radius * 5.15,
          y * 4.2,
          Math.sin(theta) * radius * 5.15,
        ),
      );
    }

    const linkPositions: number[] = [];
    for (let first = 0; first < constellationPoints.length; first += 1) {
      const distances = constellationPoints
        .map((point, second) => ({
          second,
          distance: constellationPoints[first].distanceTo(point),
        }))
        .filter((item) => item.second !== first)
        .sort((a, b) => a.distance - b.distance)
        .slice(0, 2);

      distances.forEach(({ second, distance }) => {
        if (distance > 3.5) return;
        const start = constellationPoints[first];
        const end = constellationPoints[second];
        linkPositions.push(start.x, start.y, start.z, end.x, end.y, end.z);
      });
    }

    const linkGeometry = new THREE.BufferGeometry();
    linkGeometry.setAttribute(
      'position',
      new THREE.Float32BufferAttribute(linkPositions, 3),
    );
    const linkMaterial = new THREE.LineBasicMaterial({
      color: 0xd8d8d8,
      transparent: true,
      opacity: 0.19,
    });
    const links = new THREE.LineSegments(linkGeometry, linkMaterial);
    links.geometry.setDrawRange(0, 0);
    sculpture.add(links);

    const constellationGeometry = new THREE.BufferGeometry().setFromPoints(
      constellationPoints,
    );
    const constellationMaterial = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.075,
      transparent: true,
      opacity: 0.7,
    });
    const constellationNodes = new THREE.Points(
      constellationGeometry,
      constellationMaterial,
    );
    sculpture.add(constellationNodes);

    /* ── Particles ──────────────────────────────────────── */
    const particleCount = mobile ? 280 : 520;
    const particleSphere = new Float32Array(particleCount * 3);
    const particleTorus = new Float32Array(particleCount * 3);
    const particlePhase = new Float32Array(particleCount);
    const particlePositions = new Float32Array(particleCount * 3);

    for (let index = 0; index < particleCount; index += 1) {
      const distance = 6.4 + Math.random() * 10;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      particleSphere[index * 3] = distance * Math.sin(phi) * Math.cos(theta);
      particleSphere[index * 3 + 1] = distance * Math.sin(phi) * Math.sin(theta);
      particleSphere[index * 3 + 2] = distance * Math.cos(phi);

      const torusAngle = Math.random() * Math.PI * 2;
      const torusRadius = 5.2 + (Math.random() - 0.5) * 2.6;
      particleTorus[index * 3] = Math.cos(torusAngle) * torusRadius;
      particleTorus[index * 3 + 1] = (Math.random() - 0.5) * 1.1;
      particleTorus[index * 3 + 2] = Math.sin(torusAngle) * torusRadius;

      particlePhase[index] = Math.random() * Math.PI * 2;
      particlePositions[index * 3] = particleSphere[index * 3];
      particlePositions[index * 3 + 1] = particleSphere[index * 3 + 1];
      particlePositions[index * 3 + 2] = particleSphere[index * 3 + 2];
    }

    const particleGeometry = new THREE.BufferGeometry();
    const particleAttribute = new THREE.BufferAttribute(particlePositions, 3);
    particleGeometry.setAttribute('position', particleAttribute);
    const particleMaterial = new THREE.PointsMaterial({
      color: 0xa0a0a0,
      size: 0.032,
      transparent: true,
      opacity: 0.48,
      sizeAttenuation: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);

    /* ── Satellites ─────────────────────────────────────── */
    const satellites: { mesh: THREE.LineSegments; material: THREE.LineBasicMaterial; phase: number; radius: number; speed: number }[] = [];
    const satelliteConfigs = [
      { geometry: new THREE.TetrahedronGeometry(0.75, 0), position: 0.4 },
      { geometry: new THREE.OctahedronGeometry(0.55, 0), position: 2.1 },
      { geometry: new THREE.IcosahedronGeometry(0.45, 0), position: 4.2 },
    ];

    satelliteConfigs.forEach((config, index) => {
      const material = new THREE.LineBasicMaterial({
        color: index === 1 ? 0xf5f5f5 : 0x686868,
        transparent: true,
        opacity: index === 1 ? 0.4 : 0.25,
      });
      const mesh = new THREE.LineSegments(
        new THREE.WireframeGeometry(config.geometry),
        material,
      );
      config.geometry.dispose();
      sculpture.add(mesh);
      satellites.push({
        mesh,
        material,
        phase: config.position,
        radius: 6.4 + index * 1.5,
        speed: 0.035 + index * 0.008,
      });
    });

    /* ── Grid ───────────────────────────────────────────── */
    const grid = new THREE.GridHelper(46, 46, 0x303030, 0x141414);
    grid.position.y = -7.2;
    const gridMaterial = grid.material as THREE.LineBasicMaterial;
    gridMaterial.transparent = true;
    gridMaterial.opacity = 0.3;
    scene.add(grid);

    /* ── Mouse parallax ─────────────────────────────────── */
    const pointer = { x: 0, y: 0 };
    const smoothPointer = { x: 0, y: 0 };
    const intent = { ring: 0, camera: 0 };
    const contactIntent = { camera: 0 };

    const onPointerMove = (event: PointerEvent) => {
      pointer.x = (event.clientX / window.innerWidth - 0.5) * 2;
      pointer.y = -(event.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const onSculptureIntent = (event: Event) => {
      const detail = (event as CustomEvent<{ kind?: string }>).detail;
      if (detail?.kind !== 'project') return;

      gsap.killTweensOf(intent);
      gsap.fromTo(
        intent,
        { ring: 0, camera: 0 },
        {
          ring: 1,
          camera: 0.5,
          duration: 0.52,
          yoyo: true,
          repeat: 1,
          ease: 'power2.out',
        },
      );
    };

    const scrollState = { progress: 0 };

    const updateScene = (progress: number, time: number) => {
      const p = progress;

      sculpture.position.x = track(p, [
        [0, 3.2],
        [0.2, 2.4],
        [0.36, -3.5],
        [0.54, 3.4],
        [0.7, -3.2],
        [0.86, 0.2],
        [1, 0],
      ]);
      sculpture.position.y = track(p, [
        [0, 0.05],
        [0.3, -0.3],
        [0.55, 0.25],
        [0.78, -0.15],
        [1, 0.6],
      ]);
      sculpture.position.z = track(p, [
        [0, 0],
        [0.38, -1.2],
        [0.72, 0.6],
        [1, -3.4],
      ]);

      sculpture.rotation.y = p * Math.PI * 2.1 + time * 0.018;
      sculpture.rotation.x = track(p, [
        [0, 0.04],
        [0.4, -0.16],
        [0.7, 0.22],
        [1, -0.05],
      ]);
      sculpture.rotation.z = track(p, [
        [0, 0],
        [0.5, 0.08],
        [1, -0.04],
      ]);

      const coreScale = track(p, [
        [0, 1],
        [0.3, 1.16],
        [0.52, 0.9],
        [0.72, 1.24],
        [0.9, 0.86],
        [1, 0.36],
      ]);
      core.scale.setScalar(coreScale);
      core.rotation.set(0.35 + p * 1.1, time * 0.06, -0.28 + p * 0.8);
      keyLight.intensity = track(p, [[0, 2.6], [0.32, 3.4], [0.62, 2.5], [0.82, 3.5], [1, 1.5]]);

      const strokeWidth = track(p, [[0, 1.3], [0.3, 1.7], [0.6, 1.35], [0.82, 1.85], [1, 1]]);
      axisMaterial.opacity = track(p, [
        [0, 0.35],
        [0.7, 0.22],
        [1, 0.04],
      ]);

      rings.forEach((ring, index) => {
        const config = ringConfigs[index];
        ring.rotation.set(
          config.tiltX +
            p * (1.2 + index * 0.5) +
            time * 0.006 * (index + 1) +
            intent.ring * (0.45 + index * 0.1),
          config.tiltY + p * (0.8 - index * 0.2) + intent.ring * (index % 2 ? -0.28 : 0.28),
          config.tiltZ + p * (index % 2 === 0 ? 1.1 : -0.9),
        );
        const scale = track(p, [
          [0, 1],
          [0.35, 1.14],
          [0.6, 0.96],
          [0.78, 1.28],
          [1, 1.62],
        ]);
        ring.scale.setScalar(scale);
        ring.material.linewidth = strokeWidth * (0.9 - index * 0.12);
        ring.material.opacity =
          config.opacity *
          track(p, [
            [0, 1],
            [0.35, 1.16],
            [0.65, 0.9],
            [0.82, 1.2],
            [1, 0.38],
          ]);
      });

      const assemble = track(p, [
        [0, 0.06],
        [0.16, 0.4],
        [0.34, 0.95],
        [0.55, 1],
        [0.72, 0.7],
        [0.84, 1],
        [0.96, 0.55],
        [1, 0.1],
      ]);
      const linkVertices = Math.floor((linkPositions.length / 3) * assemble);
      linkGeometry.setDrawRange(0, linkVertices);
      linkMaterial.opacity = track(p, [
        [0, 0.12],
        [0.35, 0.26],
        [0.7, 0.22],
        [1, 0.04],
      ]);
      constellationMaterial.opacity = track(p, [
        [0, 0.6],
        [0.4, 0.8],
        [0.75, 0.55],
        [1, 0.08],
      ]);

      const morph = track(p, [
        [0, 0],
        [0.3, 0.12],
        [0.55, 0.6],
        [0.72, 1],
        [0.88, 0.5],
        [1, 0.08],
      ]);
      const spread = track(p, [
        [0, 1],
        [0.72, 1.02],
        [0.9, 1.35],
        [1, 2.15],
      ]);

      for (let index = 0; index < particleCount; index += 1) {
        const offset = index * 3;
        const wave = Math.sin(time * 0.22 + particlePhase[index]) * 0.16;
        const sphereX = particleSphere[offset] * spread;
        const sphereY = particleSphere[offset + 1] * spread;
        const sphereZ = particleSphere[offset + 2] * spread;
        particlePositions[offset] =
          sphereX + (particleTorus[offset] - sphereX) * morph + wave;
        particlePositions[offset + 1] =
          sphereY + (particleTorus[offset + 1] - sphereY) * morph +
          Math.cos(time * 0.18 + particlePhase[index]) * 0.12;
        particlePositions[offset + 2] =
          sphereZ + (particleTorus[offset + 2] - sphereZ) * morph;
      }
      particleAttribute.needsUpdate = true;

      particles.rotation.y = time * 0.016 + p * 0.9;
      particles.rotation.x = p * 0.24;
      particleMaterial.opacity = track(p, [
        [0, 0.48],
        [0.7, 0.38],
        [0.9, 0.22],
        [1, 0.04],
      ]);

      satellites.forEach((satellite, index) => {
        const angle = time * satellite.speed + satellite.phase + p * (1.6 + index * 0.6);
        const radius = satellite.radius * track(p, [
          [0, 1],
          [0.5, 1.16],
          [0.8, 0.9],
          [1, 1.5],
        ]);
        satellite.mesh.position.set(
          Math.cos(angle) * radius,
          Math.sin(angle * 0.8) * 2.4 + p * 0.8,
          Math.sin(angle) * radius * 0.65,
        );
        satellite.mesh.rotation.set(time * 0.1 + angle, angle * 0.7, p * 1.3);
        satellite.material.opacity = track(p, [
          [0, index === 1 ? 0.4 : 0.25],
          [0.55, 0.32],
          [0.85, 0.18],
          [1, 0.02],
        ]);
      });

      const cameraZ = track(p, [
        [0, 15],
        [0.18, 12.6],
        [0.4, 11.2],
        [0.6, 12.8],
        [0.78, 10.2],
        [0.92, 13.4],
        [1, 18.5],
      ]);
      camera.position.set(
        track(p, [
          [0, 0],
          [0.3, 0.5],
          [0.62, -0.7],
          [0.85, 0.4],
          [1, 0],
        ]),
        track(p, [
          [0, 0],
          [0.34, 1.1],
          [0.62, -0.7],
          [0.86, 0.5],
          [1, 0],
        ]),
        cameraZ,
      );
      camera.position.z -= intent.camera * 1.15 + contactIntent.camera * 1.4;
      camera.lookAt(0, 0, 0);

      grid.position.y = track(p, [
        [0, -7.2],
        [0.5, -6.4],
        [0.8, -7.6],
        [1, -9.5],
      ]);
      gridMaterial.opacity = track(p, [
        [0, 0.3],
        [0.5, 0.2],
        [0.8, 0.26],
        [1, 0.04],
      ]);
    };

    let animationFrame = 0;
    let smoothProgress = 0;
    const startTime = performance.now();
    let previousTime = startTime;

    const animate = () => {
      animationFrame = window.requestAnimationFrame(animate);
      if (document.hidden) return;

      const now = performance.now();
      const elapsed = (now - startTime) / 1000;
      const delta = (now - previousTime) / 1000;
      previousTime = now;
      smoothProgress = THREE.MathUtils.damp(smoothProgress, scrollState.progress, 3.4, delta);

      smoothPointer.x += (pointer.x - smoothPointer.x) * 0.045;
      smoothPointer.y += (pointer.y - smoothPointer.y) * 0.045;

      updateScene(smoothProgress, elapsed);
      camera.position.x += smoothPointer.x * 0.38;
      camera.position.y += smoothPointer.y * 0.24;

      renderer.render(scene, camera);
    };

    const scrollTrigger = ScrollTrigger.create({
      trigger: document.body,
      start: 'top top',
      end: 'bottom bottom',
      onRefresh: (self) => {
        scrollState.progress = self.progress;
      },
      onUpdate: (self) => {
        scrollState.progress = self.progress;
      },
    });
    smoothProgress = scrollState.progress;

    const contactTrigger = ScrollTrigger.create({
      trigger: '#contact',
      start: 'top 85%',
      end: 'bottom bottom',
      onEnter: () => {
        gsap.to(contactIntent, { camera: 1, duration: 1.1, ease: 'power2.out' });
      },
      onLeaveBack: () => {
        gsap.to(contactIntent, { camera: 0, duration: 0.9, ease: 'power2.out' });
      },
    });

    window.addEventListener('sculpture:intent', onSculptureIntent);

    const intro = gsap.from(sculpture.scale, {
      x: 0.82,
      y: 0.82,
      z: 0.82,
      duration: 1.9,
      ease: 'expo.out',
      delay: 0.15,
    });

    animate();

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, mobile ? 1.5 : 1.8));
      ScrollTrigger.refresh();
    };
    window.addEventListener('resize', onResize);

    return () => {
      window.cancelAnimationFrame(animationFrame);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('sculpture:intent', onSculptureIntent);
      gsap.killTweensOf(intent);
      gsap.killTweensOf(contactIntent);
      intro.kill();
      scrollTrigger.kill();
      contactTrigger.kill();
      disposeScene(scene);
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={containerRef} className="scene" aria-hidden="true" />;
}
