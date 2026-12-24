import React from "react";
import { Icon } from "../../components/Icon.jsx";
import { Btn, Card, Input, ScreenHeader, Switch } from "../../components/ui.jsx";

// ---- FRIEND RADAR ----
export function FriendRadarScreen({ theme, t, goto, user }) {
  const [sharing, setSharing] = React.useState(true);
  const [friends, setFriends] = React.useState([
    { name: "Liong Wei Ling", loc: "Library L2", dist: 60, angle: 30, color: "#60A5FA", online: true },
    { name: "Danny Lim", loc: "Fresco Cafe", dist: 150, angle: 130, color: "#EC4899", online: true },
    { name: "Ngan Ming En", loc: "Foyer", dist: 100, angle: 230, color: "#A78BFA", online: true },
    { name: "Yio Ly Ern", loc: "Cafeteria", dist: 200, angle: 320, color: "#F59E0B", online: false },
  ]);
  const [showAdd, setShowAdd] = React.useState(false);
  const [friendIdInput, setFriendIdInput] = React.useState("");
  const [copied, setCopied] = React.useState(false);
  const [confirmRemove, setConfirmRemove] = React.useState(null);

  const visibleFriends = friends.filter(f => f.angle !== undefined);

  function sendRequest() {
    const id = friendIdInput.trim();
    if (!id) return;
    setFriends(prev => [...prev, { name: id, pending: true, color: theme.sub }]);
    setFriendIdInput("");
  }

  function copyMyCode() {
    const code = user?.sid || "—";
    if (navigator.clipboard) navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  function removeFriend(name) {
    setFriends(prev => prev.filter(f => f.name !== name));
  }

  return (
    <div style={{ position: "absolute", inset: 0, background: theme.bg, color: theme.text, overflow: "auto", paddingBottom: 100 }}>
      <ScreenHeader theme={theme} onBack={() => goto("home")} title={t("friendRadar")} subtitle={sharing ? t("sharingOn") : t("sharingOff")} right={
        <Switch theme={theme} checked={sharing} onChange={() => setSharing(!sharing)}/>
      }/>

      {!sharing && (
        <div style={{ margin: "16px", padding: "24px 18px", textAlign: "center", background: theme.surface, borderRadius: 16, border: `1px solid ${theme.border}` }}>
          <div style={{ width: 52, height: 52, borderRadius: "50%", background: theme.elev, display: "grid", placeItems: "center", margin: "0 auto 12px", color: theme.sub }}>
            <Icon name="eye" size={24}/>
          </div>
          <div style={{ fontSize: 15, fontWeight: 800, marginBottom: 6 }}>{t("sharingOffTitle")}</div>
          <div style={{ fontSize: 13, color: theme.sub, lineHeight: 1.5 }}>{t("sharingOffBody")}</div>
        </div>
      )}

      {/* Radar */}
      {sharing && <div style={{ display: "flex", justifyContent: "center", padding: "10px 20px 20px" }}>
        <div style={{ position: "relative", width: 300, height: 300 }}>
          {/* Concentric rings */}
          {[150, 110, 70, 30].map((r, i) => (
            <div key={r} style={{
              position: "absolute", left: 150 - r, top: 150 - r, width: r * 2, height: r * 2,
              borderRadius: "50%",
              border: `1px dashed ${theme.border}`,
              opacity: 1 - i * 0.15,
            }}/>
          ))}
          {/* Sweep */}
          <div style={{
            position: "absolute", left: 0, top: 0, width: 300, height: 300,
            background: `conic-gradient(from 0deg, transparent 0deg, ${theme.primary}55 30deg, transparent 60deg)`,
            borderRadius: "50%",
            animation: "radarSweep 4s linear infinite",
            mixBlendMode: theme.dark ? "screen" : "multiply",
          }}/>
          {/* Compass labels */}
          {[["N",-2,150,0],["E",150,-2,90],["S",-2,-150,180],["W",-150,-2,270]].map(([l,x,y,a]) => (
            <div key={l} style={{
              position: "absolute", left: 150 + x - 8, top: 150 + y - 8,
              transform: `rotate(${0}deg)`,
              width: 20, fontSize: 11, fontWeight: 800, color: theme.sub, textAlign: "center",
            }}>{l}</div>
          ))}
          {/* Center — you */}
          <div style={{
            position: "absolute", left: 150 - 16, top: 150 - 16, width: 32, height: 32, borderRadius: "50%",
            background: user?.avatarColor ? `linear-gradient(135deg, ${user.avatarColor}, ${user.avatarColor}CC)` : theme.accent,
            color: "#fff", display: "grid", placeItems: "center", fontSize: 12, fontWeight: 800,
            border: "3px solid #fff",
            boxShadow: `0 0 0 4px ${(user?.avatarColor || theme.accent)}33`,
            zIndex: 5,
          }}>{user?.name?.[0] || "Y"}</div>

          {/* Friend dots */}
          {visibleFriends.map(f => {
            const dist = (f.dist / 200) * 140;
            const rad = (f.angle * Math.PI) / 180;
            const x = 150 + Math.cos(rad) * dist;
            const y = 150 - Math.sin(rad) * dist;
            return (
              <div key={f.name} style={{
                position: "absolute", left: x - 22, top: y - 22,
                width: 44, height: 44, borderRadius: "50%",
                background: f.color, border: "3px solid #fff",
                display: "grid", placeItems: "center",
                color: "#fff", fontSize: 13, fontWeight: 800,
                boxShadow: `0 4px 12px ${f.color}55`,
                animation: "friendPulse 2.5s ease-in-out infinite",
              }}>{f.name[0]}
                <div style={{
                  position: "absolute", top: 48, left: "50%", transform: "translateX(-50%)",
                  background: theme.surface, color: theme.text,
                  padding: "3px 7px", borderRadius: 6, fontSize: 10, fontWeight: 700, whiteSpace: "nowrap",
                  border: `1px solid ${theme.border}`,
                }}>{f.name.split(" ")[0]}</div>
              </div>
            );
          })}
        </div>
      </div>}

      {/* Friend list */}
      <div style={{ padding: "0 16px" }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: theme.sub, textTransform: "uppercase", letterSpacing: 0.6, marginBottom: 10, padding: "0 4px", display: "flex", justifyContent: "space-between" }}>
          <span>Friends ({friends.length})</span>
          <button onClick={() => setShowAdd(true)} style={{ background: "transparent", border: "none", color: theme.link, fontSize: 12, fontWeight: 700, cursor: "pointer" }}>{t("invite")}</button>
        </div>
        <Card theme={theme} padding={0}>
          {friends.map((f, i) => (
            <div key={f.name} style={{
              display: "flex", alignItems: "center", gap: 12, padding: "12px 14px",
              borderBottom: i < friends.length - 1 ? `1px solid ${theme.border}` : "none",
              opacity: f.pending ? 0.6 : 1,
            }}>
              <div style={{
                width: 40, height: 40, borderRadius: "50%", background: f.color,
                display: "grid", placeItems: "center", color: "#fff", fontWeight: 700,
                position: "relative",
              }}>{f.name[0]}
                {!f.pending && <span style={{ position: "absolute", bottom: -2, right: -2, width: 12, height: 12, borderRadius: "50%", background: f.online ? theme.good : theme.sub, border: "2px solid " + theme.surface }}/>}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: 14 }}>{f.name}</div>
                <div style={{ fontSize: 12, color: theme.sub }}>{f.pending ? t("requestSent") : `${f.loc} • ${f.dist}m`}</div>
              </div>
              {!f.pending && sharing && (
                <button onClick={() => goto("map")} style={{
                  background: theme.elev, border: `1px solid ${theme.border}`,
                  padding: "6px 10px", borderRadius: 10, color: theme.text,
                  fontSize: 12, fontWeight: 700, cursor: "pointer",
                }}>{t("meetHere")}</button>
              )}
              <button onClick={() => setConfirmRemove(f)} style={{
                background: "transparent", border: "none", color: theme.sub,
                width: 28, height: 28, display: "grid", placeItems: "center",
                borderRadius: "50%", cursor: "pointer", flexShrink: 0,
              }}>
                <Icon name="close" size={16}/>
              </button>
            </div>
          ))}
          {friends.length === 0 && (
            <div style={{ padding: "24px 14px", textAlign: "center", fontSize: 13, color: theme.sub }}>{t("noFriendsYet")}</div>
          )}
        </Card>
      </div>

      {/* Add Friend sheet */}
      {showAdd && (
        <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.55)", zIndex: 150, display: "flex", alignItems: "flex-end", animation: "frFadeIn 0.2s ease" }}
             onClick={() => setShowAdd(false)}>
          <div onClick={(e) => e.stopPropagation()} style={{
            background: theme.surface, color: theme.text,
            width: "100%",
            borderTopLeftRadius: 28, borderTopRightRadius: 28,
            padding: "14px 20px 32px",
            maxHeight: "85%", overflowY: "auto",
            animation: "frSlideUp 0.28s cubic-bezier(0.32,0.72,0,1)",
          }}>
            <div style={{ width: 40, height: 5, borderRadius: 3, background: theme.border, margin: "0 auto 14px" }}/>
            <div style={{ fontSize: 17, fontWeight: 800, marginBottom: 18, textAlign: "center" }}>{t("addFriendTitle")}</div>

            <div style={{ fontSize: 11, fontWeight: 700, color: theme.sub, textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 8 }}>{t("yourFriendCode")}</div>
            <div style={{ background: theme.elev, borderRadius: 14, border: `1px solid ${theme.border}`, padding: 14, marginBottom: 6, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
              <div>
                <div style={{ fontSize: 18, fontWeight: 800, letterSpacing: 1 }}>{user?.sid || "—"}</div>
              </div>
              <button onClick={copyMyCode} style={{
                background: copied ? theme.good : theme.primary, border: "none", color: "#fff",
                padding: "8px 14px", borderRadius: 10, fontSize: 12, fontWeight: 700, cursor: "pointer",
              }}>{copied ? t("copiedCode") : t("copyCode")}</button>
            </div>
            <div style={{ fontSize: 11, color: theme.sub, lineHeight: 1.5, marginBottom: 20 }}>{t("yourFriendCodeSub")}</div>

            <div style={{ fontSize: 11, fontWeight: 700, color: theme.sub, textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 8 }}>{t("addFriendTitle")}</div>
            <Input theme={theme} icon={<Icon name="user" size={18}/>} placeholder={t("enterFriendCode")} value={friendIdInput} onChange={setFriendIdInput}/>
            <Btn theme={theme} full disabled={!friendIdInput.trim()} onClick={sendRequest} style={{ marginTop: 14 }} icon={<Icon name="send" size={16}/>}>{t("sendRequest")}</Btn>
          </div>
          <style>{`
            @keyframes frSlideUp { from { transform: translateY(100%) } to { transform: translateY(0) } }
            @keyframes frFadeIn { from { opacity: 0 } to { opacity: 1 } }
          `}</style>
        </div>
      )}

      {/* Remove Friend confirmation */}
      {confirmRemove && (
        <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.55)", zIndex: 160, display: "flex", alignItems: "center", justifyContent: "center", padding: 24, animation: "rfFadeIn 0.2s ease" }}
             onClick={() => setConfirmRemove(null)}>
          <div onClick={(e) => e.stopPropagation()} style={{
            background: theme.surface, color: theme.text,
            width: "100%", maxWidth: 320,
            borderRadius: 20,
            padding: "22px 20px",
            textAlign: "center",
            animation: "rfPop 0.2s cubic-bezier(0.32,0.72,0,1)",
          }}>
            <div style={{
              width: 48, height: 48, borderRadius: "50%", background: theme.elev,
              display: "grid", placeItems: "center", margin: "0 auto 12px", color: theme.bad,
            }}>
              <Icon name="users" size={22}/>
            </div>
            <div style={{ fontSize: 16, fontWeight: 800, marginBottom: 8 }}>{t("removeFriendTitle")}</div>
            <div style={{ fontSize: 13, color: theme.sub, lineHeight: 1.5, marginBottom: 20 }}>{t("removeFriendBody").replace("{name}", confirmRemove.name)}</div>
            <div style={{ display: "flex", gap: 10 }}>
              <button onClick={() => setConfirmRemove(null)} style={{
                flex: 1, background: theme.elev, border: `1px solid ${theme.border}`, color: theme.text,
                padding: "12px 0", borderRadius: 12, fontSize: 14, fontWeight: 700, cursor: "pointer",
              }}>{t("cancel")}</button>
              <button onClick={() => { removeFriend(confirmRemove.name); setConfirmRemove(null); }} style={{
                flex: 1, background: theme.bad, border: "none", color: "#fff",
                padding: "12px 0", borderRadius: 12, fontSize: 14, fontWeight: 700, cursor: "pointer",
              }}>{t("removeFriendConfirm")}</button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes radarSweep { from { transform: rotate(0deg) } to { transform: rotate(360deg) } }
        @keyframes friendPulse { 0%,100% { transform: scale(1) } 50% { transform: scale(1.06) } }
        @keyframes rfFadeIn { from { opacity: 0 } to { opacity: 1 } }
        @keyframes rfPop { from { transform: scale(0.9); opacity: 0 } to { transform: scale(1); opacity: 1 } }
      `}</style>
    </div>
  );
}
