import React from "react";
import { Icon } from "../../components/Icon.jsx";
import { Btn, Card, ScreenHeader } from "../../components/ui.jsx";
import { useToast } from "../../hooks/useToast.js";
import { pressable } from "../../lib/pressable.js";

// ---- PROFILE ----
export function ProfileScreen({ theme, t, user, goto, tweaks, dispatch }) {
  const variant = tweaks.profileVariant || "gamified";
  const isGuest = user.guest;
  const [editOpen, setEditOpen] = React.useState(false);
  const [toast, showToast] = useToast(2200);
  const [achInfo, setAchInfo] = React.useState(null);

  function handleSave(updated) {
    dispatch({ type: "updateAvatar", ...updated });
    setEditOpen(false);
    showToast(t("profileSaved"));
  }

  if (isGuest) {
    return (
      <div style={{ position: "absolute", inset: 0, background: theme.bg, color: theme.text, overflow: "auto", paddingBottom: 100 }}>
        <ScreenHeader theme={theme} title={t("profile")} onBack={() => goto("more")}/>
        <div style={{ padding: 40, textAlign: "center" }}>
          <div style={{
            width: 90, height: 90, borderRadius: 28,
            background: theme.heroGrad,
            margin: "0 auto 20px", display: "grid", placeItems: "center", color: "#fff",
          }}><Icon name="lock" size={42}/></div>
          <div style={{ fontSize: 20, fontWeight: 800, textWrap: "balance" }}>{t("guestLocked")}</div>
          <div style={{ fontSize: 14, color: theme.sub, marginTop: 8, lineHeight: 1.5, textWrap: "pretty", maxWidth: 260, margin: "8px auto 24px" }}>{t("guestLockedSub")}</div>
          <Btn theme={theme} full onClick={() => goto("login")}>{t("signIn")}</Btn>
        </div>
      </div>
    );
  }

  return (
    <div style={{ position: "absolute", inset: 0, background: theme.bg, color: theme.text, overflow: "auto", paddingBottom: 100 }}>
      <div style={{
        background: variant === "gamified"
          ? `radial-gradient(circle at 100% -10%, ${theme.accent}42 0%, transparent 50%), ${theme.heroGrad}`
          : theme.surface,
        color: variant === "gamified" ? "#fff" : theme.text,
        padding: "50px 20px 20px",
        borderBottom: variant === "gamified" ? "none" : `1px solid ${theme.border}`,
      }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <button onClick={() => goto("more")} style={{
            width: 38, height: 38, borderRadius: 12, border: "none",
            background: variant === "gamified" ? "rgba(255,255,255,0.2)" : theme.elev,
            color: variant === "gamified" ? "#fff" : theme.text, cursor: "pointer",
            display: "grid", placeItems: "center",
          }}><Icon name="arrow-left" size={20}/></button>
          <button onClick={() => setEditOpen(true)} style={{
            width: 38, height: 38, borderRadius: 12, border: "none",
            background: variant === "gamified" ? "rgba(255,255,255,0.2)" : theme.elev,
            color: variant === "gamified" ? "#fff" : theme.text, cursor: "pointer",
            display: "grid", placeItems: "center",
          }}><Icon name="edit" size={18}/></button>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 18 }}>
          <div style={{
            width: 82, height: 82, borderRadius: 24,
            background: user.avatarColor
              ? `linear-gradient(135deg, ${user.avatarColor}, ${user.avatarColor}CC)`
              : (variant === "gamified" ? "rgba(255,255,255,0.25)" : theme.heroGrad),
            border: variant === "gamified" ? "3px solid rgba(255,255,255,0.5)" : `3px solid ${theme.surface}`,
            boxShadow: variant === "gamified" ? "none" : "0 6px 18px rgba(0,0,0,0.16)",
            display: "grid", placeItems: "center", fontSize: 32, fontWeight: 800, color: "#fff",
          }}>{user.name[0]}</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 22, fontWeight: 800, letterSpacing: -0.5 }}>{user.name}</div>
            <div style={{ fontSize: 13, opacity: 0.9, marginTop: 4 }}>{user.program}</div>
            <div style={{ fontSize: 12, opacity: 0.75, marginTop: 2 }}>{user.sid} • {user.year}</div>
          </div>
        </div>
        {tweaks.gamification && (
          <div style={{
            marginTop: 18, padding: 14, borderRadius: 16,
            background: variant === "gamified" ? "rgba(255,255,255,0.18)" : theme.elev,
            backdropFilter: variant === "gamified" ? "blur(14px)" : "none",
            display: "flex", justifyContent: "space-around", textAlign: "center",
          }}>
            <ProfileStat label={t("points")} value={user.points} icon="sparkle" big/>
            <div style={{ width: 1, background: variant === "gamified" ? "rgba(255,255,255,0.3)" : theme.border }}/>
            <ProfileStat label={t("streakLabel")} value="7" icon="flame" big/>
            <div style={{ width: 1, background: variant === "gamified" ? "rgba(255,255,255,0.3)" : theme.border }}/>
            <ProfileStat label={t("rankLabel")} value="#42" icon="trophy" big/>
          </div>
        )}
      </div>

      {/* Achievements */}
      {tweaks.gamification && (
        <div style={{ padding: "20px 16px 0" }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: theme.sub, textTransform: "uppercase", letterSpacing: 0.6, marginBottom: 10, padding: "0 4px" }}>{t("achievementsTitle")}</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10 }}>
            {[
              { i: "compass", c: "#0EA5E9", n: t("ach1Name"), desc: t("ach1Desc") },
              { i: "seat", c: "#16A34A", n: t("ach2Name"), desc: t("ach2Desc") },
              { i: "flame", c: theme.accent, n: t("ach3Name"), desc: t("ach3Desc") },
              { i: "users", c: "#A78BFA", n: t("ach4Name"), desc: t("ach4Desc") },
              { i: "star", c: theme.link, n: t("ach5Name"), locked: false, desc: t("ach5Desc") },
              { i: "trophy", c: "#94A3B8", n: t("ach6Name"), locked: true, desc: t("ach6Desc") },
              { i: "heart", c: "#94A3B8", n: t("ach7Name"), locked: true, desc: t("ach7Desc") },
              { i: "shield", c: "#94A3B8", n: t("ach8Name"), locked: true, desc: t("ach8Desc") },
            ].map((a,i) => (
              <div key={i} {...pressable(() => setAchInfo(a))} style={{
                aspectRatio: "1", borderRadius: 14,
                background: a.locked ? theme.elev : `${a.c}1F`,
                color: a.locked ? theme.sub : a.c,
                display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 4,
                opacity: a.locked ? 0.45 : 1, border: `1px solid ${theme.border}`,
                cursor: "pointer",
              }}>
                <Icon name={a.i} size={22}/>
                <div style={{ fontSize: 9, fontWeight: 700, color: theme.text }}>{a.n}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Recent activity */}
      <div style={{ padding: "20px 16px 0" }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: theme.sub, textTransform: "uppercase", letterSpacing: 0.6, marginBottom: 10, padding: "0 4px" }}>{t("recentActivityTitle")}</div>
        <Card theme={theme} padding={0}>
          {[
            { i: "compass", c: theme.link, t: t("act1Title"), s: t("act1Sub") },
            { i: "seat", c: theme.good, t: t("act2Title"), s: t("act2Sub") },
            { i: "qr", c: theme.accent, t: t("act3Title"), s: t("act3Sub") },
            { i: "users", c: theme.rose, t: t("act4Title"), s: t("act4Sub") },
          ].map((a,i,arr) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 14px", borderBottom: i < arr.length-1 ? `1px solid ${theme.border}` : "none" }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: `${a.c}1F`, color: a.c, display: "grid", placeItems: "center" }}><Icon name={a.i} size={16}/></div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 600 }}>{a.t}</div>
                <div style={{ fontSize: 12, color: theme.sub, marginTop: 1 }}>{a.s}</div>
              </div>
            </div>
          ))}
        </Card>
      </div>

      {/* Variant switcher tip */}
      <div style={{ padding: "16px 16px 0", textAlign: "center", fontSize: 11, color: theme.sub }}>
        {t("profileVariantTip")}
      </div>

      {editOpen && <EditProfileSheet theme={theme} t={t} user={user} onCancel={() => setEditOpen(false)} onSave={handleSave}/>}
      {toast && (
        <div style={{
          position: "absolute", left: "50%", bottom: 110, transform: "translateX(-50%)",
          background: theme.good, color: "#fff",
          padding: "10px 18px", borderRadius: 999,
          fontSize: 13, fontWeight: 700,
          boxShadow: "0 8px 24px rgba(0,0,0,0.2)",
          zIndex: 200,
          display: "flex", alignItems: "center", gap: 8,
          animation: "toastIn 0.3s ease-out",
        }}>
          <Icon name="check" size={16}/> {toast}
        </div>
      )}

      {/* Achievement detail sheet */}
      {achInfo && (
        <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.55)", zIndex: 150, display: "flex", alignItems: "flex-end", animation: "achFadeIn 0.2s ease" }}
             onClick={() => setAchInfo(null)}>
          <div onClick={(e) => e.stopPropagation()} style={{
            background: theme.surface, color: theme.text,
            width: "100%",
            borderTopLeftRadius: 28, borderTopRightRadius: 28,
            padding: "14px 20px 32px",
            textAlign: "center",
            animation: "achSlideUp 0.28s cubic-bezier(0.32,0.72,0,1)",
          }}>
            <div style={{ width: 40, height: 5, borderRadius: 3, background: theme.border, margin: "0 auto 18px" }}/>
            <div style={{
              width: 64, height: 64, borderRadius: 18, margin: "0 auto 14px",
              background: achInfo.locked ? theme.elev : `${achInfo.c}1F`,
              color: achInfo.locked ? theme.sub : achInfo.c,
              display: "grid", placeItems: "center",
            }}><Icon name={achInfo.i} size={30}/></div>
            <div style={{ fontSize: 17, fontWeight: 800 }}>{achInfo.n}</div>
            <div style={{
              display: "inline-flex", alignItems: "center", gap: 5, marginTop: 6,
              padding: "3px 10px", borderRadius: 999, fontSize: 11, fontWeight: 700,
              background: achInfo.locked ? theme.elev : `${theme.good}1F`,
              color: achInfo.locked ? theme.sub : theme.good,
            }}>
              <Icon name={achInfo.locked ? "lock" : "check"} size={12}/>
              {achInfo.locked ? t("achLocked") : t("achUnlocked")}
            </div>
            <div style={{ fontSize: 11, fontWeight: 700, color: theme.sub, textTransform: "uppercase", letterSpacing: 0.6, marginTop: 18, marginBottom: 6 }}>{t("achHowToUnlock")}</div>
            <div style={{ fontSize: 14, color: theme.text, lineHeight: 1.5 }}>{achInfo.desc}</div>
            <Btn theme={theme} full onClick={() => setAchInfo(null)} style={{ marginTop: 20 }}>{t("achGotIt")}</Btn>
          </div>
          <style>{`
            @keyframes achSlideUp { from { transform: translateY(100%) } to { transform: translateY(0) } }
            @keyframes achFadeIn { from { opacity: 0 } to { opacity: 1 } }
          `}</style>
        </div>
      )}

      <style>{`@keyframes toastIn { from { transform: translate(-50%, 20px); opacity: 0 } to { transform: translate(-50%, 0); opacity: 1 } }`}</style>
    </div>
  );
}

