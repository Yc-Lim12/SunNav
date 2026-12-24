import React from "react";
import { Btn } from "../../components/ui.jsx";

export function OnboardingScreen({ theme, t, onDone }) {
  const [step, setStep] = React.useState(0);
  const steps = [
    { title: t("ob1Title"), body: t("ob1Body"), illo: "map" },
    { title: t("ob2Title"), body: t("ob2Body"), illo: "seat" },
    { title: t("ob3Title"), body: t("ob3Body"), illo: "gift" },
  ];
  const cur = steps[step];

  function next() {
    if (step < 2) setStep(step + 1);
    else onDone();
  }

  // Illustration per step
  function Illo() {
    if (cur.illo === "map") return (
      <svg viewBox="0 0 280 220" width="260" height="200">
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={theme.primary} stopOpacity="0.18"/><stop offset="1" stopColor={theme.primary} stopOpacity="0"/></linearGradient>
        </defs>
        <rect width="280" height="220" rx="20" fill="url(#sky)"/>
        {/* Isometric buildings */}
        <g transform="translate(140,120)">
          <polygon points="-60,0 0,-30 60,0 0,30" fill={theme.primary} opacity="0.15"/>
          <polygon points="-60,0 -60,-30 -20,-50 -20,-20" fill={theme.primary} opacity="0.6"/>
          <polygon points="-20,-20 -20,-50 20,-70 20,-40" fill={theme.accent}/>
          <polygon points="20,-40 20,-70 60,-50 60,-20" fill={theme.primary} opacity="0.45"/>
          <polygon points="-60,-30 -20,-50 20,-70 60,-50 20,-20 -20,-20" fill={theme.surface} opacity="0.5"/>
        </g>
        {/* Path */}
        <path d="M30 180 Q 100 140 140 160 T 250 140" stroke={theme.primary} strokeWidth="3" strokeDasharray="6 4" fill="none"/>
        <circle cx="30" cy="180" r="6" fill={theme.primary}/>
        <circle cx="250" cy="140" r="8" fill={theme.accent} stroke={theme.primary} strokeWidth="2"/>
      </svg>
    );
    if (cur.illo === "seat") return (
      <svg viewBox="0 0 280 220" width="260" height="200">
        <rect width="280" height="220" rx="20" fill={theme.primary} opacity="0.08"/>
        {/* Grid of seats */}
        {[0,1,2,3].map(r => [0,1,2,3].map(c => {
          const x = 50 + c * 50;
          const y = 50 + r * 35;
          const free = (r + c) % 3 !== 0;
          return <g key={r+'-'+c}><circle cx={x} cy={y} r="13" fill={free ? theme.good : theme.bad} opacity={free ? 0.85 : 0.7}/>
            {free && <path d={`M${x-5} ${y} l4 4 l8 -8`} stroke="white" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>}
            {!free && <path d={`M${x-5} ${y-5} l10 10 M${x-5} ${y+5} l10 -10`} stroke="white" strokeWidth="2.5" strokeLinecap="round"/>}
          </g>;
        }))}
        <g transform="translate(190,150)">
          <rect width="80" height="40" rx="10" fill={theme.primary}/>
          <text x="40" y="25" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="700">8 free</text>
        </g>
      </svg>
    );
    return (
      <svg viewBox="0 0 280 220" width="260" height="200">
        <rect width="280" height="220" rx="20" fill={theme.primary} opacity="0.08"/>
        <g transform="translate(140,110)">
          <circle r="70" fill={theme.accent} opacity="0.3"/>
          <circle r="50" fill={theme.primary} opacity="0.45"/>
          <g transform="translate(-22,-30)">
            <rect width="44" height="50" rx="6" fill={theme.primary}/>
            <rect x="-4" y="20" width="52" height="8" fill={theme.accent}/>
            <rect x="20" y="0" width="4" height="50" fill={theme.accent}/>
            <path d="M22 0 q -10 -16 0 -16 q 10 0 0 16" fill={theme.accent}/>
          </g>
        </g>
        {/* sparkles */}
        {[[50,40],[230,60],[60,170],[220,170],[140,30]].map(([x,y],i)=>(
          <g key={i} transform={`translate(${x},${y})`}>
            <path d="M0,-8 L2,-2 L8,0 L2,2 L0,8 L-2,2 L-8,0 L-2,-2 Z" fill={theme.accent}/>
          </g>
        ))}
      </svg>
    );
  }

  return (
    <div style={{ position: "absolute", inset: 0, background: theme.bg, color: theme.text, display: "flex", flexDirection: "column" }}>
      <div style={{ display: "flex", justifyContent: "flex-end", padding: "56px 20px 0" }}>
        <button onClick={onDone} style={{ background: "transparent", border: "none", color: theme.sub, fontSize: 14, fontWeight: 600, cursor: "pointer" }}>{t("skip")}</button>
      </div>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 32, textAlign: "center" }}>
        <Illo/>
        <div style={{ fontSize: 28, fontWeight: 800, marginTop: 24, letterSpacing: -0.6, textWrap: "balance" }}>{cur.title}</div>
        <div style={{ fontSize: 15, color: theme.sub, marginTop: 10, lineHeight: 1.5, textWrap: "pretty", maxWidth: 280 }}>{cur.body}</div>
      </div>
      <div style={{ padding: "0 24px 56px" }}>
        <div style={{ display: "flex", justifyContent: "center", gap: 6, marginBottom: 20 }}>
          {steps.map((_, i) => (
            <div key={i} style={{
              width: i === step ? 22 : 6, height: 6, borderRadius: 3,
              background: i === step ? theme.primary : theme.border,
              transition: "all 0.3s",
            }}/>
          ))}
        </div>
        <Btn theme={theme} full onClick={next}>{step < 2 ? t("next") : t("getStarted")}</Btn>
      </div>
    </div>
  );
}
