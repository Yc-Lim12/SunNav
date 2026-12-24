import React from "react";
import { Icon } from "../../components/Icon.jsx";
import { Btn, Input, ScreenHeader } from "../../components/ui.jsx";

export function RegisterScreen({ theme, t, onDone, goLogin }) {
  const [f, setF] = React.useState({ name: "", sid: "", email: "", program: "Diploma in IT", pw: "", pw2: "", agree: false });
  function set(k, v) { setF(p => ({ ...p, [k]: v })); }
  const mismatch = f.pw !== f.pw2;
  return (
    <div style={{ position: "absolute", inset: 0, background: theme.bg, color: theme.text, overflow: "auto" }}>
      <ScreenHeader theme={theme} title={t("createAcct")} onBack={goLogin} large/>
      <div style={{ padding: "0 24px 60px" }}>
        <Input theme={theme} label={t("fullName")} icon={<Icon name="user" size={18}/>} value={f.name} onChange={(v)=>set("name",v)} placeholder="Liong Wei Ling"/>
        <Input theme={theme} label={t("studentId")} icon={<Icon name="user" size={18}/>} value={f.sid} onChange={(v)=>set("sid",v)} placeholder="25XXXXXX"/>
        <Input theme={theme} label={t("email")} icon={<Icon name="mail" size={18}/>} value={f.email} onChange={(v)=>set("email",v)} placeholder="name@imail.sunway.edu.my"/>
        <Input theme={theme} label={t("program")} icon={<Icon name="book" size={18}/>} value={f.program} onChange={(v)=>set("program",v)}/>
        <Input theme={theme} label={t("password")} icon={<Icon name="lock" size={18}/>} type="password" value={f.pw} onChange={(v)=>set("pw",v)} placeholder="••••••••"/>
        <Input theme={theme} label={t("confirmPass")} icon={<Icon name="lock" size={18}/>} type="password" value={f.pw2} onChange={(v)=>set("pw2",v)} placeholder="••••••••"/>
        <label style={{ display: "flex", alignItems: "flex-start", gap: 10, fontSize: 13, color: theme.sub, marginBottom: 18, lineHeight: 1.4, cursor: "pointer" }}>
          <input type="checkbox" checked={f.agree} onChange={(e)=>set("agree",e.target.checked)} style={{ marginTop: 2, accentColor: theme.primary }}/>
          <span>{t("iAgree")}</span>
        </label>
        {mismatch && f.pw2 && <div role="alert" style={{ color: theme.bad, fontSize: 13, fontWeight: 600, marginBottom: 12 }}>{t("passwordMismatch")}</div>}
        <Btn theme={theme} full disabled={!f.agree || mismatch} onClick={() => onDone({ name: f.name, sid: f.sid, program: f.program })}>{t("register")}</Btn>
        <div style={{ textAlign: "center", marginTop: 18, fontSize: 14, color: theme.sub }}>
          {t("haveAcct")}{" "}
          <button onClick={goLogin} style={{ background: "transparent", border: "none", color: theme.link, fontSize: 14, fontWeight: 700, cursor: "pointer" }}>{t("signIn")}</button>
        </div>
      </div>
    </div>
  );
}
