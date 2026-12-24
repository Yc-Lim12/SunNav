import React from "react";
import { Icon } from "./Icon.jsx";
import { pressable } from "../lib/pressable.js";

// Shared UI primitives — Card, Button, Sheet, Pill, etc.

export function Card({ children, theme, style, onClick, padding = 16, ...rest }) {
  return (
    <div {...pressable(onClick)} style={{
      background: theme.surface,
      borderRadius: 18,
      padding,
      border: `1px solid ${theme.border}`,
      boxShadow: theme.dark
        ? "0 1px 0 rgba(255,255,255,0.04), 0 8px 24px rgba(0,0,0,0.3)"
        : "0 1px 0 rgba(255,255,255,0.8), 0 4px 14px rgba(0,0,0,0.04)",
      ...style,
    }} {...rest}>{children}</div>
  );
}

export function Pill({ children, theme, active, onClick, icon, style }) {
  return (
    <button onClick={onClick} style={{
      display: "inline-flex", alignItems: "center", gap: 6,
      padding: "7px 12px",
      borderRadius: 999,
      border: `1px solid ${active ? theme.primary : theme.border}`,
      background: active ? theme.primary : theme.surface,
      color: active ? "#fff" : theme.text,
      fontSize: 13, fontWeight: 600,
      cursor: "pointer",
      transition: "all 0.2s",
      ...style,
    }}>
      {icon}
      {children}
    </button>
  );
}

export function Btn({ children, theme, onClick, variant = "primary", icon, full, style, disabled, href }) {
  const base = {
    display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 8,
    padding: "13px 18px",
    borderRadius: 14,
    fontSize: 15, fontWeight: 600,
    border: "none",
    cursor: disabled ? "not-allowed" : "pointer",
    width: full ? "100%" : "auto",
    transition: "all 0.2s",
    opacity: disabled ? 0.5 : 1,
  };
  const variants = {
    primary: { background: theme.primary, color: "#fff", boxShadow: `0 6px 16px ${theme.primary}40` },
    secondary: { background: theme.elev, color: theme.text, border: `1px solid ${theme.border}` },
    ghost: { background: "transparent", color: theme.link },
    danger: { background: theme.bad, color: "#fff" },
  };
  // With an href it is a real link (e.g. tel:), styled the same.
  if (href) return <a href={href} style={{ ...base, textDecoration: "none", lineHeight: "normal", ...variants[variant], ...style }}>{icon}{children}</a>;
  return <button disabled={disabled} onClick={onClick} style={{ ...base, ...variants[variant], ...style }}>{icon}{children}</button>;
}

export function Input({ theme, label, icon, type = "text", value, onChange, placeholder, right }) {
  return (
    <label style={{ display: "block", marginBottom: 14 }}>
      {label && <div style={{ fontSize: 12, fontWeight: 600, color: theme.sub, marginBottom: 6, textTransform: "uppercase", letterSpacing: 0.5 }}>{label}</div>}
      <div style={{
        display: "flex", alignItems: "center", gap: 10,
        padding: "12px 14px",
        background: theme.elev,
        borderRadius: 12,
        border: `1.5px solid ${theme.border}`,
      }}>
        {icon && <span style={{ color: theme.sub, display: "flex" }}>{icon}</span>}
        <input
          type={type}
          value={value}
          onChange={(e) => onChange && onChange(e.target.value)}
          placeholder={placeholder}
          style={{
            flex: 1, border: "none", outline: "none",
            background: "transparent", color: theme.text,
            fontSize: 15, fontWeight: 500,
            minWidth: 0,
          }}
        />
        {right}
      </div>
    </label>
  );
}

export function ScreenHeader({ theme, title, onBack, right, subtitle, large = false }) {
  return (
    <div style={{
      padding: large ? "56px 20px 16px" : "60px 16px 12px",
      display: "flex", alignItems: "flex-end", gap: 12,
      background: theme.bg,
    }}>
      {onBack && (
        <button aria-label="Back" onClick={onBack} style={{
          width: 38, height: 38, borderRadius: 12, border: "none",
          background: theme.elev, color: theme.text, cursor: "pointer",
          display: "grid", placeItems: "center",
        }}><Icon name="arrow-left" size={20}/></button>
      )}
      <div style={{ flex: 1 }}>
        {subtitle && <div style={{ fontSize: 12, color: theme.sub, fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.6 }}>{subtitle}</div>}
        <div style={{ fontSize: large ? 28 : 20, fontWeight: 800, letterSpacing: -0.5 }}>{title}</div>
      </div>
      {right}
    </div>
  );
}

