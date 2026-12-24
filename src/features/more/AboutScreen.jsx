import React from "react";
import { FRESCO_SPRITE } from "../../assets/frescoSprite.js";
import { Icon } from "../../components/Icon.jsx";
import { Card, ScreenHeader, SunwayLogo } from "../../components/ui.jsx";

// ---- ABOUT ----
export function AboutScreen({ theme, t, goto, lang }) {
  const [tab, setTab] = React.useState("about");
  return (
    <div style={{ position: "absolute", inset: 0, background: theme.bg, color: theme.text, overflow: "auto", paddingBottom: 60 }}>
      <ScreenHeader theme={theme} title={t("aboutUs")} onBack={() => goto("more")}/>
      <div style={{ padding: "0 16px 14px", display: "flex", gap: 4 }}>
        {[{k:"about",l:t("aboutUs")},{k:"terms",l:t("terms")},{k:"privacy",l:t("privacy")}].map(o => (
          <button key={o.k} onClick={() => setTab(o.k)} style={{
            flex: 1, padding: "10px 6px", borderRadius: 10, border: "none",
            background: tab === o.k ? theme.primary : theme.elev,
            color: tab === o.k ? "#fff" : theme.text,
            fontSize: 12, fontWeight: 700, cursor: "pointer",
          }}>{o.l}</button>
        ))}
      </div>

      {tab === "about" && (
        <div style={{ padding: "0 20px" }}>
          <div style={{ textAlign: "center", padding: "16px 0 24px" }}>
            <div style={{ width: 80, height: 80, borderRadius: 24, background: theme.elev, border: `1px solid ${theme.border}`, margin: "0 auto 16px", display: "grid", placeItems: "center" }}>
              <Icon name="logo" size={56}/>
            </div>
            <div style={{ fontSize: 24, fontWeight: 800, letterSpacing: -0.5 }}>SunNav</div>
            <div style={{ fontSize: 13, color: theme.sub, marginTop: 2 }}>{t("tagline")} • {t("version")} 1.0.0</div>
          </div>
          <div style={{ fontSize: 15, lineHeight: 1.6, color: theme.text, textWrap: "pretty" }}>{t("aboutBody")}</div>

          <div style={{ fontSize: 12, fontWeight: 700, color: theme.sub, textTransform: "uppercase", letterSpacing: 0.6, marginTop: 26, marginBottom: 10 }}>{t("aboutFeaturesTitle")}</div>
          <Card theme={theme} padding={0}>
            {[
              { icon: "map", color: theme.accent, text: t("aboutFeat3D") },
              { icon: "seat", color: theme.primary, text: t("aboutFeatSeat") },
              { icon: "users", color: theme.rose, text: t("aboutFeatFriend") },
              { icon: "gift", color: "#16A34A", text: t("aboutFeatRewards") },
            ].map((f, i, arr) => (
              <div key={f.icon} style={{
                display: "flex", alignItems: "center", gap: 12, padding: "12px 14px",
                borderBottom: i < arr.length - 1 ? `1px solid ${theme.border}` : "none",
              }}>
                <div style={{
                  width: 36, height: 36, borderRadius: 10, background: f.color + "22",
                  color: f.color, display: "grid", placeItems: "center", flexShrink: 0,
                }}>
                  <Icon name={f.icon} size={18}/>
                </div>
                <div style={{ fontSize: 13, lineHeight: 1.5 }}>{f.text}</div>
              </div>
            ))}
          </Card>

          <div style={{ marginTop: 24, borderRadius: 18, overflow: "hidden", border: `1px solid ${theme.border}` }}>
            <div style={{
              height: 150,
              backgroundImage: `url(${FRESCO_SPRITE.url})`,
              backgroundSize: "600% 400%",
              backgroundPosition: "0% 0%",
              backgroundRepeat: "no-repeat",
            }}/>
            <div style={{ background: theme.surface, padding: 16 }}>
              <div style={{ display: "flex", gap: 14, marginBottom: 14 }}>
                <div style={{ width: 64, fontSize: 12, fontWeight: 700, color: theme.sub, flexShrink: 0 }}>{t("aboutWeb")}</div>
                <a href="https://sunwayuniversity.edu.my/" target="_blank" rel="noreferrer" style={{ fontSize: 13, fontWeight: 700, color: theme.link, textDecoration: "none" }}>sunwayuniversity.edu.my</a>
              </div>
              <div style={{ display: "flex", gap: 14 }}>
                <div style={{ width: 64, fontSize: 12, fontWeight: 700, color: theme.sub, flexShrink: 0 }}>{t("aboutAddress")}</div>
                <div style={{ fontSize: 13, color: theme.text, lineHeight: 1.7 }}>
                  No. 5, Jalan Universiti,<br/>Bandar Sunway,<br/>47500 Selangor Darul Ehsan,<br/>Malaysia
                </div>
              </div>
            </div>
          </div>
          <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 16, marginTop: 30 }}>
            <SunwayLogo theme={theme} variant="university"/>
            <div style={{ width: 1, height: 28, background: theme.border }}/>
            <SunwayLogo theme={theme} variant="college"/>
          </div>
          <div style={{ fontSize: 11, color: theme.sub, marginTop: 14, textAlign: "center" }}>{t("copyright")}</div>
        </div>
      )}

      {tab === "terms" && (
        <div style={{ padding: "0 20px", fontSize: 13, lineHeight: 1.6, color: theme.text }}>
          <h3 style={{ fontSize: 16, marginBottom: 6 }}>{t("termsAcceptanceTitle")}</h3>
          <p style={{ color: theme.sub, marginBottom: 14 }}>{t("termsAcceptanceBody")}</p>
          <h3 style={{ fontSize: 16, marginBottom: 6 }}>{t("termsEligibilityTitle")}</h3>
          <p style={{ color: theme.sub, marginBottom: 14 }}>{t("termsEligibilityBody")}</p>
          <h3 style={{ fontSize: 16, marginBottom: 6 }}>{t("termsUseTitle")}</h3>
          <p style={{ color: theme.sub, marginBottom: 14 }}>{t("termsUseBody")}</p>
          <h3 style={{ fontSize: 16, marginBottom: 6 }}>{t("termsFriendRadarTitle")}</h3>
          <p style={{ color: theme.sub, marginBottom: 14 }}>{t("termsFriendRadarBody")}</p>
          <h3 style={{ fontSize: 16, marginBottom: 6 }}>{t("termsLiabilityTitle")}</h3>
          <p style={{ color: theme.sub, marginBottom: 14 }}>{t("termsLiabilityBody")}</p>
        </div>
      )}

      {tab === "privacy" && (
        <div style={{ padding: "0 20px", fontSize: 13, lineHeight: 1.6, color: theme.text }}>
          <h3 style={{ fontSize: 16, marginBottom: 6 }}>{t("privacyCollectTitle")}</h3>
          <p style={{ color: theme.sub, marginBottom: 14 }}>{t("privacyCollectBody")}</p>
          <h3 style={{ fontSize: 16, marginBottom: 6 }}>{t("privacyUseTitle")}</h3>
          <p style={{ color: theme.sub, marginBottom: 14 }}>{t("privacyUseBody")}</p>
          <h3 style={{ fontSize: 16, marginBottom: 6 }}>{t("privacyRightsTitle")}</h3>
          <p style={{ color: theme.sub, marginBottom: 14 }}>{t("privacyRightsBody")}</p>
          <h3 style={{ fontSize: 16, marginBottom: 6 }}>{t("privacyGroupTitle")}</h3>
          <p style={{ color: theme.sub, marginBottom: 14 }}>{t("privacyGroupBody")}</p>
          <h3 style={{ fontSize: 16, marginBottom: 6 }}>{t("privacyContactTitle")}</h3>
          <p style={{ color: theme.sub }}>privacy@sunnav.sunway.edu.my</p>
        </div>
      )}
    </div>
  );
}
