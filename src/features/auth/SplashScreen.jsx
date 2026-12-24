import React from "react";
import { Icon } from "../../components/Icon.jsx";

// Splash, Onboarding, Login, Register screens

export function SplashScreen({ theme, t }) {
  const letters = "SunNav".split("");
  return (
    <div style={{
      position: "absolute", inset: 0,
      background: theme.heroGrad,
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
      color: "#fff", overflow: "hidden",
    }}>
      {/* Logo — scales and fades in */}
      <div className="sp-logo-in" style={{ position: "relative", marginBottom: 30 }}>
        <div style={{
          position: "absolute", inset: -16, borderRadius: "50%",
          background: `radial-gradient(circle, ${theme.accent}55 0%, transparent 65%)`,
        }}/>
        <div style={{
          position: "relative", width: 108, height: 108, borderRadius: 32,
          background: "rgba(255,255,255,0.16)",
          backdropFilter: "blur(20px)",
          border: "1.5px solid rgba(255,255,255,0.3)",
          display: "grid", placeItems: "center",
          boxShadow: "0 24px 60px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.35)",
        }}>
          <Icon name="logo" size={64}/>
        </div>
      </div>

      {/* App name — letters reveal one by one */}
      <div style={{ display: "flex", fontSize: 40, fontWeight: 900, letterSpacing: -1.5, textShadow: "0 2px 16px rgba(0,0,0,0.2)" }}>
        {letters.map((ch, i) => (
          <span key={i} className="sp-letter" style={{ animationDelay: `${0.45 + i * 0.08}s` }}>{ch}</span>
        ))}
      </div>
      <div className="sp-tagline" style={{ fontSize: 14, marginTop: 6, fontWeight: 500, letterSpacing: 0.3 }}>{t("tagline")}</div>

      {/* Loading indicator — bar fills left to right */}
      <div style={{ position: "absolute", bottom: 100, display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
        <div style={{ width: 130, height: 4, borderRadius: 4, background: "rgba(255,255,255,0.18)", overflow: "hidden" }}>
          <div className="sp-bar" style={{ height: "100%", borderRadius: 4, background: theme.accent }}/>
        </div>
        <div style={{ fontSize: 12, opacity: 0.65, letterSpacing: 0.5 }}>{t("loading")}</div>
      </div>

      <style>{`
        @keyframes spLogoIn { from { opacity: 0; transform: scale(0.6) } to { opacity: 1; transform: scale(1) } }
        .sp-logo-in { animation: spLogoIn 0.6s cubic-bezier(.2,.7,.3,1) both; }

        @keyframes spLetterIn { from { opacity: 0; transform: translateY(18px) } to { opacity: 1; transform: translateY(0) } }
        .sp-letter {
          display: inline-block; opacity: 0;
          animation-name: spLetterIn; animation-duration: 0.5s;
          animation-timing-function: ease-out; animation-fill-mode: forwards;
        }

        @keyframes spTaglineIn { from { opacity: 0; transform: translateY(8px) } to { opacity: 0.75; transform: translateY(0) } }
        .sp-tagline { opacity: 0; animation: spTaglineIn 0.6s ease-out forwards; animation-delay: 1s; }

        @keyframes spBarFill { from { width: 0% } to { width: 100% } }
        .sp-bar { width: 0%; animation: spBarFill 1.8s cubic-bezier(.3,.6,.3,1) forwards; animation-delay: 0.3s; }
      `}</style>
    </div>
  );
}