export function ProfileStat({ label, value, icon, big }) {
  return (
    <div style={{ flex: 1 }}>
      <div style={{ fontSize: big ? 22 : 16, fontWeight: 800, lineHeight: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 4 }}>
        <Icon name={icon} size={big ? 18 : 14}/>{value}
      </div>
      <div style={{ fontSize: 10, opacity: 0.8, fontWeight: 600, marginTop: 5, textTransform: "uppercase", letterSpacing: 0.5 }}>{label}</div>
    </div>
  );
}

// Edit Profile bottom sheet — actually mutates user state
export function EditProfileSheet({ theme, t, user, onSave, onCancel }) {
  const [form, setForm] = React.useState({
    avatarColor: user.avatarColor || theme.primary,
  });
  function set(k, v) { setForm(p => ({ ...p, [k]: v })); }
  const colors = ["#F97316", "#0EA5E9", "#16A34A", "#A78BFA", "#EC4899", "#F59E0B", "#D72638", "#10B981"];

  const fields = [
    { l: t("fullName"), v: user.name },
    { l: t("studentId"), v: user.sid },
    { l: t("program"), v: user.program },
    { l: t("yearOfStudy"), v: user.year },
  ];

  return (
    <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.55)", zIndex: 150, display: "flex", alignItems: "flex-end", animation: "fadeIn 0.2s ease" }}
         onClick={onCancel}>
      <div onClick={(e) => e.stopPropagation()} style={{
        background: theme.surface, color: theme.text,
        width: "100%",
        borderTopLeftRadius: 28, borderTopRightRadius: 28,
        padding: "14px 20px 32px",
        maxHeight: "90%", overflowY: "auto",
        animation: "slideUpSheet 0.28s cubic-bezier(0.32,0.72,0,1)",
      }}>
        <div style={{ width: 40, height: 5, borderRadius: 3, background: theme.border, margin: "0 auto 12px" }}/>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
          <button onClick={onCancel} style={{ background: "transparent", border: "none", color: theme.sub, fontSize: 14, fontWeight: 600, cursor: "pointer", padding: 4 }}>{t("cancel")}</button>
          <div style={{ fontSize: 17, fontWeight: 800 }}>{t("editAvatar")}</div>
          <button onClick={() => onSave(form)} style={{
            background: "transparent", border: "none",
            color: theme.primary,
            fontSize: 14, fontWeight: 800, cursor: "pointer", padding: 4,
          }}>{t("save")}</button>
        </div>

        {/* Avatar preview */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10, marginBottom: 22 }}>
          <div style={{
            width: 90, height: 90, borderRadius: 28,
            background: `linear-gradient(135deg, ${form.avatarColor}, ${form.avatarColor}AA)`,
            display: "grid", placeItems: "center", color: "#fff",
            fontSize: 38, fontWeight: 800,
            boxShadow: `0 12px 30px ${form.avatarColor}66`,
            transition: "background 0.2s",
          }}>{user.name[0] || "?"}</div>
          <button style={{
            background: "transparent", border: "none", color: theme.link, fontSize: 13, fontWeight: 700, cursor: "pointer",
          }}>{t("changePhoto")}</button>
        </div>

        {/* Avatar color */}
        <div style={{ fontSize: 11, fontWeight: 700, color: theme.sub, textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 8 }}>{t("avatarColor")}</div>
        <div style={{ display: "flex", gap: 8, marginBottom: 18, flexWrap: "wrap" }}>
          {colors.map(c => (
            <button key={c} onClick={() => set("avatarColor", c)} style={{
              width: 36, height: 36, borderRadius: 12, border: form.avatarColor === c ? `3px solid ${theme.text}` : `1px solid ${theme.border}`,
              background: c, cursor: "pointer", padding: 0,
              boxShadow: form.avatarColor === c ? `0 4px 10px ${c}55` : "none",
              transition: "all 0.15s",
            }}/>
          ))}
        </div>

        {/* Read-only details synced from student records */}
        <div style={{ fontSize: 11, fontWeight: 700, color: theme.sub, textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 8 }}>{t("studentDetails")}</div>
        <div style={{ background: theme.elev, borderRadius: 14, border: `1px solid ${theme.border}`, marginBottom: 14, overflow: "hidden" }}>
          {fields.map((f, i) => (
            <div key={f.l} style={{
              display: "flex", justifyContent: "space-between", alignItems: "center",
              padding: "12px 14px",
              borderTop: i === 0 ? "none" : `1px solid ${theme.border}`,
            }}>
              <span style={{ fontSize: 13, color: theme.sub }}>{f.l}</span>
              <span style={{ fontSize: 14, fontWeight: 700 }}>{f.v}</span>
            </div>
          ))}
        </div>
        <div style={{ display: "flex", gap: 8, padding: 12, borderRadius: 14, background: `${theme.accent}14`, border: `1px solid ${theme.accent}33`, marginBottom: 20 }}>
          <div style={{ color: theme.accent, flexShrink: 0 }}><Icon name="lock" size={16}/></div>
          <div style={{ fontSize: 11, color: theme.sub, lineHeight: 1.5 }}>{t("syncedNote")}</div>
        </div>

        <Btn theme={theme} full onClick={() => onSave(form)} icon={<Icon name="check" size={18}/>}>{t("save")}</Btn>
      </div>
      <style>{`
        @keyframes slideUpSheet { from { transform: translateY(100%) } to { transform: translateY(0) } }
        @keyframes fadeIn { from { opacity: 0 } to { opacity: 1 } }
      `}</style>
    </div>
  );
}
