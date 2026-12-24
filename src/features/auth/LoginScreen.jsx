import React from "react";
import { Icon } from "../../components/Icon.jsx";
import { Btn, Input, LangPicker } from "../../components/ui.jsx";

export function LoginScreen({ theme, t, onLogin, onGuest, lang, setLang }) {
  const [sid, setSid] = React.useState("");
  const [pw, setPw] = React.useState("");
  const [showPw, setShowPw] = React.useState(false);
  return (
    <div style={{ position: "absolute", inset: 0, background: theme.bg, color: theme.text, overflow: "auto" }}>
      <div style={{
        height: 220,
        background: `radial-gradient(circle at 88% 10%, ${theme.accent}3D 0%, transparent 55%), ${theme.heroGrad}`,
        position: "relative",
        clipPath: "ellipse(120% 100% at 50% 0%)",
      }}>
        <div style={{ position: "absolute", top: 56, left: 0, right: 0, display: "flex", justifyContent: "space-between", padding: "0 20px", color: "#fff" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <Icon name="logo" size={28}/>
            <span style={{ fontWeight: 800, fontSize: 18 }}>SunNav</span>
          </div>
          <LangPicker lang={lang} setLang={setLang} compact theme={theme}/>
        </div>
        <div style={{ position: "absolute", bottom: 30, left: 24, right: 24, color: "#fff" }}>
          <div style={{ fontSize: 28, fontWeight: 800, letterSpacing: -0.5 }}>{t("welcomeBack")}</div>
          <div style={{ fontSize: 14, opacity: 0.9, marginTop: 4 }}>{t("signInSubtitle")}</div>
        </div>
      </div>
      <div style={{ padding: "24px 24px 100px" }}>
        <Input theme={theme} label={t("studentId")} icon={<Icon name="user" size={18}/>} placeholder="25XXXXXX" value={sid} onChange={setSid}/>
        <Input theme={theme} label={t("password")} icon={<Icon name="lock" size={18}/>} type={showPw ? "text" : "password"} placeholder="••••••••" value={pw} onChange={setPw}
          right={<button type="button" aria-label="Show password" aria-pressed={showPw} onClick={() => setShowPw(!showPw)} style={{ background: "transparent", border: "none", color: theme.sub, cursor: "pointer", padding: 0 }}><Icon name="eye" size={18}/></button>}
        />
        <div style={{ textAlign: "right", marginTop: -6, marginBottom: 18 }}>
          <button style={{ background: "transparent", border: "none", color: theme.link, fontSize: 13, fontWeight: 600, cursor: "pointer" }}>{t("forgot")}</button>
        </div>
        <Btn theme={theme} full onClick={() => onLogin(sid)}>{t("signIn")}</Btn>
        <div style={{ display: "flex", alignItems: "center", gap: 12, margin: "20px 0", color: theme.sub, fontSize: 12, fontWeight: 600 }}>
          <div style={{ flex: 1, height: 1, background: theme.border }}/>
          <span>{t("or")}</span>
          <div style={{ flex: 1, height: 1, background: theme.border }}/>
        </div>
        <Btn theme={theme} variant="secondary" full onClick={onGuest} icon={<Icon name="user" size={18}/>}>{t("continueGuest")}</Btn>
        <div style={{ textAlign: "center", marginTop: 24, fontSize: 13, color: theme.sub, lineHeight: 1.6, padding: "0 12px" }}>
          <Icon name="info" size={14}/>{" "}
          Use your <strong style={{ color: theme.text }}>Sunway Student / Staff ID</strong> and portal password — the same credentials you use for all Sunway systems.
        </div>
      </div>
    </div>
  );
}
