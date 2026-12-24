import React from "react";
import { Icon } from "../../components/Icon.jsx";
import { PhotoPlaceholder, StatusPill } from "../../components/ui.jsx";
import { pressable } from "../../lib/pressable.js";

export function HomeScreenNavy({ theme, t, user, tweaks, goto, addPoints, hasUnread }) {
  const isGuest = user.guest;

  // Tier system
  const tiers = [
    { name: "Bronze",   min: 0,    next: 200,  color: "#64748B" },
    { name: "Classic",  min: 200,  next: 800,  color: "#0F2849" },
    { name: "Premium",  min: 800,  next: 2000, color: "#7C3AED" },
    { name: "Elite",    min: 2000, next: null, color: "#0D9488" },
  ];
  const pts = user.points;
  const tier = tiers.findLast ? tiers.findLast(t => pts >= t.min) : [...tiers].reverse().find(t => pts >= t.min);
  const nextTier = tiers.find(t => t.min > pts);
  const progress = nextTier ? (pts - tier.min) / (nextTier.min - tier.min) : 1;
  const ptsToNext = nextTier ? nextTier.min - pts : 0;

  const liveSpaces = [
    { id: "lib", photo: "library", name: "Main Library", floor: "Ground Floor · Quiet Zone", pill: "quiet", pillLabel: "QUIET", tags: ["available","cooling"] },
    { id: "hub", photo: "studyhub", name: "Student Hub", floor: "Lower Ground · Social Zone", pill: "moderate", pillLabel: "MODERATE", tags: ["seats","open"] },
    { id: "caf", photo: "cafeteria", name: "Cafeteria", floor: "Ground Floor · Social Zone", pill: "busy", pillLabel: "BUSY", tags: ["fiber"] },
  ];

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "auto", paddingBottom: 100, background: theme.bg, color: theme.text }}>
      {/* Top bar */}
      <div style={{ padding: "56px 20px 8px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <button aria-label={t("profile")} onClick={() => goto("profile")} style={{
            width: 38, height: 38, borderRadius: "50%",
            background: user.avatarColor && !isGuest
              ? `linear-gradient(135deg, ${user.avatarColor}, ${user.avatarColor}AA)`
              : theme.heroGrad,
            border: `2px solid ${theme.surface}`, boxShadow: `0 0 0 1px ${theme.border}`,
            color: "#fff", fontSize: 14, fontWeight: 800, cursor: "pointer",
            display: "grid", placeItems: "center",
          }}>{isGuest ? "?" : user.name[0]}</button>
          <div style={{ fontSize: 22, fontWeight: 800, letterSpacing: -0.5, color: theme.text }}>SunNav</div>
        </div>
        <button aria-label={t("notifications")} onClick={() => goto("notifications")} style={{
          width: 38, height: 38, borderRadius: 12, border: "none",
          background: "transparent", color: theme.text, cursor: "pointer",
          display: "grid", placeItems: "center", position: "relative",
        }}>
          <Icon name="bell" size={22}/>
          {hasUnread && <span style={{ position: "absolute", top: 7, right: 7, width: 8, height: 8, borderRadius: 4, background: theme.accent, border: `2px solid ${theme.bg}` }}/>}
        </button>
      </div>

      {/* Tier card */}
      {tweaks.gamification && !isGuest && (
        <div style={{ padding: "12px 20px 0" }}>
          <div {...pressable(() => goto("rewards"))} style={{
            background: `linear-gradient(135deg, ${theme.primary} 0%, ${theme.primaryDeep} 100%)`,
            color: "#fff", borderRadius: 18, padding: "16px 18px",
            position: "relative", overflow: "hidden", cursor: "pointer",
            boxShadow: `0 8px 24px ${theme.primary}26`,
          }}>
            <div style={{ position: "absolute", top: -40, right: -40, width: 140, height: 140, borderRadius: "50%", background: `radial-gradient(circle, ${theme.accent}55 0%, transparent 70%)` }}/>
            <div style={{ position: "relative" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div>
                  <div style={{ fontSize: 10, fontWeight: 800, letterSpacing: 1.5, opacity: 0.7 }}>{tier.name.toUpperCase()} TIER</div>
                  <div style={{ display: "flex", alignItems: "baseline", gap: 6, marginTop: 4 }}>
                    <div style={{ fontSize: 30, fontWeight: 800, letterSpacing: -1, lineHeight: 1 }}>{pts.toLocaleString()}</div>
                    <div style={{ fontSize: 12, opacity: 0.7, fontWeight: 600 }}>{t("points")}</div>
                  </div>
                </div>
                <Icon name="chevron-right" size={20}/>
              </div>
              {nextTier && (
                <>
                  <div style={{ marginTop: 12, height: 6, borderRadius: 3, background: "rgba(255,255,255,0.15)", overflow: "hidden" }}>
                    <div style={{ height: "100%", width: `${Math.max(8, progress * 100)}%`, background: theme.accent, borderRadius: 3, transition: "width 0.5s" }}/>
                  </div>
                  <div style={{ marginTop: 6, fontSize: 11, opacity: 0.75 }}>{ptsToNext} pts to {nextTier.name}</div>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Guest tier alternative */}
      {isGuest && (
        <div style={{ padding: "10px 20px 0" }}>
          <div {...pressable(() => goto("login"))} style={{
            background: `linear-gradient(135deg, ${theme.primary} 0%, ${theme.primaryDeep} 100%)`,
            color: "#fff", borderRadius: 18, padding: "20px",
            display: "flex", alignItems: "center", gap: 14, cursor: "pointer",
          }}>
            <Icon name="lock" size={28}/>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 15, fontWeight: 800 }}>{t("guestLocked")}</div>
              <div style={{ fontSize: 12, opacity: 0.85, marginTop: 2 }}>Sign in with Student ID</div>
            </div>
            <Icon name="chevron-right" size={20}/>
          </div>
        </div>
      )}

      {/* Quick Actions */}
      <div style={{ padding: "22px 20px 0" }}>
        <div style={{ fontSize: 15, fontWeight: 800, marginBottom: 10, color: theme.text, letterSpacing: -0.2 }}>{t("quickActions")}</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
          <QACardCompact theme={theme} icon="seat" iconBg="#DBEAFE" iconColor="#1E40AF" title={t("qaSeat")} onClick={() => goto("seatfinder")}/>
          <QACardCompact theme={theme} icon="users" iconBg="#FFEAD5" iconColor="#9A3412" title={t("qaFriend")} onClick={() => goto("friends")}/>
          <QACardCompact theme={theme} icon="facilities" iconBg="#F1F5F9" iconColor={theme.primary} title={t("facilities")} onClick={() => goto("facilities")}/>
        </div>
      </div>

      {/* Live Campus Status */}
      <div style={{ padding: "22px 20px 0" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
          <div style={{ fontSize: 15, fontWeight: 800, color: theme.text, letterSpacing: -0.2 }}>Live Campus Status</div>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 5,
            padding: "4px 9px", borderRadius: 999,
            background: "#FFEAD5", color: "#9A3412",
            fontSize: 10, fontWeight: 800, letterSpacing: 0.5,
          }}>
            <span className="livedot" style={{ width: 6, height: 6, borderRadius: 3, background: "#F97316" }}/>
            LIVE NOW
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {liveSpaces.map(s => (
            <div key={s.id} {...pressable(() => goto("seatfinder"))} style={{
              background: theme.surface, borderRadius: 16, padding: 12,
              border: `1px solid ${theme.border}`, cursor: "pointer",
              display: "flex", gap: 12, alignItems: "center",
            }}>
              <PhotoPlaceholder theme={theme} kind={s.photo} w={72} h={72}/>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
                  <div style={{ fontSize: 15, fontWeight: 800, color: theme.text, lineHeight: 1.2, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{s.name}</div>
                  <StatusPill kind={s.pill}>{s.pillLabel}</StatusPill>
                </div>
                <div style={{ fontSize: 11, color: theme.sub, marginTop: 4 }}>{s.floor}</div>
                <div style={{ display: "flex", gap: 4, marginTop: 8, flexWrap: "wrap" }}>
                  {s.tags.includes("fiber") && <StatusPill kind="fiber"><Icon name="wifi" size={10}/>Fiber</StatusPill>}
                  {s.tags.includes("available") && <StatusPill kind="available"><Icon name="seat" size={10}/>Available</StatusPill>}
                  {s.tags.includes("cooling") && <StatusPill kind="cooling"><Icon name="snow" size={10}/>Cooling</StatusPill>}
                  {s.tags.includes("open") && <StatusPill kind="open"><Icon name="door" size={10}/>Open</StatusPill>}
                  {s.tags.includes("seats") && <StatusPill kind="seats"><Icon name="users" size={10}/>12 seats</StatusPill>}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Orange FAB — quick report */}
      <button onClick={() => addPoints && addPoints(5)} style={{
        position: "absolute", right: 18, bottom: 100, zIndex: 30,
        width: 54, height: 54, borderRadius: "50%",
        background: theme.accent, color: "#fff", border: "none",
        display: "grid", placeItems: "center", cursor: "pointer",
        boxShadow: `0 8px 24px ${theme.accent}66, 0 4px 8px rgba(0,0,0,0.1)`,
      }}>
        <div style={{ position: "relative" }}>
          <Icon name="locate" size={24}/>
          <span style={{ position: "absolute", top: -4, right: -6, width: 14, height: 14, borderRadius: 7, background: "#fff", color: theme.accent, fontSize: 11, fontWeight: 900, display: "grid", placeItems: "center" }}>+</span>
        </div>
      </button>

      <style>{`
        @keyframes livePulse { 0%,100% { opacity: 1 } 50% { opacity: 0.4 } }
        .livedot { animation: livePulse 1.5s ease-in-out infinite; }
      `}</style>
    </div>
  );
}

export function QACardCompact({ theme, icon, iconBg, iconColor, title, onClick }) {
  return (
    <div {...pressable(onClick)} style={{
      background: theme.surface, padding: "12px 8px", borderRadius: 14,
      border: `1px solid ${theme.border}`, cursor: "pointer",
      display: "flex", flexDirection: "column", alignItems: "center", gap: 8, textAlign: "center",
    }}>
      <div style={{ width: 38, height: 38, borderRadius: 11, background: iconBg, color: iconColor, display: "grid", placeItems: "center" }}>
        <Icon name={icon} size={20}/>
      </div>
      <div style={{ fontSize: 11, fontWeight: 700, color: theme.text, lineHeight: 1.2 }}>{title}</div>
    </div>
  );
}
