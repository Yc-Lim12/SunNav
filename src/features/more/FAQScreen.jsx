import React from "react";
import { Icon } from "../../components/Icon.jsx";
import { ScreenHeader } from "../../components/ui.jsx";
import { pressable } from "../../lib/pressable.js";

// ---- FAQ ----
export function FAQScreen({ theme, t, goto }) {
  const [open, setOpen] = React.useState(0);
  const faqs = [
    { q: t("faq1Q"), a: t("faq1A") },
    { q: t("faq2Q"), a: t("faq2A") },
    { q: t("faq3Q"), a: t("faq3A") },
    { q: t("faq4Q"), a: t("faq4A") },
    { q: t("faq5Q"), a: t("faq5A") },
    { q: t("faq6Q"), a: t("faq6A") },
    { q: t("faq7Q"), a: t("faq7A") },
    { q: t("faq8Q"), a: t("faq8A") },
    { q: t("faq9Q"), a: t("faq9A") },
    { q: t("faq10Q"), a: t("faq10A") },
    { q: t("faq11Q"), a: t("faq11A") },
    { q: t("faq12Q"), a: t("faq12A") },
  ];
  return (
    <div style={{ position: "absolute", inset: 0, background: theme.bg, color: theme.text, overflow: "auto", paddingBottom: 40 }}>
      <ScreenHeader theme={theme} title={t("faq")} onBack={() => goto("more")} subtitle={t("faqIntro")}/>
      <div style={{ padding: "0 16px" }}>
        {faqs.map((f, i) => (
          <div key={i} {...pressable(() => setOpen(open === i ? -1 : i))} style={{
            background: theme.surface, borderRadius: 14,
            marginBottom: 8, border: `1px solid ${theme.border}`,
            cursor: "pointer", overflow: "hidden",
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "14px 14px" }}>
              <div style={{ fontSize: 14, fontWeight: 700, flex: 1, lineHeight: 1.3 }}>{f.q}</div>
              <div style={{ color: theme.sub, transform: open === i ? "rotate(180deg)" : "rotate(0)", transition: "transform 0.2s" }}>
                <Icon name="chevron-down" size={18}/>
              </div>
            </div>
            {open === i && (
              <div style={{ padding: "0 14px 14px", fontSize: 13, color: theme.sub, lineHeight: 1.5, textWrap: "pretty" }}>{f.a}</div>
            )}
          </div>
        ))}
        <div {...pressable(() => goto("feedback"))} style={{
          display: "flex", alignItems: "center", gap: 12,
          background: theme.surface, borderRadius: 14, border: `1px solid ${theme.border}`,
          padding: "14px 14px", marginTop: 16, cursor: "pointer",
        }}>
          <div style={{
            width: 38, height: 38, borderRadius: 12, background: theme.accent + "22",
            display: "flex", alignItems: "center", justifyContent: "center", color: theme.accent, flexShrink: 0,
          }}>
            <Icon name="message" size={18}/>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 14, fontWeight: 700 }}>{t("faqNeedHelp")}</div>
            <div style={{ fontSize: 12, color: theme.sub, marginTop: 2 }}>{t("faqContactUs")}</div>
          </div>
          <div style={{ color: theme.sub }}><Icon name="chevron-right" size={18}/></div>
        </div>
      </div>
    </div>
  );
}
