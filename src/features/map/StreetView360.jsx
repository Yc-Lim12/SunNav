import * as THREE from "three";
import React from "react";
import { Icon } from "../../components/Icon.jsx";
import { PANO_SCENES, generatePanoTexture } from "./panoScenes.js";
import { disposeScene } from "../../lib/disposeScene.js";

// === COMPONENT ===
function initialSceneId(location) {
  if (PANO_SCENES[location?.id]) return location.id;
  const name = location?.name?.toLowerCase() || "";
  return Object.keys(PANO_SCENES).find(k => name.includes(k)) || "foyer";
}

export function StreetView360({ t, location, onClose }) {
  const mountRef = React.useRef(null);
  const stateRef = React.useRef({});
  const [currentScene, setCurrentScene] = React.useState(() => initialSceneId(location));
  const [loading, setLoading] = React.useState(true);
  const [unavailable, setUnavailable] = React.useState(false);
  const [showHelp, setShowHelp] = React.useState(true);

  // Show the loading overlay briefly, then switch.
  const switchTimer = React.useRef(null);
  function goToScene(id) {
    if (id === currentScene) return;
    setLoading(true);
    clearTimeout(switchTimer.current);
    switchTimer.current = setTimeout(() => setCurrentScene(id), 200);
  }
  const goToSceneRef = React.useRef(null);
  goToSceneRef.current = goToScene;
  React.useEffect(() => () => clearTimeout(switchTimer.current), []);

  React.useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const W = mount.clientWidth, H = mount.clientHeight;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, W / H, 0.1, 1100);
    camera.position.set(0, 0, 0.01);
    camera.target = new THREE.Vector3(0, 0, 0);

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true });
    } catch (error) {
      console.warn("360 view unavailable", error);
      setLoading(false);
      setUnavailable(true);
      return;
    }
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
      disposeScene(hotspotGroup);
      hotspotGroup.clear();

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

    // Pointer controls
    function onDown(e) {
      isDown = true;
      onPointerDownMouseX = e.clientX;
      onPointerDownMouseY = e.clientY;
      onMouseDownLon = lon;
      onMouseDownLat = lat;
      mount.style.cursor = "grabbing";
    }
    function onMove(e) {
      if (!isDown) return;
      const x = e.clientX;
      const y = e.clientY;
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
          goToSceneRef.current(obj.userData.hotspot.to);
        }
      }
    }

    mount.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    mount.addEventListener("wheel", onWheel, { passive: false });
    mount.addEventListener("click", onClick);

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
      if (!W2 || !H2) return;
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
      window.removeEventListener("pointercancel", onUp);
      mount.removeEventListener("wheel", onWheel);
      mount.removeEventListener("click", onClick);
      disposeScene(scene);
      renderer.dispose();
      renderer.forceContextLoss();
      stateRef.current = {};
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
    };
  }, []);

  // Loads the first scene and every later one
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
      <div ref={mountRef} style={{ position: "absolute", inset: 0, cursor: "grab", touchAction: "none" }}/>
      {unavailable && <div role="alert" style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", padding: 40, textAlign: "center", fontSize: 14, fontWeight: 600 }}>{t("errorTitle")}</div>}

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
        <button aria-label="Close" onClick={onClose} style={{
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
            <button key={s.id} onClick={() => goToScene(s.id)} style={{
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
