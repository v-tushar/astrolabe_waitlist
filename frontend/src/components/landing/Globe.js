import { useEffect, useRef, useCallback } from 'react';
import * as THREE from 'three';
import { CSS2DRenderer, CSS2DObject } from 'three/examples/jsm/renderers/CSS2DRenderer.js';

// --- City Data ---
const CITIES = [
  { name: 'New York', lat: 40.7, lng: -74.0 },
  { name: 'London', lat: 51.5, lng: -0.1 },
  { name: 'Dubai', lat: 25.2, lng: 55.3 },
  { name: 'Singapore', lat: 1.3, lng: 103.8 },
  { name: 'Tokyo', lat: 35.7, lng: 139.7 },
  { name: 'Sydney', lat: -33.9, lng: 151.2 },
  { name: 'São Paulo', lat: -23.5, lng: -46.6 },
  { name: 'Johannesburg', lat: -26.2, lng: 28.0 },
  { name: 'Mumbai', lat: 19.1, lng: 72.9 },
];

const ROUTES = [
  { from: 'New York', to: 'London' },
  { from: 'London', to: 'Dubai' },
  { from: 'Dubai', to: 'Singapore' },
  { from: 'Singapore', to: 'Tokyo' },
  { from: 'Tokyo', to: 'Sydney' },
  { from: 'New York', to: 'São Paulo' },
  { from: 'London', to: 'Johannesburg' },
  { from: 'Dubai', to: 'Mumbai' },
];

const GLOBE_RADIUS = 280;

// --- Helpers ---
function latLngToVector3(lat, lng, radius) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -(radius * Math.sin(phi) * Math.cos(theta)),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}

function getCityByName(name) {
  return CITIES.find((c) => c.name === name);
}