// Bottom tab bar
export function TabBar({ theme, active, onChange, t }) {
  const tabs = [
    { k: "home", l: t("tabHome"), i: "home" },
    { k: "map", l: t("tabMap"), i: "map" },
    { k: "facilities", l: t("tabFacilities"), i: "facilities" },
    { k: "directory", l: t("tabDirectory"), i: "people" },
    { k: "more", l: t("tabMore"), i: "more" },
  ];
  return (
    <div style={{
      position: "absolute", left: 0, right: 0, bottom: 0,
      paddingBottom: 24, paddingTop: 8,
      background: theme.dark
        ? "linear-gradient(to top, rgba(0,0,0,0.95) 60%, rgba(0,0,0,0))"
        : "linear-gradient(to top, rgba(255,255,255,0.96) 60%, rgba(255,255,255,0))",
      backdropFilter: "blur(20px)",
      WebkitBackdropFilter: "blur(20px)",
      borderTop: `0.5px solid ${theme.border}`,
      display: "flex", justifyContent: "space-around",
      zIndex: 50,
    }}>
      {tabs.map(tab => {
        const isActive = active === tab.k;
        return (
          <button key={tab.k} onClick={() => onChange(tab.k)} style={{
            background: "transparent", border: "none", cursor: "pointer",
            display: "flex", flexDirection: "column", alignItems: "center", gap: 3,
            color: isActive ? (theme.dark ? theme.accent : theme.primary) : theme.sub,
            padding: "6px 10px",
            fontSize: 10, fontWeight: 600,
          }}>
            <Icon name={tab.i} size={24} stroke={isActive ? 2.2 : 1.8}/>
            <span>{tab.l}</span>
          </button>
        );
      })}
    </div>
  );
}

// Status dot
export function StatusDot({ color, size = 8 }) {
  return <span style={{ display: "inline-block", width: size, height: size, borderRadius: "50%", background: color, boxShadow: `0 0 0 3px ${color}33` }}/>;
}

export function LangPicker({ lang, setLang, compact, theme }) {
  const langs = [{k:"en",l:"EN"},{k:"ms",l:"MS"},{k:"zh",l:"中"}];
  return (
    <div style={{
      display: "inline-flex", gap: 2, padding: 3,
      background: compact ? "rgba(255,255,255,0.2)" : theme.elev,
      borderRadius: 999,
      backdropFilter: compact ? "blur(10px)" : "none",
    }}>
      {langs.map(l => (
        <button key={l.k} onClick={() => setLang(l.k)} style={{
          padding: "5px 11px",
          borderRadius: 999,
          border: "none",
          fontSize: 12, fontWeight: 700,
          background: lang === l.k ? (compact ? "#fff" : theme.primary) : "transparent",
          color: lang === l.k ? (compact ? theme.primary : "#fff") : (compact ? "#fff" : theme.text),
          cursor: "pointer",
        }}>{l.l}</button>
      ))}
    </div>
  );
}

export function Switch({ theme, checked, onChange }) {
  return (
    <button type="button" role="switch" aria-checked={!!checked} onClick={(e) => { e.stopPropagation(); onChange(); }} style={{
      width: 44, height: 26, borderRadius: 999, padding: 2, border: "none",
      background: checked ? theme.primary : theme.border,
      cursor: "pointer", transition: "background 0.2s",
      display: "flex", alignItems: "center",
    }}>
      <span style={{
        width: 22, height: 22, borderRadius: "50%", background: "#fff",
        transform: `translateX(${checked ? 18 : 0}px)`,
        transition: "transform 0.2s",
        boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
      }}/>
    </button>
  );
}

export function Tag({ theme, icon, children }) {
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 4,
      padding: "3px 8px", borderRadius: 999,
      background: theme.elev, color: theme.sub,
      fontSize: 11, fontWeight: 600,
    }}><Icon name={icon} size={12}/> {children}</span>
  );
}

export function CrowdBar({ level, theme }) {
  const color = level < 0.4 ? theme.good : level < 0.75 ? theme.accent : theme.bad;
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
      <div style={{ width: 50, height: 5, borderRadius: 3, background: theme.border, overflow: "hidden" }}>
        <div style={{ width: `${level * 100}%`, height: "100%", background: color }}/>
      </div>
      <span style={{ fontSize: 10, fontWeight: 600, color: theme.sub }}>{Math.round(level * 100)}%</span>
    </div>
  );
}

