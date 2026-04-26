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

// --- Land Mass Regions (simplified bounding boxes for continents) ---
// Each region: { latMin, latMax, lngMin, lngMax, density }
const LAND_REGIONS = [
  // North America
  { latMin: 25, latMax: 72, lngMin: -170, lngMax: -50, density: 1.0 },
  { latMin: 15, latMax: 32, lngMin: -120, lngMax: -80, density: 0.7 },
  // Central America
  { latMin: 7, latMax: 20, lngMin: -95, lngMax: -77, density: 0.5 },
  // South America
  { latMin: -56, latMax: 12, lngMin: -82, lngMax: -35, density: 1.0 },
  // Europe
  { latMin: 36, latMax: 71, lngMin: -10, lngMax: 40, density: 1.1 },
  { latMin: 55, latMax: 71, lngMin: 40, lngMax: 60, density: 0.7 },
  // Scandinavia
  { latMin: 55, latMax: 71, lngMin: 5, lngMax: 32, density: 0.8 },
  // UK & Ireland
  { latMin: 50, latMax: 60, lngMin: -11, lngMax: 2, density: 0.9 },
  // Africa
  { latMin: -35, latMax: 37, lngMin: -18, lngMax: 52, density: 0.9 },
  // Middle East
  { latMin: 12, latMax: 42, lngMin: 25, lngMax: 63, density: 0.6 },
  // Russia / Northern Asia
  { latMin: 50, latMax: 75, lngMin: 40, lngMax: 180, density: 0.5 },
  { latMin: 42, latMax: 55, lngMin: 40, lngMax: 135, density: 0.6 },
  // South / SE Asia
  { latMin: 8, latMax: 42, lngMin: 68, lngMax: 140, density: 0.9 },
  // India subcontinent
  { latMin: 8, latMax: 35, lngMin: 68, lngMax: 92, density: 1.0 },
  // China / Japan / Korea
  { latMin: 20, latMax: 50, lngMin: 100, lngMax: 145, density: 1.0 },
  // Southeast Asia islands
  { latMin: -10, latMax: 8, lngMin: 95, lngMax: 141, density: 0.5 },
  // Australia
  { latMin: -44, latMax: -10, lngMin: 112, lngMax: 155, density: 0.8 },
  // New Zealand
  { latMin: -47, latMax: -34, lngMin: 166, lngMax: 179, density: 0.6 },
  // Greenland
  { latMin: 60, latMax: 84, lngMin: -73, lngMax: -12, density: 0.4 },
  // Alaska
  { latMin: 55, latMax: 71, lngMin: -170, lngMax: -130, density: 0.5 },
];

