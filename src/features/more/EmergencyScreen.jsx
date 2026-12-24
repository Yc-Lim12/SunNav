import React from "react";
import { Icon } from "../../components/Icon.jsx";
import { Btn, ScreenHeader } from "../../components/ui.jsx";
import { pressable } from "../../lib/pressable.js";

// ---- EMERGENCY ----
export function EmergencyScreen({ theme, t, goto }) {
  const contacts = [
    { l: t("emgSecurity"), d: t("emgSecurityDesc"), n: "03-7491-8777", c: theme.link, i: "shield" },
    { l: t("emgStudentLife"), d: t("emgStudentLifeDesc"), n: "03-7491-8622", c: "#10B981", i: "users" },
    { l: t("emgHealth"), d: t("emgHealthDesc"), n: "03-7491-8678", c: "#0EA5E9", i: "heart" },
    { l: t("emgCounsel"), d: t("emgCounselDesc"), n: "03-7491-8644", c: "#A78BFA", i: "message" },
    { l: t("emgFinance"), d: t("emgFinanceDesc"), n: "03-7491-8889", c: "#F59E0B", i: "dollar" },
    { l: t("emgResidence"), d: t("emgResidenceDesc"), n: "03-7652-5500", c: "#14B8A6", i: "door" },
    { l: t("emgFacilities"), d: t("emgFacilitiesDesc"), n: "019-303-7612", c: "#FB923C", i: "facilities" },
  ];
  return (
    <div style={{ position: "absolute", inset: 0, background: theme.bg, color: theme.text, overflow: "auto", paddingBottom: 40 }}>
      <ScreenHeader theme={theme} title={t("emergency")} onBack={() => goto("more")}/>
      <div style={{ padding: "0 16px" }}>
        {/* Hero: life-threatening emergency CTA */}
        <div style={{
          display: "flex", alignItems: "center", gap: 14, padding: 16, borderRadius: 18,
          background: `${theme.bad}14`, border: `1px solid ${theme.bad}33`, marginBottom: 20,
        }}>
          <div style={{ width: 48, height: 48, borderRadius: "50%", background: `${theme.bad}22`, color: theme.bad, display: "grid", placeItems: "center", flexShrink: 0 }}>
            <Icon name="phone" size={22}/>
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 15, fontWeight: 800 }}>{t("emgUrgentTitle")}</div>
            <div style={{ fontSize: 12, color: theme.sub, marginTop: 2, lineHeight: 1.4 }}>{t("emgUrgentBody")}</div>
          </div>
        </div>
        <Btn theme={theme} full icon={<Icon name="phone" size={16}/>} style={{ background: theme.bad, boxShadow: "none", marginTop: -10, marginBottom: 20 }} href="tel:999">{t("emgCall999")}</Btn>

        {/* Campus hotlines */}
        <div style={{ fontSize: 11, fontWeight: 700, color: theme.sub, textTransform: "uppercase", letterSpacing: 0.6, marginBottom: 8, padding: "0 4px" }}>{t("emgCampusHotlines")}</div>
        {contacts.map((c, i) => (
          <div key={i} style={{
            background: theme.surface, borderRadius: 16, padding: 14,
            marginBottom: 10, border: `1px solid ${theme.border}`,
            display: "flex", alignItems: "center", gap: 14,
          }}>
            <div style={{ width: 48, height: 48, borderRadius: 14, background: `${c.c}1F`, color: c.c, display: "grid", placeItems: "center", flexShrink: 0 }}>
              <Icon name={c.i} size={22}/>
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 14, fontWeight: 700 }}>{c.l}</div>
              <div style={{ fontSize: 11, color: theme.sub, marginTop: 1 }}>{c.d}</div>
              <div style={{ fontSize: 16, fontWeight: 800, color: c.c, marginTop: 2 }}>{c.n}</div>
            </div>
            <Btn theme={theme} icon={<Icon name="phone" size={16}/>} style={{ background: c.c, boxShadow: "none" }} href={`tel:${c.n.replaceAll("-", "")}`}>{t("call")}</Btn>
          </div>
        ))}

        {/* Other ways to get help — links to existing support screens */}
        <div style={{ fontSize: 11, fontWeight: 700, color: theme.sub, textTransform: "uppercase", letterSpacing: 0.6, margin: "20px 0 8px", padding: "0 4px" }}>{t("emgOtherHelp")}</div>
        <div style={{ display: "flex", gap: 8, marginBottom: 18 }}>
          <a href="mailto:support@sunnav.sunway.edu.my" style={{
            flex: 1, background: theme.surface, borderRadius: 16, padding: 12,
            border: `1px solid ${theme.border}`, textDecoration: "none", color: "inherit", display: "block",
          }}>
            <div style={{ width: 32, height: 32, borderRadius: 10, background: `${theme.good}1F`, color: theme.good, display: "grid", placeItems: "center", marginBottom: 8 }}>
              <Icon name="mail" size={16}/>
            </div>
            <div style={{ fontSize: 12, fontWeight: 700 }}>{t("emgEmailUs")}</div>
          </a>
          <div {...pressable(() => goto("faq"))} style={{
            flex: 1, background: theme.surface, borderRadius: 16, padding: 12,
            border: `1px solid ${theme.border}`, cursor: "pointer",
          }}>
            <div style={{ width: 32, height: 32, borderRadius: 10, background: `${theme.link}1F`, color: theme.link, display: "grid", placeItems: "center", marginBottom: 8 }}>
              <Icon name="help" size={16}/>
            </div>
            <div style={{ fontSize: 12, fontWeight: 700 }}>{t("faq")}</div>
          </div>
          <div {...pressable(() => goto("feedback"))} style={{
            flex: 1, background: theme.surface, borderRadius: 16, padding: 12,
            border: `1px solid ${theme.border}`, cursor: "pointer",
          }}>
            <div style={{ width: 32, height: 32, borderRadius: 10, background: `${theme.accent}1F`, color: theme.accent, display: "grid", placeItems: "center", marginBottom: 8 }}>
              <Icon name="message" size={16}/>
            </div>
            <div style={{ fontSize: 12, fontWeight: 700 }}>{t("feedback")}</div>
          </div>
        </div>

        {/* Disclaimer */}
        <div style={{
          display: "flex", gap: 10, padding: 12, borderRadius: 14,
          background: `${theme.accent}14`, border: `1px solid ${theme.accent}33`,
        }}>
          <div style={{ color: theme.accent, flexShrink: 0 }}><Icon name="sparkle" size={16}/></div>
          <div style={{ fontSize: 11, color: theme.sub, lineHeight: 1.5 }}>{t("emgDisclaimer")}</div>
        </div>
      </div>
    </div>
  );
}
