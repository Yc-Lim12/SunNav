import React from "react";
import { PHONE_H, PHONE_W } from "../../components/PhoneFrame.jsx";
import { pressable } from "../../lib/pressable.js";

export function TopDownMap({ theme, layers, onSelect, selected, zones, navTarget }) {
  // 2D variant — abstract floor plan, pannable & zoomable
  const W = PHONE_W, H = PHONE_H - 130;
  const rooms = [
    { id: "starbucks", x: 30, y: 130, w: 120, h: 100, color: "#16A34A" },
    { id: "originals", x: 30, y: 250, w: 120, h: 80, color: "#DC2626" },
    { id: "cafeteria", x: 30, y: 350, w: 120, h: 110, color: "#F59E0B" },
    { id: "library", x: 240, y: 130, w: 125, h: 100, color: "#60A5FA" },
    { id: "info", x: 240, y: 250, w: 125, h: 80, color: "#A78BFA" },
    { id: "fresco", x: 240, y: 350, w: 125, h: 110, color: "#EC4899" },
  ];
  const navRoom = navTarget && rooms.find(r => r.id === navTarget);

  const [view, setView] = React.useState({ x: 0, y: 0, scale: 1 });
  const dragRef = React.useRef(null);
  const movedRef = React.useRef(false);

  function onPointerDown(e) {
    dragRef.current = { startX: e.clientX, startY: e.clientY, origX: view.x, origY: view.y };
    movedRef.current = false;
  }
  function onPointerMove(e) {
    if (!dragRef.current) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    if (!movedRef.current) {
      if (Math.abs(dx) <= 4 && Math.abs(dy) <= 4) return;
      // Capture only once it is really a drag: capturing on press redirects the
      // click to this container, so rooms and zoom buttons never receive it.
      movedRef.current = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    const { origX, origY } = dragRef.current;
    setView(v => ({ ...v, x: origX + dx, y: origY + dy }));
  }
  function onPointerUp() {
    dragRef.current = null;
  }
  function zoomBy(delta) {
    setView(v => ({ ...v, scale: Math.min(2.5, Math.max(0.6, +(v.scale + delta).toFixed(2))) }));
  }
  function resetView() {
    setView({ x: 0, y: 0, scale: 1 });
  }
  function selectRoom(id) {
    if (movedRef.current) return;
    onSelect(id);
  }

  return (
    <div
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onPointerLeave={onPointerUp}
      onDoubleClick={resetView}
      style={{ width: "100%", height: "100%", overflow: "hidden", touchAction: "none", cursor: dragRef.current ? "grabbing" : "grab" }}
    >
      <svg viewBox={`0 0 ${W} ${H}`} style={{
        width: "100%", height: "100%",
        transform: `translate(${view.x}px, ${view.y}px) scale(${view.scale})`,
        transformOrigin: "center center",
      }}>
        <defs>
          <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke={theme.border} strokeWidth="0.5"/>
          </pattern>
        </defs>
        <rect width={W} height={H} fill={theme.surface}/>
        <rect width={W} height={H} fill="url(#grid)"/>
        {/* Escalator (center) */}
        <g transform="translate(170, 280)">
          <rect width="55" height="80" rx="6" fill={theme.elev} stroke={theme.border}/>
          <path d="M 5 70 L 50 70 L 50 10 L 5 10 z" fill="none" stroke={theme.sub} strokeWidth="1.5" strokeDasharray="4 3"/>
          <path d="M 27 65 L 27 15 M 22 22 L 27 15 L 32 22" stroke={theme.primary} strokeWidth="2" fill="none" strokeLinecap="round"/>
          <text x="27" y="100" textAnchor="middle" fontSize="9" fontWeight="700" fill={theme.sub}>ESCALATOR</text>
        </g>

        {rooms.map(r => (
          <g key={r.id} {...pressable(() => selectRoom(r.id))} aria-label={zones[r.id].name} style={{ cursor: "pointer" }}>
            <rect x={r.x} y={r.y} width={r.w} height={r.h} rx="10"
              fill={r.color + "22"} stroke={selected === r.id ? r.color : r.color + "88"} strokeWidth={selected === r.id ? 3 : 1.5}/>
            <text x={r.x + r.w/2} y={r.y + r.h/2} textAnchor="middle" fontSize="13" fontWeight="700" fill={theme.text}>{zones[r.id].name}</text>
            {layers.seats && zones[r.id].seats > 0 && (
              <g transform={`translate(${r.x + r.w - 30}, ${r.y + 10})`}>
                <rect width="22" height="14" rx="3" fill={theme.available}/>
                <text x="11" y="11" textAnchor="middle" fontSize="9" fontWeight="800" fill="white">{zones[r.id].seats}</text>
              </g>
            )}
          </g>
        ))}

        {/* You-are-here pin */}
        <g transform="translate(180, 460)">
          <circle r="20" fill={theme.primary} opacity="0.2">
            <animate attributeName="r" values="14;22;14" dur="2s" repeatCount="indefinite"/>
            <animate attributeName="opacity" values="0.4;0;0.4" dur="2s" repeatCount="indefinite"/>
          </circle>
          <circle r="8" fill={theme.primary}/>
          <circle r="4" fill="white"/>
        </g>

        {/* Route */}
        {layers.route && !navRoom && <path d="M 180 460 Q 180 380, 175 320" stroke={theme.primary} strokeWidth="3" strokeDasharray="6 4" fill="none"/>}

        {/* Active navigation route to destination — via escalator then to room */}
        {navRoom && (() => {
          const startX = 180, startY = 460;
          const escX = 197, escY = 320;
          const rx = navRoom.x + navRoom.w / 2, ry = navRoom.y + navRoom.h / 2;
          return (
            <g>
              <path d={`M ${startX} ${startY} L ${escX} ${escY} L ${rx} ${ry}`}
                stroke={theme.primary} strokeWidth="4" strokeDasharray="9 5" fill="none" strokeLinecap="round" strokeLinejoin="round">
                <animate attributeName="stroke-dashoffset" values="28;0" dur="0.8s" repeatCount="indefinite"/>
              </path>
              {/* destination flag */}
              <g transform={`translate(${rx}, ${ry})`}>
                <circle r="13" fill={navRoom.color} opacity="0.25"><animate attributeName="r" values="10;16;10" dur="1.6s" repeatCount="indefinite"/></circle>
                <circle r="8" fill={navRoom.color} stroke="#fff" strokeWidth="2.5"/>
              </g>
            </g>
          );
        })()}

        {/* Friends */}
        {layers.friends && (
          <>
            <circle cx="85" cy="180" r="8" fill={theme.rose}/>
            <circle cx="305" cy="400" r="8" fill="#60A5FA"/>
            <circle cx="200" cy="200" r="8" fill="#A78BFA"/>
          </>
        )}
      </svg>

      {/* Zoom controls */}
      <div onDoubleClick={(e) => e.stopPropagation()} style={{ position: "absolute", right: 12, bottom: 170, zIndex: 10, display: "flex", flexDirection: "column", gap: 6 }}>
        <button onClick={(e) => { e.stopPropagation(); zoomBy(0.25); }} aria-label="Zoom in" style={{
          width: 36, height: 36, borderRadius: 10, border: `1px solid ${theme.dark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.08)"}`,
          background: theme.dark ? "rgba(0,0,0,0.55)" : "rgba(255,255,255,0.9)",
          color: theme.text, cursor: "pointer", display: "grid", placeItems: "center",
          backdropFilter: "blur(20px)", fontSize: 18, fontWeight: 800,
        }}>+</button>
        <button onClick={(e) => { e.stopPropagation(); zoomBy(-0.25); }} aria-label="Zoom out" style={{
          width: 36, height: 36, borderRadius: 10, border: `1px solid ${theme.dark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.08)"}`,
          background: theme.dark ? "rgba(0,0,0,0.55)" : "rgba(255,255,255,0.9)",
          color: theme.text, cursor: "pointer", display: "grid", placeItems: "center",
          backdropFilter: "blur(20px)", fontSize: 18, fontWeight: 800,
        }}>−</button>
      </div>
    </div>
  );
}
