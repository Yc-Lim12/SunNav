import * as THREE from "three";
import React from "react";
import { Icon } from "../../components/Icon.jsx";
import { PANO_SCENES, generatePanoTexture } from "./panoScenes.js";

// === COMPONENT ===
export function StreetView360({ theme, t, location, onClose }) {
  const mountRef = React.useRef(null);
  const stateRef = React.useRef({});
  const [currentScene, setCurrentScene] = React.useState("foyer");
  const [loading, setLoading] = React.useState(true);
  const [showHelp, setShowHelp] = React.useState(true);

  // Pick initial scene from location.id if matching
  React.useEffect(() => {
    if (location && location.id && PANO_SCENES[location.id]) {
      setCurrentScene(location.id);
    } else if (location && location.name) {
      // Try to match by lowercase contains
      const slug = location.name.toLowerCase();
      const match = Object.keys(PANO_SCENES).find(k => slug.includes(k));
      if (match) setCurrentScene(match);
    }
  }, [location]);

  React.useEffect(() => {
    
    const mount = mountRef.current;
    if (!mount) return;

    const W = mount.clientWidth, H = mount.clientHeight;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, W / H, 0.1, 1100);
    camera.position.set(0, 0, 0.01);
    camera.target = new THREE.Vector3(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(W, H);
    mount.appendChild(renderer.domElement);

    // Inverted sphere — pano is mapped to inside
    const sphereGeo = new THREE.SphereGeometry(500, 60, 40);
    sphereGeo.scale(-1, 1, 1);
    const sphereMat = new THREE.MeshBasicMaterial({ map: null });
    const sphere = new THREE.Mesh(sphereGeo, sphereMat);
    scene.add(sphere);

    // Hotspot group (CSS-like billboards inside the sphere)
    const hotspotGroup = new THREE.Group();
    scene.add(hotspotGroup);

    // Camera state
    let lon = 0, lat = 0;
    let onMouseDownLon = 0, onMouseDownLat = 0;
    let onPointerDownMouseX = 0, onPointerDownMouseY = 0;
    let isDown = false;
    let fov = 75;

    function loadScene(sceneId) {
      const s = PANO_SCENES[sceneId];
      if (!s) return;
      // Clear hotspots
      while (hotspotGroup.children.length) hotspotGroup.remove(hotspotGroup.children[0]);

      const applyTexture = (tex) => {
        if (sphereMat.map) sphereMat.map.dispose();
        sphereMat.map = tex;
        sphereMat.needsUpdate = true;
        buildHotspots(s);
        setLoading(false);
      };

      if (s.imageUrl) {
        // Real photo — load via TextureLoader
        const loader = new THREE.TextureLoader();
        loader.load(
          s.imageUrl,
          (tex) => {
            tex.colorSpace = THREE.SRGBColorSpace || tex.colorSpace;
            tex.minFilter = THREE.LinearFilter;
            applyTexture(tex);
          },
          undefined,
          () => applyTexture(generatePanoTexture(s))  // fallback if load fails
        );
      } else {
        applyTexture(generatePanoTexture(s));
      }
    }

    function buildHotspots(s) {
      s.hotspots.forEach(h => {
        const grp = new THREE.Group();
        const rad = (h.angle * Math.PI) / 180;
        const px = Math.sin(rad) * h.dist;
        const pz = -Math.cos(rad) * h.dist;
        const py = -4; // below eye level (floor)

        // Ring + inner circle (like Google Street View arrow)
        const ringGeo = new THREE.RingGeometry(0.8, 1.4, 32);
        const ringMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.4, side: THREE.DoubleSide });
        const ring = new THREE.Mesh(ringGeo, ringMat);
        ring.rotation.x = -Math.PI / 2;
        grp.add(ring);

        const innerGeo = new THREE.CircleGeometry(0.7, 32);
        const innerMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.8, side: THREE.DoubleSide });
        const inner = new THREE.Mesh(innerGeo, innerMat);
        inner.rotation.x = -Math.PI / 2;
        grp.add(inner);

        // Arrow pointing outward
        const arrowShape = new THREE.Shape();
        arrowShape.moveTo(-0.35, -0.3);
        arrowShape.lineTo(0.35, -0.3);
        arrowShape.lineTo(0.35, 0.1);
        arrowShape.lineTo(0.55, 0.1);
        arrowShape.lineTo(0, 0.55);
        arrowShape.lineTo(-0.55, 0.1);
        arrowShape.lineTo(-0.35, 0.1);
        arrowShape.lineTo(-0.35, -0.3);
        const arrowGeo = new THREE.ShapeGeometry(arrowShape);
        const arrowMat = new THREE.MeshBasicMaterial({ color: s.accent, side: THREE.DoubleSide });
        const arrow = new THREE.Mesh(arrowGeo, arrowMat);
        arrow.rotation.x = -Math.PI / 2;
        // rotate arrow to face away from center
        arrow.rotation.z = -rad;
        grp.add(arrow);

        grp.position.set(px, py, pz);
        grp.userData = { hotspot: h };
        hotspotGroup.add(grp);
      });
    }

    loadScene(currentScene);

    // Pointer controls
    function onDown(e) {
      isDown = true;
      onPointerDownMouseX = e.clientX || (e.touches && e.touches[0].clientX) || 0;
      onPointerDownMouseY = e.clientY || (e.touches && e.touches[0].clientY) || 0;
      onMouseDownLon = lon;
      onMouseDownLat = lat;
      mount.style.cursor = "grabbing";
    }
    function onMove(e) {
      if (!isDown) return;
      const x = e.clientX || (e.touches && e.touches[0].clientX) || 0;
      const y = e.clientY || (e.touches && e.touches[0].clientY) || 0;
      lon = (onPointerDownMouseX - x) * 0.25 + onMouseDownLon;
      lat = (y - onPointerDownMouseY) * 0.25 + onMouseDownLat;
      lat = Math.max(-85, Math.min(85, lat));
    }
    function onUp() {
      isDown = false;
      mount.style.cursor = "grab";
    }
    function onWheel(e) {
      e.preventDefault();
      fov = Math.max(40, Math.min(100, fov + e.deltaY * 0.05));
      camera.fov = fov;
      camera.updateProjectionMatrix();
    }
    // Click → check hotspot
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    function onClick(e) {
      // ignore if it was a drag
      const x = e.clientX, y = e.clientY;
      if (Math.abs(x - onPointerDownMouseX) > 5 || Math.abs(y - onPointerDownMouseY) > 5) return;
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((x - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((y - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(hotspotGroup.children, true);
      if (hits.length) {
        // Walk up to find group
        let obj = hits[0].object;
        while (obj && !obj.userData.hotspot) obj = obj.parent;
        if (obj && obj.userData.hotspot) {
          setLoading(true);
          setTimeout(() => {
            setCurrentScene(obj.userData.hotspot.to);
          }, 250);
        }
      }
    }

    mount.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    mount.addEventListener("wheel", onWheel, { passive: false });
    mount.addEventListener("click", onClick);
    // Touch
    mount.addEventListener("touchstart", onDown);
    mount.addEventListener("touchmove", onMove);
    mount.addEventListener("touchend", onUp);

    // Animate
    let raf;
    let autoRotate = 0.02;
    function animate() {
      if (!isDown) lon += autoRotate;
      const phi = THREE.MathUtils.degToRad(90 - lat);
      const theta = THREE.MathUtils.degToRad(lon);
      camera.target.x = 500 * Math.sin(phi) * Math.cos(theta);
      camera.target.y = 500 * Math.cos(phi);
      camera.target.z = 500 * Math.sin(phi) * Math.sin(theta);
      camera.lookAt(camera.target);

      // Pulse hotspots
      const tNow = performance.now() * 0.003;
      hotspotGroup.children.forEach((g, i) => {
        const s = 1 + Math.sin(tNow + i) * 0.12;
        g.scale.set(s, s, s);
      });

      renderer.render(scene, camera);
      raf = requestAnimationFrame(animate);
    }
    animate();

    function onResize() {
      const W2 = mount.clientWidth, H2 = mount.clientHeight;
      camera.aspect = W2 / H2;
      camera.updateProjectionMatrix();
      renderer.setSize(W2, H2);
    }
    const ro = new ResizeObserver(onResize);
    ro.observe(mount);

    stateRef.current = { loadScene };

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      mount.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      mount.removeEventListener("wheel", onWheel);
      mount.removeEventListener("click", onClick);
      mount.removeEventListener("touchstart", onDown);
      mount.removeEventListener("touchmove", onMove);
      mount.removeEventListener("touchend", onUp);
      renderer.dispose();
      if (sphereMat.map) sphereMat.map.dispose();
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
    };
  }, []);

  // Switch scene when currentScene changes (after initial mount)
  React.useEffect(() => {
    if (stateRef.current.loadScene) {
      stateRef.current.loadScene(currentScene);
    }
  }, [currentScene]);

  // Auto-hide help after a few seconds
  React.useEffect(() => {
    const id = setTimeout(() => setShowHelp(false), 5000);
    return () => clearTimeout(id);
  }, []);

  const currentInfo = PANO_SCENES[currentScene];
  const sceneList = Object.values(PANO_SCENES);

  return (
    <div style={{
      position: "absolute", inset: 0, zIndex: 300, background: "#000",
      color: "#fff", animation: "sv360FadeIn 0.25s ease-out",
    }}>
      <div ref={mountRef} style={{ position: "absolute", inset: 0, cursor: "grab" }}/>

      {/* Loading overlay */}
      {loading && (
        <div style={{
          position: "absolute", inset: 0, zIndex: 5,
          background: "rgba(0,0,0,0.7)",
          display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
          color: "#fff", pointerEvents: "none",
        }}>
          <div style={{
            width: 60, height: 60, borderRadius: "50%",
            border: "3px solid rgba(255,255,255,0.15)",
            borderTop: "3px solid #F97316",
            animation: "sv360Spin 1s linear infinite",
          }}/>
          <div style={{ fontSize: 13, fontWeight: 600, marginTop: 14, opacity: 0.8 }}>Loading {currentInfo.name}…</div>
        </div>
      )}

      {/* Top bar */}
      <div style={{
        position: "absolute", top: 0, left: 0, right: 0, zIndex: 10,
        padding: "50px 16px 14px",
        background: "linear-gradient(to bottom, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0) 100%)",
        display: "flex", alignItems: "flex-start", gap: 10,
      }}>
        <button onClick={onClose} style={{
          width: 38, height: 38, borderRadius: 12, border: "none",
          background: "rgba(255,255,255,0.18)", color: "#fff", cursor: "pointer",
          backdropFilter: "blur(16px)",
          display: "grid", placeItems: "center", flexShrink: 0,
        }}><Icon name="close" size={20}/></button>
        <div style={{ flex: 1 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "4px 10px", borderRadius: 999, background: "rgba(0,0,0,0.45)", backdropFilter: "blur(16px)", fontSize: 10, fontWeight: 800, letterSpacing: 0.5 }}>
            <span style={{ width: 6, height: 6, borderRadius: 3, background: "#10B981", animation: "sv360Live 1.5s ease-in-out infinite" }}/>
            360° STREET VIEW
          </div>
          <div style={{ fontSize: 17, fontWeight: 800, marginTop: 5, textShadow: "0 1px 6px rgba(0,0,0,0.7)", letterSpacing: -0.3 }}>{currentInfo.name}</div>
          <div style={{ fontSize: 11, opacity: 0.85, marginTop: 1, textShadow: "0 1px 4px rgba(0,0,0,0.7)" }}>{currentInfo.floor}</div>
        </div>
        <button onClick={() => setShowHelp(!showHelp)} style={{
          width: 38, height: 38, borderRadius: 12, border: "none",
          background: "rgba(255,255,255,0.18)", color: "#fff", cursor: "pointer",
          backdropFilter: "blur(16px)",
          display: "grid", placeItems: "center", flexShrink: 0,
        }}><Icon name="help" size={18}/></button>
      </div>

      {/* Scene selector dock */}
      <div style={{
        position: "absolute", left: 12, right: 12, bottom: 24, zIndex: 10,
        display: "flex", gap: 8, overflowX: "auto", padding: "8px 4px",
        scrollbarWidth: "none",
      }}>
        {sceneList.map(s => {
          const active = s.id === currentScene;
          return (
            <button key={s.id} onClick={() => { if (s.id !== currentScene) { setLoading(true); setTimeout(() => setCurrentScene(s.id), 200); } }} style={{
              flexShrink: 0,
              padding: "10px 14px", borderRadius: 12,
              background: active ? "#fff" : "rgba(0,0,0,0.55)",
              color: active ? "#0F2849" : "#fff",
              border: active ? "none" : "1px solid rgba(255,255,255,0.15)",
              backdropFilter: "blur(20px)",
              fontSize: 12, fontWeight: 700, cursor: "pointer",
              display: "inline-flex", alignItems: "center", gap: 6, whiteSpace: "nowrap",
            }}>
              {active && <span style={{ width: 6, height: 6, borderRadius: 3, background: "#F97316" }}/>}
              {s.name}
            </button>
          );
        })}
      </div>

      {/* Help overlay (auto-hides) */}
      {showHelp && (
        <div style={{
          position: "absolute", left: "50%", top: "50%", transform: "translate(-50%, -50%)",
          background: "rgba(0,0,0,0.75)", color: "#fff",
          padding: "16px 22px", borderRadius: 18,
          backdropFilter: "blur(20px)",
          border: "1px solid rgba(255,255,255,0.1)",
          fontSize: 13, lineHeight: 1.5, textAlign: "center", maxWidth: 280,
          pointerEvents: "none", zIndex: 8,
          animation: "sv360HelpFade 0.4s ease-out",
        }}>
          <div style={{ display: "flex", justifyContent: "center", gap: 16, marginBottom: 10 }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
              <Icon name="arrow-right" size={20}/>
              <div style={{ fontSize: 10, opacity: 0.8 }}>Drag to look</div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
              <Icon name="locate" size={20}/>
              <div style={{ fontSize: 10, opacity: 0.8 }}>Tap arrows<br/>to move</div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
              <Icon name="search" size={20}/>
              <div style={{ fontSize: 10, opacity: 0.8 }}>Scroll to<br/>zoom</div>
            </div>
          </div>
          <div style={{ fontSize: 11, opacity: 0.7 }}>Explore Sunway Campus in 360°</div>
        </div>
      )}

      <style>{`
        @keyframes sv360FadeIn { from { opacity: 0 } to { opacity: 1 } }
        @keyframes sv360Live { 0%,100% { opacity: 1 } 50% { opacity: 0.4 } }
        @keyframes sv360Spin { from { transform: rotate(0deg) } to { transform: rotate(360deg) } }
        @keyframes sv360HelpFade { from { opacity: 0; transform: translate(-50%, -40%) scale(0.95) } to { opacity: 1; transform: translate(-50%, -50%) scale(1) } }
      `}</style>
    </div>
  );
}
