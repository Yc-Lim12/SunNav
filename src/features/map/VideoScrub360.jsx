import React from "react";
import { FRESCO_SPRITE } from "../../assets/frescoSprite.js";
import { Icon } from "../../components/Icon.jsx";

export function VideoScrub360({ theme, t, location, onClose }) {
  const cfg = FRESCO_SPRITE;
  const stageRef = React.useRef(null);
  const dragRef = React.useRef({ down: false, startX: 0, startIdx: 0 });
  const [idx, setIdx] = React.useState(0);        // current frame (float, for smoothness)
  const [loaded, setLoaded] = React.useState(false);
  const [showHelp, setShowHelp] = React.useState(true);

  // Preload sprite
  React.useEffect(() => {
    const img = new Image();
    img.onload = () => setLoaded(true);
    img.onerror = () => setLoaded(true); // show anyway; bg will just be blank
    img.src = cfg.url;
  }, []);

  React.useEffect(() => {
    const id = setTimeout(() => setShowHelp(false), 4500);
    return () => clearTimeout(id);
  }, []);

  function frameToPos(i) {
    // wrap
    let f = ((Math.round(i) % cfg.frames) + cfg.frames) % cfg.frames;
    const col = f % cfg.cols;
    const row = Math.floor(f / cfg.cols);
    const x = cfg.cols > 1 ? (col / (cfg.cols - 1)) * 100 : 0;
    const y = cfg.rows > 1 ? (row / (cfg.rows - 1)) * 100 : 0;
    return { x, y };
  }

  function onDown(e) {
    dragRef.current.down = true;
    dragRef.current.startX = (e.clientX !== undefined ? e.clientX : (e.touches && e.touches[0].clientX)) || 0;
    dragRef.current.startIdx = idx;
    setShowHelp(false);
  }
  function onMove(e) {
    if (!dragRef.current.down) return;
    const x = (e.clientX !== undefined ? e.clientX : (e.touches && e.touches[0] && e.touches[0].clientX));
    if (x === undefined) return;
    const stage = stageRef.current;
    const viewW = (stage && stage.getBoundingClientRect().width) || 393;
    const dx = x - dragRef.current.startX;
    // one full drag-width ≈ one full 360° rotation; drag right → pan left
    const framesPerPx = cfg.frames / viewW;
    setIdx(dragRef.current.startIdx - dx * framesPerPx);
  }
  function onUp() { dragRef.current.down = false; }

  React.useEffect(() => {
    const move = (e) => onMove(e);
    const up = () => onUp();
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("touchmove", move, { passive: true });
    window.addEventListener("touchend", up);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("touchmove", move);
      window.removeEventListener("touchend", up);
    };
  }, []);

  const pos = frameToPos(idx);
  const wrapped = ((Math.round(idx) % cfg.frames) + cfg.frames) % cfg.frames;
  const degrees = Math.round((wrapped / cfg.frames) * 360);

  return (
    <div ref={stageRef} style={{
      position: "absolute", inset: 0, zIndex: 300, background: "#000",
      color: "#fff", animation: "vs360FadeIn 0.25s ease-out", overflow: "hidden",
      cursor: dragRef.current.down ? "grabbing" : "grab", userSelect: "none", touchAction: "none",
    }}
      onPointerDown={onDown}
      onTouchStart={onDown}
    >
      {/* Panorama frame */}
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: `url(${cfg.url})`,
        backgroundSize: `${cfg.cols * 100}% ${cfg.rows * 100}%`,
        backgroundPosition: `${pos.x}% ${pos.y}%`,
        backgroundRepeat: "no-repeat",
        opacity: loaded ? 1 : 0,
        transition: "opacity 0.3s",
      }}/>

      {/* Loading */}
      {!loaded && (
        <div style={{
          position: "absolute", inset: 0, zIndex: 5, background: "rgba(0,0,0,0.85)",
          display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
          pointerEvents: "none",
        }}>
          <div style={{ width: 60, height: 60, borderRadius: "50%", border: "3px solid rgba(255,255,255,0.15)", borderTop: "3px solid #F97316", animation: "vs360Spin 1s linear infinite" }}/>
          <div style={{ fontSize: 13, fontWeight: 600, marginTop: 14, opacity: 0.8 }}>Loading Fresco 360°…</div>
        </div>
      )}

      {/* Top bar */}
      <div style={{
        position: "absolute", top: 0, left: 0, right: 0, zIndex: 10,
        padding: "50px 16px 14px",
        background: "linear-gradient(to bottom, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0) 100%)",
        display: "flex", alignItems: "flex-start", gap: 10,
      }}>
        <button onClick={onClose} style={{
          width: 38, height: 38, borderRadius: 12, border: "none",
          background: "rgba(255,255,255,0.18)", color: "#fff", cursor: "pointer",
          backdropFilter: "blur(16px)", display: "grid", placeItems: "center", flexShrink: 0,
        }}><Icon name="close" size={20}/></button>
        <div style={{ flex: 1 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "4px 10px", borderRadius: 999, background: "rgba(0,0,0,0.4)", backdropFilter: "blur(16px)", fontSize: 10, fontWeight: 800, letterSpacing: 0.5 }}>
            <span style={{ width: 6, height: 6, borderRadius: 3, background: "#10B981", animation: "vs360Live 1.5s ease-in-out infinite" }}/>
            REAL 360° · FRESCO
          </div>
          <div style={{ fontSize: 17, fontWeight: 800, marginTop: 5, textShadow: "0 1px 6px rgba(0,0,0,0.7)", letterSpacing: -0.3 }}>{location?.name || "Fresco Cafe"}</div>
          <div style={{ fontSize: 11, opacity: 0.85, marginTop: 1, textShadow: "0 1px 4px rgba(0,0,0,0.7)" }}>Ground Floor · Sunway Campus</div>
        </div>
      </div>

      {/* Help overlay */}
      {showHelp && loaded && (
        <div style={{
          position: "absolute", left: "50%", top: "50%", transform: "translate(-50%, -50%)",
          background: "rgba(0,0,0,0.7)", color: "#fff",
          padding: "16px 22px", borderRadius: 18,
          backdropFilter: "blur(20px)", border: "1px solid rgba(255,255,255,0.1)",
          textAlign: "center", maxWidth: 250, pointerEvents: "none", zIndex: 8,
          animation: "vs360HelpFade 0.4s ease-out",
        }}>
          <div style={{ display: "flex", justifyContent: "center", gap: 12, marginBottom: 10 }}>
            <div style={{ width: 38, height: 38, borderRadius: 10, background: "rgba(255,255,255,0.15)", display: "grid", placeItems: "center" }}><Icon name="arrow-left" size={18}/></div>
            <div style={{ width: 38, height: 38, borderRadius: 10, background: "rgba(255,255,255,0.15)", display: "grid", placeItems: "center" }}><Icon name="arrow-right" size={18}/></div>
          </div>
          <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4 }}>Drag to look around</div>
          <div style={{ fontSize: 11, opacity: 0.7 }}>Real 360° captured at Fresco Cafe</div>
        </div>
      )}

      {/* Bottom compass scrubber */}
      {loaded && (
        <div style={{ position: "absolute", left: 16, right: 16, bottom: 28, zIndex: 10, pointerEvents: "none" }}>
          <div style={{
            display: "flex", alignItems: "center", gap: 10,
            background: "rgba(0,0,0,0.5)", backdropFilter: "blur(16px)",
            padding: "10px 14px", borderRadius: 999, border: "1px solid rgba(255,255,255,0.1)",
          }}>
            <Icon name="compass" size={16}/>
            <div style={{ flex: 1, height: 4, borderRadius: 2, background: "rgba(255,255,255,0.15)", overflow: "hidden" }}>
              <div style={{ width: `${(wrapped / cfg.frames) * 100}%`, height: "100%", background: "#F97316", borderRadius: 2 }}/>
            </div>
            <div style={{ fontSize: 11, fontWeight: 700, opacity: 0.85, minWidth: 38, textAlign: "right" }}>{degrees}°</div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes vs360FadeIn { from { opacity: 0 } to { opacity: 1 } }
        @keyframes vs360Live { 0%,100% { opacity: 1 } 50% { opacity: 0.4 } }
        @keyframes vs360Spin { from { transform: rotate(0deg) } to { transform: rotate(360deg) } }
        @keyframes vs360HelpFade { from { opacity: 0; transform: translate(-50%, -40%) scale(0.95) } to { opacity: 1; transform: translate(-50%, -50%) scale(1) } }
      `}</style>
    </div>
  );
}