// Sunway University / College logo placeholder (stylized, not the actual brand)
export function SunwayLogo({ theme, variant }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 7, opacity: 0.7 }}>
      <svg width="22" height="22" viewBox="0 0 32 32">
        <defs><linearGradient id={"sl-"+variant} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#D72638"/><stop offset="1" stopColor="#F59E0B"/></linearGradient></defs>
        <circle cx="16" cy="16" r="14" fill={`url(#sl-${variant})`}/>
        <path d="M10 12 q 6 -7 12 0 q -6 7 -12 0" fill="white" opacity="0.95"/>
        <circle cx="16" cy="12" r="2.5" fill="white"/>
      </svg>
      <div style={{ fontSize: 9, fontWeight: 700, color: theme.text, lineHeight: 1.1 }}>
        SUNWAY<br/>
        <span style={{ fontSize: 7, fontWeight: 600, color: theme.sub }}>{variant === "university" ? "UNIVERSITY" : "COLLEGE"}</span>
      </div>
    </div>
  );
}

// SunNav Navy — Home screen with tier card, pastel pills, photo cards, FAB, LIVE NOW

// Pastel status pill — mint/peach/coral instead of flat green/red dots
export function StatusPill({ kind, children }) {
  const kinds = {
    quiet:    { bg: "#D1FAE5", fg: "#047857", dot: "#10B981" },
    moderate: { bg: "#FFEAD5", fg: "#9A3412", dot: "#F97316" },
    busy:     { bg: "#FECACA", fg: "#991B1B", dot: "#DC2626" },
    available:{ bg: "#D1FAE5", fg: "#047857", dot: "#10B981" },
    occupied: { bg: "#FECACA", fg: "#991B1B", dot: "#DC2626" },
    fiber:    { bg: "#A7F3D0", fg: "#065F46", dot: "#10B981" },
    cooling:  { bg: "#BFDBFE", fg: "#1E40AF", dot: "#3B82F6" },
    open:     { bg: "#D1FAE5", fg: "#047857", dot: "#10B981" },
    seats:    { bg: "#E0E7FF", fg: "#3730A3", dot: "#6366F1" },
    livenow:  { bg: "#FFEAD5", fg: "#9A3412", dot: "#F97316" },
  };
  const s = kinds[kind] || kinds.quiet;
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 5,
      padding: "3px 9px", borderRadius: 999,
      background: s.bg, color: s.fg,
      fontSize: 11, fontWeight: 700, whiteSpace: "nowrap",
    }}>
      <span style={{ width: 6, height: 6, borderRadius: 3, background: s.dot }}/>
      {children}
    </span>
  );
}

// Photo placeholder — soft gradient + icon (no real photo asset)
export function PhotoPlaceholder({ kind, theme, w = 110, h = 100 }) {
  const palettes = {
    library:   { from: "#E0E7FF", to: "#C7D2FE", icon: "book", iconColor: "#4338CA" },
    studyhub:  { from: "#FFEAD5", to: "#FDBA74", icon: "users", iconColor: "#9A3412" },
    cafeteria: { from: "#FEE2E2", to: "#FECACA", icon: "coffee", iconColor: "#991B1B" },
    starbucks: { from: "#D1FAE5", to: "#A7F3D0", icon: "coffee", iconColor: "#065F46" },
    fresco:    { from: "#FCE7F3", to: "#FBCFE8", icon: "coffee", iconColor: "#9D174D" },
    foyer:     { from: "#E0F2FE", to: "#BAE6FD", icon: "compass", iconColor: "#075985" },
  };
  const p = palettes[kind] || palettes.foyer;
  return (
    <div style={{
      width: w, height: h, borderRadius: 12,
      background: `linear-gradient(135deg, ${p.from} 0%, ${p.to} 100%)`,
      flexShrink: 0, position: "relative", overflow: "hidden",
      display: "grid", placeItems: "center",
      border: `1px solid ${theme.border}`,
    }}>
      {/* abstract shapes for visual interest */}
      <div style={{ position: "absolute", top: -20, right: -20, width: 60, height: 60, borderRadius: "50%", background: "rgba(255,255,255,0.4)" }}/>
      <div style={{ position: "absolute", bottom: -15, left: -15, width: 40, height: 40, borderRadius: "50%", background: "rgba(255,255,255,0.25)" }}/>
      <div style={{ color: p.iconColor, opacity: 0.8 }}>
        <Icon name={p.icon} size={32}/>
      </div>
    </div>
  );
}