export const Globe = () => {
  const containerRef = useRef(null);
  const sceneRef = useRef(null);
  const rendererRef = useRef(null);
  const labelRendererRef = useRef(null);
  const cameraRef = useRef(null);
  const globeGroupRef = useRef(null);
  const frameIdRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const targetRotRef = useRef({ x: 0, y: 0 });
  const arcDotsRef = useRef([]);
  const pulseRingsRef = useRef([]);
  const disposablesRef = useRef([]);
  const reducedMotionRef = useRef(false);

  const cleanup = useCallback(() => {
    if (frameIdRef.current) {
      cancelAnimationFrame(frameIdRef.current);
      frameIdRef.current = null;
    }
    disposablesRef.current.forEach((d) => {
      if (d.dispose) d.dispose();
    });
    disposablesRef.current = [];
    if (rendererRef.current) {
      rendererRef.current.dispose();
      if (rendererRef.current.domElement && rendererRef.current.domElement.parentNode) {
        rendererRef.current.domElement.parentNode.removeChild(rendererRef.current.domElement);
      }
    }
    if (labelRendererRef.current) {
      if (labelRendererRef.current.domElement && labelRendererRef.current.domElement.parentNode) {
        labelRendererRef.current.domElement.parentNode.removeChild(labelRendererRef.current.domElement);
      }
    }
  }, []);

  useEffect(() => {
    if (!containerRef.current) return;

    reducedMotionRef.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const container = containerRef.current;
    const width = container.clientWidth;
    const height = container.clientHeight;

    // --- Scene ---
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    // --- Camera ---
    const camera = new THREE.PerspectiveCamera(45, width / height, 1, 2000);
    camera.position.set(0, 0, 750);
    cameraRef.current = camera;

    // --- WebGL Renderer ---
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // --- CSS2D Label Renderer ---
    const labelRenderer = new CSS2DRenderer();
    labelRenderer.setSize(width, height);
    labelRenderer.domElement.style.position = 'absolute';
    labelRenderer.domElement.style.top = '0';
    labelRenderer.domElement.style.left = '0';
    labelRenderer.domElement.style.pointerEvents = 'none';
    container.appendChild(labelRenderer.domElement);
    labelRendererRef.current = labelRenderer;

    // --- Globe Group ---
    const globeGroup = new THREE.Group();
    globeGroupRef.current = globeGroup;
    scene.add(globeGroup);

    // --- Lighting ---
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.15);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0x4488ff, 0.8);
    dirLight.position.set(5, 3, 5);
    scene.add(dirLight);

    const pointLight = new THREE.PointLight(0x0044ff, 0.3);
    pointLight.position.set(-5, -3, -5);
    scene.add(pointLight);

    // --- Earth Sphere ---
    const earthGeo = new THREE.SphereGeometry(GLOBE_RADIUS, 64, 64);
    const earthMat = new THREE.MeshPhongMaterial({
      color: 0x0a0f1f,
      emissive: 0x0a0f1f,
      specular: 0x1a2040,
      shininess: 15,
      wireframe: false,
    });
    const earthMesh = new THREE.Mesh(earthGeo, earthMat);
    globeGroup.add(earthMesh);
    disposablesRef.current.push(earthGeo, earthMat);

    // --- Wireframe Grid ---
    const gridGeo = new THREE.SphereGeometry(281, 36, 18);
    const gridMat = new THREE.MeshPhongMaterial({
      color: 0x1e3a5f,
      wireframe: true,
      transparent: true,
      opacity: 0.15,
    });
    const gridMesh = new THREE.Mesh(gridGeo, gridMat);
    globeGroup.add(gridMesh);
    disposablesRef.current.push(gridGeo, gridMat);

    // --- Atmosphere ---
    const atmoGeo = new THREE.SphereGeometry(295, 64, 64);
    const atmoMat = new THREE.MeshPhongMaterial({
      color: 0x0066ff,
      transparent: true,
      opacity: 0.04,
      side: THREE.BackSide,
    });
    const atmoMesh = new THREE.Mesh(atmoGeo, atmoMat);
    globeGroup.add(atmoMesh);
    disposablesRef.current.push(atmoGeo, atmoMat);

    // --- City Markers ---
    const cityVectors = {};
    CITIES.forEach((city) => {
      const pos = latLngToVector3(city.lat, city.lng, GLOBE_RADIUS);
      cityVectors[city.name] = pos;

      // Marker dot
      const dotGeo = new THREE.SphereGeometry(3, 16, 16);
      const dotMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.9 });
      const dot = new THREE.Mesh(dotGeo, dotMat);
      dot.position.copy(pos);
      globeGroup.add(dot);
      disposablesRef.current.push(dotGeo, dotMat);

      // Pulse ring
      const ringGeo = new THREE.TorusGeometry(5, 0.5, 8, 32);
      const ringMat = new THREE.MeshBasicMaterial({ color: 0x4488ff, transparent: true, opacity: 1.0 });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.position.copy(pos);
      ring.lookAt(new THREE.Vector3(0, 0, 0));
      globeGroup.add(ring);
      disposablesRef.current.push(ringGeo, ringMat);
      pulseRingsRef.current.push({ mesh: ring, material: ringMat, startTime: Math.random() * 2000 });

      // CSS2D Label
      const labelDiv = document.createElement('div');
      labelDiv.textContent = city.name;
      labelDiv.style.fontFamily = '"DM Sans", sans-serif';
      labelDiv.style.fontSize = '10px';
      labelDiv.style.color = 'white';
      labelDiv.style.opacity = '0.7';
      labelDiv.style.pointerEvents = 'none';
      labelDiv.style.whiteSpace = 'nowrap';
      labelDiv.style.textShadow = '0 1px 3px rgba(0,0,0,0.8)';
      const label = new CSS2DObject(labelDiv);
      const labelOffset = pos.clone().normalize().multiplyScalar(GLOBE_RADIUS + 14);
      label.position.copy(labelOffset);
      globeGroup.add(label);
    });

    // --- Route Arcs ---
    const arcDots = [];
    ROUTES.forEach((route, index) => {
      const fromCity = getCityByName(route.from);
      const toCity = getCityByName(route.to);
      if (!fromCity || !toCity) return;

      const start = latLngToVector3(fromCity.lat, fromCity.lng, GLOBE_RADIUS);
      const end = latLngToVector3(toCity.lat, toCity.lng, GLOBE_RADIUS);

      // Midpoint + lift for arc
      const mid = new THREE.Vector3().addVectors(start, end).multiplyScalar(0.5);
      const dist = start.distanceTo(end);
      const liftHeight = Math.max(40, Math.min(60, dist * 0.15));
      const midLifted = mid.clone().normalize().multiplyScalar(GLOBE_RADIUS + liftHeight);

      const curve = new THREE.QuadraticBezierCurve3(start, midLifted, end);
      const points = curve.getPoints(64);

      const lineGeo = new THREE.BufferGeometry().setFromPoints(points);
      const lineMat = new THREE.LineBasicMaterial({
        color: 0x4488ff,
        transparent: true,
        opacity: 0.4,
      });
      const line = new THREE.Line(lineGeo, lineMat);
      globeGroup.add(line);
      disposablesRef.current.push(lineGeo, lineMat);

      // Traveling dot
      const dotGeo = new THREE.SphereGeometry(2, 12, 12);
      const dotMat = new THREE.MeshBasicMaterial({ color: 0x88bbff });
      const arcDot = new THREE.Mesh(dotGeo, dotMat);
      arcDot.visible = false;
      globeGroup.add(arcDot);
      disposablesRef.current.push(dotGeo, dotMat);

      arcDots.push({
        curve,
        dot: arcDot,
        delayMs: index * 1500,
        t: 0,
        active: false,
      });
    });
    arcDotsRef.current = arcDots;

    // --- Mouse interaction ---
    const handleMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      mouseRef.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouseRef.current.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    };
    container.addEventListener('mousemove', handleMouseMove);

    // --- Resize ---
    const handleResize = () => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      labelRenderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // --- Animation Loop ---
    let lastTime = performance.now();
    const startTime = performance.now();

    const animate = (now) => {
      frameIdRef.current = requestAnimationFrame(animate);

      const delta = now - lastTime;
      lastTime = now;
      // Skip if tab hidden (delta > 1s)
      if (delta > 1000) return;

      const elapsed = now - startTime;

      if (!reducedMotionRef.current) {
        // Auto-rotate
        globeGroup.rotation.y += 0.0008;

        // Mouse tilt with lerp
        const targetX = mouseRef.current.y * 0.3;
        const targetY = mouseRef.current.x * 0.3;
        targetRotRef.current.x += (targetX - targetRotRef.current.x) * 0.05;
        targetRotRef.current.y += (targetY - targetRotRef.current.y) * 0.05;
        globeGroup.rotation.x = targetRotRef.current.x;

        // Animate arc dots
        arcDotsRef.current.forEach((arc) => {
          if (elapsed < arc.delayMs) {
            arc.dot.visible = false;
            return;
          }
          arc.dot.visible = true;
          arc.t += 0.004;
          if (arc.t > 1) arc.t = 0;
          const point = arc.curve.getPoint(arc.t);
          arc.dot.position.copy(point);
        });

        // Pulse rings
        pulseRingsRef.current.forEach((ring) => {
          const t = ((elapsed + ring.startTime) % 2000) / 2000;
          const scale = 1.0 + t * 0.8;
          ring.mesh.scale.set(scale, scale, scale);
          ring.material.opacity = 1.0 - t;
        });
      }

      renderer.render(scene, camera);
      labelRenderer.render(scene, camera);
    };

    frameIdRef.current = requestAnimationFrame(animate);

    // --- Cleanup ---
    return () => {
      container.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      cleanup();
    };
  }, [cleanup]);

  return (
    <div
      ref={containerRef}
      data-testid="three-globe"
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        overflow: 'hidden',
      }}
    />
  );
};