// --- Seeded random for reproducible land dots ---
function seededRandom(seed) {
  let s = seed;
  return function () {
    s = (s * 16807 + 0) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function generateLandDots(count) {
  const rng = seededRandom(42);
  const dots = [];
  const totalDensity = LAND_REGIONS.reduce((sum, r) => {
    const area = (r.latMax - r.latMin) * (r.lngMax - r.lngMin);
    return sum + area * r.density;
  }, 0);

  for (const region of LAND_REGIONS) {
    const area = (region.latMax - region.latMin) * (region.lngMax - region.lngMin);
    const regionDots = Math.round((count * area * region.density) / totalDensity);
    for (let i = 0; i < regionDots; i++) {
      const lat = region.latMin + rng() * (region.latMax - region.latMin);
      const lng = region.lngMin + rng() * (region.lngMax - region.lngMin);
      // Add some coastal noise to make shapes less boxy
      const noiseLat = (rng() - 0.5) * 3;
      const noiseLng = (rng() - 0.5) * 3;
      dots.push({ lat: lat + noiseLat, lng: lng + noiseLng });
    }
  }
  return dots;
}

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

// --- Custom Atmosphere Shader ---
const atmosphereVertexShader = `
  varying vec3 vNormal;
  varying vec3 vPosition;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    vPosition = (modelViewMatrix * vec4(position, 1.0)).xyz;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const atmosphereFragmentShader = `
  varying vec3 vNormal;
  varying vec3 vPosition;
  void main() {
    vec3 viewDir = normalize(-vPosition);
    float fresnel = 1.0 - dot(viewDir, vNormal);
    fresnel = pow(fresnel, 3.0);
    vec3 color = mix(vec3(0.1, 0.4, 1.0), vec3(0.2, 0.6, 1.0), fresnel);
    gl_FragColor = vec4(color, fresnel * 0.55);
  }
`;

// Outer halo shader (visible from outside)
const haloVertexShader = `
  varying vec3 vNormal;
  varying vec3 vPosition;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    vPosition = (modelViewMatrix * vec4(position, 1.0)).xyz;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const haloFragmentShader = `
  varying vec3 vNormal;
  varying vec3 vPosition;
  void main() {
    vec3 viewDir = normalize(-vPosition);
    float fresnel = dot(viewDir, vNormal);
    fresnel = pow(fresnel, 2.0);
    vec3 color = vec3(0.15, 0.45, 1.0);
    gl_FragColor = vec4(color, (1.0 - fresnel) * 0.18);
  }
`;

export const Globe = () => {
  const containerRef = useRef(null);
  const frameIdRef = useRef(null);
  const disposablesRef = useRef([]);
  const reducedMotionRef = useRef(false);
  const mouseRef = useRef({ x: 0, y: 0 });
  const targetRotRef = useRef({ x: 0, y: 0 });
  const arcDataRef = useRef([]);
  const pulseRingsRef = useRef([]);

  const cleanup = useCallback(() => {
    if (frameIdRef.current) {
      cancelAnimationFrame(frameIdRef.current);
      frameIdRef.current = null;
    }
    disposablesRef.current.forEach((d) => {
      if (d && d.dispose) d.dispose();
    });
    disposablesRef.current = [];
  }, []);

  useEffect(() => {
    if (!containerRef.current) return;
    reducedMotionRef.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const container = containerRef.current;
    const width = container.clientWidth;
    const height = container.clientHeight;

    // --- Scene ---
    const scene = new THREE.Scene();

    // --- Camera ---
    const camera = new THREE.PerspectiveCamera(45, width / height, 1, 3000);
    camera.position.set(0, 30, 750);

    // --- WebGL Renderer ---
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);
    disposablesRef.current.push(renderer);

    // --- CSS2D Label Renderer ---
    const labelRenderer = new CSS2DRenderer();
    labelRenderer.setSize(width, height);
    labelRenderer.domElement.style.position = 'absolute';
    labelRenderer.domElement.style.top = '0';
    labelRenderer.domElement.style.left = '0';
    labelRenderer.domElement.style.pointerEvents = 'none';
    container.appendChild(labelRenderer.domElement);

    // --- Globe Group ---
    const globeGroup = new THREE.Group();
    scene.add(globeGroup);

    // --- Background Stars ---
    const starCount = 500;
    const starPositions = new Float32Array(starCount * 3);
    const starSizes = new Float32Array(starCount);
    for (let i = 0; i < starCount; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 800 + Math.random() * 600;
      starPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      starPositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      starPositions[i * 3 + 2] = r * Math.cos(phi);
      starSizes[i] = 0.5 + Math.random() * 1.5;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    starGeo.setAttribute('size', new THREE.BufferAttribute(starSizes, 1));
    const starMat = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 1.2,
      transparent: true,
      opacity: 0.4,
      sizeAttenuation: true,
    });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);
    disposablesRef.current.push(starGeo, starMat);

    // --- Lighting ---
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.2);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0x4488ff, 0.9);
    dirLight.position.set(5, 3, 5);
    scene.add(dirLight);

    const dirLight2 = new THREE.DirectionalLight(0x2244aa, 0.3);
    dirLight2.position.set(-4, -2, -3);
    scene.add(dirLight2);

    const pointLight = new THREE.PointLight(0x0066ff, 0.5, 1200);
    pointLight.position.set(200, 300, 400);
    scene.add(pointLight);

    // --- Earth Sphere (dark base) ---
    const earthGeo = new THREE.SphereGeometry(GLOBE_RADIUS, 64, 64);
    const earthMat = new THREE.MeshPhongMaterial({
      color: 0x050a18,
      emissive: 0x030810,
      specular: 0x111830,
      shininess: 20,
      wireframe: false,
    });
    const earthMesh = new THREE.Mesh(earthGeo, earthMat);
    globeGroup.add(earthMesh);
    disposablesRef.current.push(earthGeo, earthMat);

    // --- Wireframe Grid (subtle lat/lng lines) ---
    const gridGeo = new THREE.SphereGeometry(GLOBE_RADIUS + 0.8, 48, 24);
    const gridMat = new THREE.MeshBasicMaterial({
      color: 0x1a2a50,
      wireframe: true,
      transparent: true,
      opacity: 0.07,
    });
    const gridMesh = new THREE.Mesh(gridGeo, gridMat);
    globeGroup.add(gridMesh);
    disposablesRef.current.push(gridGeo, gridMat);

    // --- Atmosphere Glow (inner fresnel on globe surface) ---
    const atmoGeo = new THREE.SphereGeometry(GLOBE_RADIUS + 1, 64, 64);
    const atmoMat = new THREE.ShaderMaterial({
      vertexShader: atmosphereVertexShader,
      fragmentShader: atmosphereFragmentShader,
      transparent: true,
      blending: THREE.AdditiveBlending,
      side: THREE.FrontSide,
      depthWrite: false,
    });
    const atmoMesh = new THREE.Mesh(atmoGeo, atmoMat);
    globeGroup.add(atmoMesh);
    disposablesRef.current.push(atmoGeo, atmoMat);

    // --- Outer Halo Glow ---
    const haloGeo = new THREE.SphereGeometry(GLOBE_RADIUS + 30, 64, 64);
    const haloMat = new THREE.ShaderMaterial({
      vertexShader: haloVertexShader,
      fragmentShader: haloFragmentShader,
      transparent: true,
      blending: THREE.AdditiveBlending,
      side: THREE.BackSide,
      depthWrite: false,
    });
    const haloMesh = new THREE.Mesh(haloGeo, haloMat);
    globeGroup.add(haloMesh);
    disposablesRef.current.push(haloGeo, haloMat);

    // --- Land Mass Dots ---
    const landDots = generateLandDots(1800);
    const landPositions = new Float32Array(landDots.length * 3);
    const landColors = new Float32Array(landDots.length * 3);
    landDots.forEach((dot, i) => {
      const pos = latLngToVector3(dot.lat, dot.lng, GLOBE_RADIUS + 1.5);
      landPositions[i * 3] = pos.x;
      landPositions[i * 3 + 1] = pos.y;
      landPositions[i * 3 + 2] = pos.z;
      // Vary color slightly between light blue and white
      const t = Math.random();
      landColors[i * 3] = 0.3 + t * 0.35;      // R
      landColors[i * 3 + 1] = 0.5 + t * 0.3;   // G
      landColors[i * 3 + 2] = 0.8 + t * 0.2;    // B
    });
    const landGeo = new THREE.BufferGeometry();
    landGeo.setAttribute('position', new THREE.BufferAttribute(landPositions, 3));
    landGeo.setAttribute('color', new THREE.BufferAttribute(landColors, 3));
    const landMat = new THREE.PointsMaterial({
      size: 2.5,
      vertexColors: true,
      transparent: true,
      opacity: 0.6,
      sizeAttenuation: true,
      depthWrite: false,
    });
    const landPoints = new THREE.Points(landGeo, landMat);
    globeGroup.add(landPoints);
    disposablesRef.current.push(landGeo, landMat);

    // --- City Markers ---
    CITIES.forEach((city) => {
      const pos = latLngToVector3(city.lat, city.lng, GLOBE_RADIUS + 2);

      // Inner bright dot
      const dotGeo = new THREE.SphereGeometry(3.5, 16, 16);
      const dotMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.95 });
      const dot = new THREE.Mesh(dotGeo, dotMat);
      dot.position.copy(pos);
      globeGroup.add(dot);
      disposablesRef.current.push(dotGeo, dotMat);

      // Outer glow
      const glowGeo = new THREE.SphereGeometry(7, 16, 16);
      const glowMat = new THREE.MeshBasicMaterial({
        color: 0x4488ff,
        transparent: true,
        opacity: 0.25,
        depthWrite: false,
      });
      const glow = new THREE.Mesh(glowGeo, glowMat);
      glow.position.copy(pos);
      globeGroup.add(glow);
      disposablesRef.current.push(glowGeo, glowMat);

      // Pulse ring
      const ringGeo = new THREE.TorusGeometry(6, 0.6, 8, 32);
      const ringMat = new THREE.MeshBasicMaterial({ color: 0x4488ff, transparent: true, opacity: 1.0, depthWrite: false });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.position.copy(pos);
      ring.lookAt(new THREE.Vector3(0, 0, 0));
      globeGroup.add(ring);
      disposablesRef.current.push(ringGeo, ringMat);
      pulseRingsRef.current.push({ mesh: ring, material: ringMat, startTime: Math.random() * 2500 });

      // CSS2D Label
      const labelDiv = document.createElement('div');
      labelDiv.textContent = city.name;
      labelDiv.style.fontFamily = '"DM Sans", sans-serif';
      labelDiv.style.fontSize = '11px';
      labelDiv.style.fontWeight = '500';
      labelDiv.style.color = 'white';
      labelDiv.style.opacity = '0.75';
      labelDiv.style.pointerEvents = 'none';
      labelDiv.style.whiteSpace = 'nowrap';
      labelDiv.style.textShadow = '0 1px 4px rgba(0,0,0,0.9), 0 0 8px rgba(68,136,255,0.3)';
      labelDiv.style.letterSpacing = '0.02em';
      const label = new CSS2DObject(labelDiv);
      const labelOffset = pos.clone().normalize().multiplyScalar(GLOBE_RADIUS + 18);
      label.position.copy(labelOffset);
      globeGroup.add(label);
    });

    // --- Route Arcs with Trail Effect ---
    const arcData = [];
    ROUTES.forEach((route, index) => {
      const fromCity = getCityByName(route.from);
      const toCity = getCityByName(route.to);
      if (!fromCity || !toCity) return;

      const start = latLngToVector3(fromCity.lat, fromCity.lng, GLOBE_RADIUS + 2);
      const end = latLngToVector3(toCity.lat, toCity.lng, GLOBE_RADIUS + 2);

      // Midpoint + lift for arc
      const mid = new THREE.Vector3().addVectors(start, end).multiplyScalar(0.5);
      const dist = start.distanceTo(end);
      const liftHeight = Math.max(45, Math.min(70, dist * 0.18));
      const midLifted = mid.clone().normalize().multiplyScalar(GLOBE_RADIUS + liftHeight);

      const curve = new THREE.QuadraticBezierCurve3(start, midLifted, end);
      const totalPoints = 80;
      const points = curve.getPoints(totalPoints);

      // Create line with dash for trail animation
      const lineGeo = new THREE.BufferGeometry().setFromPoints(points);
      const lineMat = new THREE.LineDashedMaterial({
        color: 0x4488ff,
        transparent: true,
        opacity: 0.5,
        dashSize: 0,
        gapSize: 1000,
        linewidth: 1,
      });
      lineMat.dashSize = 0;
      lineMat.gapSize = 1000;
      const line = new THREE.Line(lineGeo, lineMat);
      line.computeLineDistances();
      globeGroup.add(line);
      disposablesRef.current.push(lineGeo, lineMat);

      // Faint static guide line
      const guideGeo = new THREE.BufferGeometry().setFromPoints(points);
      const guideMat = new THREE.LineBasicMaterial({
        color: 0x4488ff,
        transparent: true,
        opacity: 0.08,
      });
      const guideLine = new THREE.Line(guideGeo, guideMat);
      globeGroup.add(guideLine);
      disposablesRef.current.push(guideGeo, guideMat);

      // Traveling glow dot
      const travelGeo = new THREE.SphereGeometry(3, 12, 12);
      const travelMat = new THREE.MeshBasicMaterial({
        color: 0x88bbff,
        transparent: true,
        opacity: 0.9,
      });
      const travelDot = new THREE.Mesh(travelGeo, travelMat);
      travelDot.visible = false;
      globeGroup.add(travelDot);
      disposablesRef.current.push(travelGeo, travelMat);

      // Glow around traveling dot
      const travelGlowGeo = new THREE.SphereGeometry(8, 12, 12);
      const travelGlowMat = new THREE.MeshBasicMaterial({
        color: 0x4488ff,
        transparent: true,
        opacity: 0.2,
        depthWrite: false,
      });
      const travelGlow = new THREE.Mesh(travelGlowGeo, travelGlowMat);
      travelGlow.visible = false;
      globeGroup.add(travelGlow);
      disposablesRef.current.push(travelGlowGeo, travelGlowMat);

      // Get total line distance for dash animation
      const lineDistances = lineGeo.attributes.lineDistance;
      const totalDistance = lineDistances ? lineDistances.array[lineDistances.count - 1] : 500;

      arcData.push({
        curve,
        line,
        lineMat,
        travelDot,
        travelGlow,
        delayMs: index * 1200,
        totalDistance,
        t: 0,
        drawProgress: 0,
      });
    });
    arcDataRef.current = arcData;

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
      if (delta > 1000) return; // skip if tab hidden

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

        // Subtle star field rotation
        stars.rotation.y += 0.00005;
        stars.rotation.x += 0.00002;

        // Animate arcs — draw-on trail + traveling dot
        arcDataRef.current.forEach((arc) => {
          if (elapsed < arc.delayMs) {
            arc.travelDot.visible = false;
            arc.travelGlow.visible = false;
            arc.lineMat.dashSize = 0;
            arc.lineMat.gapSize = arc.totalDistance + 10;
            return;
          }

          const localElapsed = elapsed - arc.delayMs;
          const cycleDuration = 4500; // ms per full cycle
          const cycleT = (localElapsed % cycleDuration) / cycleDuration;

          // Draw-on: dash grows from 0 to totalDistance
          const drawT = Math.min(cycleT * 1.6, 1.0); // draw faster than travel
          arc.lineMat.dashSize = drawT * arc.totalDistance;
          arc.lineMat.gapSize = arc.totalDistance - arc.lineMat.dashSize + 10;
          arc.lineMat.opacity = 0.3 + drawT * 0.3;

          // Traveling dot follows the draw front
          const dotT = Math.min(cycleT * 1.4, 1.0);
          arc.travelDot.visible = dotT < 0.98;
          arc.travelGlow.visible = dotT < 0.98;
          const point = arc.curve.getPoint(dotT);
          arc.travelDot.position.copy(point);
          arc.travelGlow.position.copy(point);
        });

        // Pulse rings
        pulseRingsRef.current.forEach((ring) => {
          const t = ((elapsed + ring.startTime) % 2500) / 2500;
          const scale = 1.0 + t * 1.2;
          ring.mesh.scale.set(scale, scale, scale);
          ring.material.opacity = (1.0 - t) * 0.7;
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
      if (frameIdRef.current) cancelAnimationFrame(frameIdRef.current);
      frameIdRef.current = null;

      // Remove renderer DOM elements
      if (renderer.domElement && renderer.domElement.parentNode) {
        renderer.domElement.parentNode.removeChild(renderer.domElement);
      }
      if (labelRenderer.domElement && labelRenderer.domElement.parentNode) {
        labelRenderer.domElement.parentNode.removeChild(labelRenderer.domElement);
      }
      renderer.dispose();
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
