import * as THREE from "three";
import React from "react";
import { disposeScene } from "../../lib/disposeScene.js";

// Map3D — Three.js isometric scene of Sunway University Foyer Ground Floor
// Renders a stylised 3D model with rooms, escalators, plants, study zones, people markers.

export function Map3D({ theme, layers, onZoneSelect, onUnavailable, paused = false }) {
  const mountRef = React.useRef(null);
  // The scene is built once per light/dark mode; these refs let its long-lived
  // handlers and render loop see the latest props.
  const latest = React.useRef(null);
  latest.current = { layers, onZoneSelect, onUnavailable, paused };
  const isDark = theme.dark;

  React.useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const W = mount.clientWidth;
    const H = mount.clientHeight;

    const scene = new THREE.Scene();
    scene.background = null;

    const aspect = W / H;
    const d = 18;
    const camera = new THREE.OrthographicCamera(-d * aspect, d * aspect, d, -d, 0.1, 200);
    camera.position.set(28, 32, 28);
    camera.lookAt(0, 0, 0);

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch (error) {
      console.warn("3D map unavailable, falling back to 2D", error);
      latest.current.onUnavailable?.();
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(W, H);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    mount.appendChild(renderer.domElement);

    // Lighting
    const ambient = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambient);
    const sun = new THREE.DirectionalLight(0xfff1d4, 1.1);
    sun.position.set(20, 30, 12);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    sun.shadow.camera.left = -30;
    sun.shadow.camera.right = 30;
    sun.shadow.camera.top = 30;
    sun.shadow.camera.bottom = -30;
    scene.add(sun);
    const fill = new THREE.DirectionalLight(0xc4d9ff, 0.4);
    fill.position.set(-15, 10, -10);
    scene.add(fill);

    const palette = {
      floor: isDark ? 0x2A2520 : 0xF5EFE6,
      floorAlt: isDark ? 0x342D26 : 0xEAE0CE,
      wall: isDark ? 0x3D342B : 0xE8DCC4,
      wallTop: isDark ? 0x4A4036 : 0xD8C9A8,
      glass: 0x88C8E6,
      accent: 0xF97316,
      green: 0x7FB069,
      blue: 0x60A5FA,
      red: 0xE74C3C,
      gold: 0xFBBF24,
    };

    // Ground plate
    const groundGeo = new THREE.BoxGeometry(40, 0.4, 30);
    const groundMat = new THREE.MeshStandardMaterial({ color: palette.floor, roughness: 0.9 });
    const ground = new THREE.Mesh(groundGeo, groundMat);
    ground.position.y = -0.2;
    ground.receiveShadow = true;
    scene.add(ground);

    // Floor pattern — tile grid on alt color
    const tilePattern = new THREE.Group();
    for (let x = -18; x <= 18; x += 6) {
      for (let z = -12; z <= 12; z += 6) {
        if ((Math.floor(x / 6) + Math.floor(z / 6)) % 2 === 0) {
          const tile = new THREE.Mesh(
            new THREE.BoxGeometry(5.8, 0.01, 5.8),
            new THREE.MeshStandardMaterial({ color: palette.floorAlt, roughness: 0.85 })
          );
          tile.position.set(x, 0.005, z);
          tile.receiveShadow = true;
          tilePattern.add(tile);
        }
      }
    }
    scene.add(tilePattern);

    // ROOMS / ZONES — based on Sunway University Foyer GF layout (stylised)
    const zones = [];
    function makeRoom(opts) {
      const { x, z, w, d, h, color, label, id, glassFront } = opts;
      const group = new THREE.Group();
      group.userData = { id, label };
      // Floor base of room (colored)
      const base = new THREE.Mesh(
        new THREE.BoxGeometry(w, 0.05, d),
        new THREE.MeshStandardMaterial({ color, roughness: 0.7 })
      );
      base.position.y = 0.03;
      base.receiveShadow = true;
      group.add(base);
      // Walls (4 sides)
      const wallMat = new THREE.MeshStandardMaterial({ color: palette.wall, roughness: 0.8 });
      const topMat = new THREE.MeshStandardMaterial({ color: palette.wallTop, roughness: 0.7 });
      const t = 0.2;
      const walls = [
        // back
        { x: 0, z: -d / 2, w: w, d: t, h, mat: wallMat },
        // left
        { x: -w / 2, z: 0, w: t, d: d, h, mat: wallMat },
        // right
        { x: w / 2, z: 0, w: t, d: d, h, mat: wallMat },
      ];
      if (!glassFront) {
        walls.push({ x: 0, z: d / 2, w: w, d: t, h: h * 0.5, mat: wallMat });
      } else {
        // glass front
        const glassMat = new THREE.MeshStandardMaterial({ color: palette.glass, roughness: 0.1, metalness: 0.3, transparent: true, opacity: 0.55 });
        const glass = new THREE.Mesh(new THREE.BoxGeometry(w * 0.9, h * 0.8, t), glassMat);
        glass.position.set(0, h * 0.4, d / 2);
        group.add(glass);
        // frame
        const frame = new THREE.Mesh(new THREE.BoxGeometry(w, 0.15, t), topMat);
        frame.position.set(0, h, d / 2);
        group.add(frame);
      }
      walls.forEach(wo => {
        const m = new THREE.Mesh(new THREE.BoxGeometry(wo.w, wo.h, wo.d), wo.mat);
        m.position.set(wo.x, wo.h / 2, wo.z);
        m.castShadow = true;
        m.receiveShadow = true;
        group.add(m);
      });
      // Roof cap
      const cap = new THREE.Mesh(new THREE.BoxGeometry(w + 0.2, 0.15, d + 0.2), topMat);
      cap.position.y = h;
      cap.castShadow = true;
      group.add(cap);
      group.position.set(x, 0, z);
      scene.add(group);
      zones.push({ id, group, x, z, w, d, h, label });
      return group;
    }

    // Sunway Foyer Ground Floor — stylised layout
    // Left wing: Starbucks + seating
    makeRoom({ id: "starbucks", label: "Starbucks", x: -14, z: -8, w: 7, d: 6, h: 3.2, color: 0x4D7C0F, glassFront: true });
    // Below it: Sunway Originals merch
    makeRoom({ id: "originals", label: "Sunway Originals", x: -14, z: 0, w: 7, d: 5, h: 3, color: 0xDC2626, glassFront: true });
    // Cafeteria area lower left
    makeRoom({ id: "cafeteria", label: "Cafeteria", x: -14, z: 8, w: 7, d: 7, h: 3.2, color: 0xF59E0B, glassFront: true });
    // Center: Foyer (open) - has study tables
    // Right: Library entrance + Info counter
    makeRoom({ id: "library", label: "Library Entrance", x: 14, z: -8, w: 7, d: 6, h: 3.5, color: 0x60A5FA, glassFront: true });
    makeRoom({ id: "info", label: "Info Counter", x: 14, z: 0, w: 7, d: 5, h: 3, color: 0xA78BFA, glassFront: true });
    makeRoom({ id: "fresco", label: "Fresco Cafe", x: 14, z: 8, w: 7, d: 7, h: 3.2, color: 0xEC4899, glassFront: true });

    // Central escalator (going up)
    const escGroup = new THREE.Group();
    const escMat = new THREE.MeshStandardMaterial({ color: 0x9CA3AF, roughness: 0.5, metalness: 0.4 });
    for (let i = 0; i < 8; i++) {
      const step = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.3, 0.6), escMat);
      step.position.set(0, 0.15 + i * 0.25, -1.5 + i * 0.55);
      step.castShadow = true;
      escGroup.add(step);
    }
    // Escalator rails
    const railMat = new THREE.MeshStandardMaterial({ color: 0x1F2937, roughness: 0.4 });
    for (const sx of [-1.4, 1.4]) {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.6, 5), railMat);
      rail.position.set(sx, 1.5, 1);
      rail.rotation.x = -Math.PI / 12;
      escGroup.add(rail);
    }
    escGroup.position.set(0, 0, 0);
    scene.add(escGroup);

    // Study tables in foyer center
    function makeTable(x, z, occupied) {
      const g = new THREE.Group();
      const topM = new THREE.MeshStandardMaterial({ color: 0xA8784E, roughness: 0.6 });
      const top = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.9, 0.1, 24), topM);
      top.position.y = 0.85;
      top.castShadow = true;
      top.receiveShadow = true;
      g.add(top);
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.85, 12), new THREE.MeshStandardMaterial({ color: 0x4B5563 }));
      leg.position.y = 0.4;
      g.add(leg);
      // Chairs (4)
      for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2;
        const cx = Math.cos(ang) * 1.4;
        const cz = Math.sin(ang) * 1.4;
        const chair = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.45, 0.5), new THREE.MeshStandardMaterial({ color: 0x6B7280 }));
        chair.position.set(cx, 0.225, cz);
        chair.castShadow = true;
        g.add(chair);
        // Backrest
        const back = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.5, 0.08), new THREE.MeshStandardMaterial({ color: 0x4B5563 }));
        back.position.set(cx + Math.cos(ang) * 0.2, 0.65, cz + Math.sin(ang) * 0.2);
        back.lookAt(0, 0.65, 0);
        g.add(back);
      }
      // Status indicator (ring on floor)
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(1.6, 1.85, 32),
        new THREE.MeshBasicMaterial({ color: occupied ? 0xE74C3C : 0x22C55E, side: THREE.DoubleSide, transparent: true, opacity: 0.7 })
      );
      ring.rotation.x = -Math.PI / 2;
      ring.position.y = 0.06;
      g.add(ring);
      g.position.set(x, 0, z);
      g.userData = { type: "table", occupied };
      scene.add(g);
      return g;
    }
    const tablesGroup = new THREE.Group();
    const tableData = [
      [-5, -10, false], [5, -10, true],
      [-5, 10, true], [5, 10, false],
      [-3, 5, false], [3, 5, false],
      [-3, -5, true], [3, -5, false],
    ];
    tableData.forEach(([x, z, occ]) => {
      const t = makeTable(x, z, occ);
      tablesGroup.add(t);
    });
    scene.add(tablesGroup);

    // Plants
    function makePlant(x, z) {
      const g = new THREE.Group();
      const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.3, 0.5, 12), new THREE.MeshStandardMaterial({ color: 0xA0522D }));
      pot.position.y = 0.25;
      pot.castShadow = true;
      g.add(pot);
      const leaves = new THREE.Mesh(new THREE.SphereGeometry(0.6, 12, 12), new THREE.MeshStandardMaterial({ color: 0x4ADE80, roughness: 0.8 }));
      leaves.position.y = 1.0;
      leaves.scale.set(1, 1.2, 1);
      leaves.castShadow = true;
      g.add(leaves);
      g.position.set(x, 0, z);
      scene.add(g);
    }
    makePlant(-9, -12); makePlant(9, -12); makePlant(-9, 12); makePlant(9, 12);
    makePlant(0, -13); makePlant(0, 13);

    // YOU ARE HERE pin
    const pinGroup = new THREE.Group();
    const pinPole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 2.5), new THREE.MeshStandardMaterial({ color: 0xF97316 }));
    pinPole.position.y = 1.25;
    pinGroup.add(pinPole);
    const pinHead = new THREE.Mesh(new THREE.SphereGeometry(0.5, 16, 16), new THREE.MeshStandardMaterial({ color: 0xF97316, emissive: 0xF97316, emissiveIntensity: 0.4 }));
    pinHead.position.y = 2.6;
    pinGroup.add(pinHead);
    const pinRing = new THREE.Mesh(new THREE.RingGeometry(0.9, 1.2, 24), new THREE.MeshBasicMaterial({ color: 0xF97316, transparent: true, opacity: 0.5, side: THREE.DoubleSide }));
    pinRing.rotation.x = -Math.PI / 2;
    pinRing.position.y = 0.07;
    pinGroup.add(pinRing);
    pinGroup.position.set(-7, 0, 4);
    scene.add(pinGroup);

    // People dots (friends layer)
    const peopleGroup = new THREE.Group();
    const peopleData = [
      { x: -13, z: -7, color: 0x60A5FA, name: "Wei Ling" },
      { x: 13, z: 8, color: 0xEC4899, name: "Danny" },
      { x: 4, z: -3, color: 0xA78BFA, name: "Ming En" },
    ];
    peopleData.forEach(p => {
      const g = new THREE.Group();
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.3, 12, 12), new THREE.MeshStandardMaterial({ color: 0xF4C2A1 }));
      head.position.y = 1.7;
      g.add(head);
      const body = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.35, 1.2), new THREE.MeshStandardMaterial({ color: p.color }));
      body.position.y = 0.9;
      g.add(body);
      g.position.set(p.x, 0, p.z);
      g.castShadow = true;
      g.userData = { type: "friend", name: p.name };
      peopleGroup.add(g);
    });
    scene.add(peopleGroup);

    // Route path (animated dashed line)
    const routeGroup = new THREE.Group();
    const routePts = [
      new THREE.Vector3(-7, 0.15, 4),
      new THREE.Vector3(-7, 0.15, -2),
      new THREE.Vector3(0, 0.15, -2),
      new THREE.Vector3(0, 0.15, -5),
    ];
    const routeMat = new THREE.LineDashedMaterial({ color: 0xF97316, dashSize: 0.5, gapSize: 0.3, linewidth: 3 });
    const routeGeo = new THREE.BufferGeometry().setFromPoints(routePts);
    const routeLine = new THREE.Line(routeGeo, routeMat);
    routeLine.computeLineDistances();
    routeGroup.add(routeLine);
    // Footstep markers
    for (let i = 0; i < routePts.length - 1; i++) {
      const a = routePts[i], b = routePts[i + 1];
      const steps = 5;
      for (let s = 0; s < steps; s++) {
        const t = (s + 0.5) / steps;
        const dot = new THREE.Mesh(new THREE.CircleGeometry(0.15, 12), new THREE.MeshBasicMaterial({ color: 0xF97316 }));
        dot.position.lerpVectors(a, b, t);
        dot.position.y = 0.08;
        dot.rotation.x = -Math.PI / 2;
        routeGroup.add(dot);
      }
    }
    scene.add(routeGroup);

    // Raycaster for click selection
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();
    function onClick(e) {
      const rect = renderer.domElement.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(mouse, camera);
      if (dragged) return;
      // Hits are sorted nearest first, so a room in front wins over one behind it.
      const [hit] = raycaster.intersectObjects(zones.map(z => z.group), true);
      const zone = hit && zones.find(z => z.group === hit.object.parent);
      if (zone) latest.current.onZoneSelect?.(zone.id);
    }
    renderer.domElement.addEventListener("click", onClick);

    // Pan + rotate via drag
    let isDown = false, dragged = false, lastX = 0, lastY = 0, downX = 0, downY = 0;
    let yaw = Math.PI / 4, pitch = Math.PI / 5;
    const radius = 50;
    function applyCam() {
      camera.position.x = Math.sin(yaw) * Math.cos(pitch) * radius;
      camera.position.z = Math.cos(yaw) * Math.cos(pitch) * radius;
      camera.position.y = Math.sin(pitch) * radius;
      camera.lookAt(0, 0, 0);
    }
    applyCam();
    function onDown(e) { isDown = true; dragged = false; lastX = downX = e.clientX; lastY = downY = e.clientY; }
    function onMove(e) {
      if (!isDown) return;
      if (Math.hypot(e.clientX - downX, e.clientY - downY) > 5) dragged = true;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX; lastY = e.clientY;
      yaw -= dx * 0.008;
      pitch = Math.max(0.15, Math.min(Math.PI / 2 - 0.05, pitch + dy * 0.005));
      applyCam();
    }
    function onUp() { isDown = false; }
    renderer.domElement.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);

    // Animation loop
    let raf;
    let frame = 0;
    function animate() {
      raf = requestAnimationFrame(animate);
      if (latest.current.paused) return;
      frame++;
      // Pulse the pin
      const s = 1 + Math.sin(frame * 0.06) * 0.15;
      pinRing.scale.set(s, s, s);
      pinRing.material.opacity = 0.5 - Math.sin(frame * 0.06) * 0.2;
      pinHead.position.y = 2.6 + Math.sin(frame * 0.08) * 0.1;

      // Visibility based on layers
      const L = latest.current.layers || {};
      peopleGroup.visible = !!L.friends;
      routeGroup.visible = !!L.route;
      tablesGroup.visible = !!L.seats;

      renderer.render(scene, camera);
    }
    animate();

    // Resize
    function onResize() {
      const W2 = mount.clientWidth, H2 = mount.clientHeight;
      if (!W2 || !H2) return; // hidden
      const a = W2 / H2;
      camera.left = -d * a;
      camera.right = d * a;
      camera.top = d;
      camera.bottom = -d;
      camera.updateProjectionMatrix();
      renderer.setSize(W2, H2);
    }
    const ro = new ResizeObserver(onResize);
    ro.observe(mount);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      renderer.domElement.removeEventListener("click", onClick);
      renderer.domElement.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      disposeScene(scene);
      renderer.dispose();
      renderer.forceContextLoss(); // browsers cap live WebGL contexts
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
    };
  }, [isDark]);

  return <div ref={mountRef} style={{ width: "100%", height: "100%", cursor: "grab", touchAction: "none" }} />;
}
