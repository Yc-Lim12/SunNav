import React from "react";
import { Icon } from "../../components/Icon.jsx";
import { Card, ScreenHeader, SunwayLogo, Switch } from "../../components/ui.jsx";
import { pressable } from "../../lib/pressable.js";

// Module-level so React keeps their DOM (and the switch animation) between renders.
function Group({ theme, title, children }) {
  return (
    <div style={{ marginBottom: 20 }}>
      {title && <div style={{ fontSize: 11, fontWeight: 700, color: theme.sub, textTransform: "uppercase", letterSpacing: 0.6, marginBottom: 8, padding: "0 8px" }}>{title}</div>}
      <Card theme={theme} padding={0}>{children}</Card>
    </div>
  );
}
function Row({ theme, icon, label, right, onClick, color, danger }) {
  return (
    <div {...pressable(onClick)} style={{
      display: "flex", alignItems: "center", gap: 12, padding: "12px 14px",
      borderBottom: `1px solid ${theme.border}`,
      cursor: onClick ? "pointer" : "default",
      color: danger ? theme.bad : theme.text,
    }}>
      <div style={{ width: 32, height: 32, borderRadius: 9, background: color ? `${color}1F` : theme.elev, color: color || theme.sub, display: "grid", placeItems: "center" }}>
        <Icon name={icon} size={18}/>
      </div>
      <div style={{ flex: 1, fontSize: 14, fontWeight: 600 }}>{label}</div>
      {right || <Icon name="chevron-right" size={18}/>}
    </div>
  );
}

export function MoreScreen({ theme, t, user, goto, tweaks, setTweak, lang, onSignOut, unreadCount }) {
  return (
    <div style={{ position: "absolute", inset: 0, background: theme.bg, color: theme.text, overflow: "auto", paddingBottom: 100 }}>
      <ScreenHeader theme={theme} title={t("more")} large/>

      {/* Profile card */}
      <div style={{ padding: "0 16px 18px" }}>
        <div {...pressable(() => goto("profile"))} style={{
          background: `radial-gradient(circle at 106% -25%, ${theme.accent}40 0%, transparent 55%), ${theme.heroGrad}`,
          color: "#fff", padding: 16, borderRadius: 18,
          display: "flex", alignItems: "center", gap: 14,
          cursor: "pointer", position: "relative", overflow: "hidden",
        }}>
          <div style={{ width: 60, height: 60, borderRadius: 18, background: user.guest ? "rgba(255,255,255,0.2)" : (user.avatarColor ? `linear-gradient(135deg, ${user.avatarColor}, ${user.avatarColor}CC)` : "rgba(255,255,255,0.25)"), border: "2.5px solid rgba(255,255,255,0.65)", display: "grid", placeItems: "center", fontSize: 24, fontWeight: 800, color: "#fff", boxShadow: "0 4px 12px rgba(0,0,0,0.18)" }}>
            {user.guest ? "?" : user.name[0]}
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 18, fontWeight: 800 }}>{user.guest ? t("guest") : user.name}</div>
            <div style={{ fontSize: 12, opacity: 0.9, marginTop: 2 }}>{user.guest ? "Limited access" : `${user.sid} • ${user.program}`}</div>
            {!user.guest && tweaks.gamification && (
              <div style={{ display: "flex", gap: 12, marginTop: 8, fontSize: 12, fontWeight: 600 }}>
                <span><Icon name="sparkle" size={12}/> {user.points} pts</span>
                <span><Icon name="flame" size={12}/> 7 days</span>
              </div>
            )}
          </div>
          <Icon name="chevron-right" size={20}/>
        </div>
      </div>

      <div style={{ padding: "0 16px" }}>
        <Group theme={theme}>
          <Row theme={theme} icon="bell" label={t("notifications")} onClick={() => goto("notifications")} color={theme.link} right={
            unreadCount > 0 && <span style={{ background: theme.rose, color: "#fff", fontSize: 11, fontWeight: 700, padding: "2px 7px", borderRadius: 999 }}>{unreadCount}</span>
          }/>
          {tweaks.gamification && (
            <Row theme={theme} icon="gift" label={t("rewards")} onClick={() => goto("rewards")} color="#16A34A" right={
              !user.guest ? <span style={{ fontSize: 13, fontWeight: 700, color: theme.accent }}>{user.points} pts</span> : <Icon name="lock" size={16}/>
            }/>
          )}
          <Row theme={theme} icon="user" label={t("profile")} onClick={() => goto("profile")} color={theme.rose}/>
        </Group>

        <Group theme={theme} title={t("settings")}>
          <Row theme={theme} icon={tweaks.dark ? "moon" : "sun"} label={t("theme")} color={theme.accent} onClick={() => setTweak("dark", !tweaks.dark)} right={
            <Switch theme={theme} checked={tweaks.dark} onChange={() => setTweak("dark", !tweaks.dark)}/>
          }/>
          <Row theme={theme} icon="globe" label={t("language")} color="#0EA5E9" onClick={() => goto("language")} right={
            <div style={{ display: "flex", alignItems: "center", gap: 6, color: theme.sub, fontSize: 12, fontWeight: 700 }}>
              {lang === "ms" ? "Bahasa Melayu" : lang === "zh" ? "中文" : "English"}
              <Icon name="chevron-right" size={16}/>
            </div>
          }/>
          <Row theme={theme} icon="eye" label={t("cbMode")} color="#7C3AED" onClick={() => setTweak("cbMode", !tweaks.cbMode)} right={
            <Switch theme={theme} checked={tweaks.cbMode} onChange={() => setTweak("cbMode", !tweaks.cbMode)}/>
          }/>
        </Group>

        <Group theme={theme}>
          <Row theme={theme} icon="phone" label={t("emergency")} color={theme.bad} onClick={() => goto("emergency")}/>
          <Row theme={theme} icon="help" label={t("faq")} color="#0EA5E9" onClick={() => goto("faq")}/>
          <Row theme={theme} icon="message" label={t("feedback")} color="#10B981" onClick={() => goto("feedback")}/>
          <Row theme={theme} icon="info" label={t("aboutUs")} color="#A78BFA" onClick={() => goto("about")}/>
        </Group>

        {!user.guest && (
          <Group theme={theme}>
            <Row theme={theme} icon="logout" label={t("signOut")} danger color={theme.bad} onClick={onSignOut} right={null}/>
          </Group>
        )}

        {/* Footer: Sunway logos + copyright */}
        <div style={{ padding: "20px 8px 24px", textAlign: "center" }}>
          <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 18, marginBottom: 14 }}>
            <SunwayLogo theme={theme} variant="university"/>
            <div style={{ width: 1, height: 28, background: theme.border }}/>
            <SunwayLogo theme={theme} variant="college"/>
          </div>
          <div style={{ fontSize: 11, color: theme.sub, fontWeight: 500 }}>{t("copyright")}</div>
          <div style={{ fontSize: 10, color: theme.sub, marginTop: 4 }}>SunNav {t("version")} 1.0.0 (Build 240a)</div>
        </div>
      </div>
    </div>
  );
}
