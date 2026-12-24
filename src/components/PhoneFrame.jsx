import React from "react";

// iPhone 17 frame — Dynamic Island, titanium bezel
// Renders {children} at exactly 393x852 (iPhone 17 logical size)

export const PHONE_W = 393;

export const PHONE_H = 852;

export function PhoneFrame({ children, theme, statusTime = "9:41", noScale = false }) {
  const bezel = theme?.dark ? "#1A1A1C" : "#2A2A2C";
  const bezelInner = theme?.dark ? "#0A0A0A" : "#0E0E10";
  return (
    <div className="phone-outer" style={{
      width: PHONE_W + 24,
      height: PHONE_H + 24,
      borderRadius: 68,
      padding: 12,
      background: `linear-gradient(160deg, ${bezel} 0%, ${bezelInner} 50%, ${bezel} 100%)`,
      boxShadow: `0 50px 100px rgba(0,0,0,0.35), 0 20px 40px rgba(0,0,0,0.18), inset 0 0 0 1.5px rgba(255,255,255,0.08), inset 0 2px 0 rgba(255,255,255,0.05)`,
      position: "relative",
    }}>
      {/* Side buttons */}
      <div style={{ position: "absolute", left: -2, top: 180, width: 4, height: 36, background: bezel, borderRadius: 2 }} />
      <div style={{ position: "absolute", left: -3, top: 240, width: 4, height: 70, background: bezel, borderRadius: 2 }} />
      <div style={{ position: "absolute", left: -3, top: 320, width: 4, height: 70, background: bezel, borderRadius: 2 }} />
      <div style={{ position: "absolute", right: -3, top: 260, width: 4, height: 110, background: bezel, borderRadius: 2 }} />

      <div className="phone-screen" style={{
        width: PHONE_W,
        height: PHONE_H,
        borderRadius: 56,
        overflow: "hidden",
        position: "relative",
        background: theme?.bg || "#000",
        color: theme?.text || "#fff",
      }}>
        {/* Status bar */}
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0, height: 54, zIndex: 100,
          display: "flex", alignItems: "flex-start", justifyContent: "space-between",
          padding: "16px 32px 0 32px",
          fontSize: 15, fontWeight: 600,
          color: theme?.text || "#000",
          pointerEvents: "none",
        }}>
          <span>{statusTime}</span>
          <span style={{ display: "flex", alignItems: "center", gap: 5 }}>
            {/* signal */}
            <svg width="18" height="11" viewBox="0 0 18 11" fill="none">
              <rect x="0" y="7" width="3" height="4" rx="0.5" fill="currentColor"/>
              <rect x="5" y="5" width="3" height="6" rx="0.5" fill="currentColor"/>
              <rect x="10" y="3" width="3" height="8" rx="0.5" fill="currentColor"/>
              <rect x="15" y="0" width="3" height="11" rx="0.5" fill="currentColor"/>
            </svg>
            {/* wifi */}
            <svg width="16" height="11" viewBox="0 0 16 11" fill="none">
              <path d="M8 11l2.5-3a3.2 3.2 0 0 0-5 0L8 11z" fill="currentColor"/>
              <path d="M2 5a8.5 8.5 0 0 1 12 0l-1.5 1.7a6.3 6.3 0 0 0-9 0L2 5z" fill="currentColor" opacity="0.9"/>
              <path d="M0 2.5a12 12 0 0 1 16 0L14.5 4.2a9.8 9.8 0 0 0-13 0L0 2.5z" fill="currentColor" opacity="0.65"/>
            </svg>
            {/* battery */}
            <svg width="26" height="11" viewBox="0 0 26 11" fill="none">
              <rect x="0.5" y="0.5" width="22" height="10" rx="2.5" stroke="currentColor" opacity="0.5" fill="none"/>
              <rect x="2" y="2" width="17" height="7" rx="1.3" fill="currentColor"/>
              <rect x="24" y="3.5" width="1.5" height="4" rx="0.7" fill="currentColor" opacity="0.5"/>
            </svg>
          </span>
        </div>

        {/* Dynamic Island */}
        <div style={{
          position: "absolute", top: 11, left: "50%", transform: "translateX(-50%)",
          width: 124, height: 37, borderRadius: 22,
          background: "#000",
          zIndex: 200,
        }} />

        {/* Content area */}
        <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
          {children}
        </div>

        {/* Home indicator */}
        <div style={{
          position: "absolute", bottom: 8, left: "50%", transform: "translateX(-50%)",
          width: 134, height: 5, borderRadius: 3,
          background: theme?.dark ? "rgba(255,255,255,0.4)" : "rgba(0,0,0,0.3)",
          zIndex: 200,
        }} />
      </div>
    </div>
  );
}
