import React from "react";
import { Icon } from "../../components/Icon.jsx";
import { Card, ScreenHeader } from "../../components/ui.jsx";
import { pressable } from "../../lib/pressable.js";

// More menu, Profile, Rewards, About, FAQ, Feedback, Emergency screens

// ---- MORE MENU ----
export function LanguageScreen({ theme, t, lang, setLang, goto }) {
  const [search, setSearch] = React.useState("");
  const available = [
    { k: "en", name: "English", native: "English", flag: "🇬🇧" },
    { k: "ms", name: "Malay", native: "Bahasa Melayu", flag: "🇲🇾" },
    { k: "zh", name: "Mandarin (Simplified)", native: "中文 (简体)", flag: "🇨🇳" },
  ];
  const upcoming = [
    { letter: "A", name: "Arabic", native: "العربية" },
    { letter: "A", name: "Azerbaijani", native: "Azərbaycanca" },
    { letter: "B", name: "Bengali", native: "বাংলা" },
    { letter: "B", name: "Sundanese", native: "Basa Sunda" },
    { letter: "D", name: "German", native: "Deutsch" },
    { letter: "F", name: "French", native: "Français" },
    { letter: "J", name: "Japanese", native: "日本語" },
    { letter: "K", name: "Korean", native: "한국어" },
    { letter: "T", name: "Tamil", native: "தமிழ்" },
  ];
  const q = search.trim().toLowerCase();
  const matches = (L) => !q || L.name.toLowerCase().includes(q) || L.native.toLowerCase().includes(q);
  const filteredAvailable = available.filter(matches);
  const filteredUpcoming = upcoming.filter(matches);
  const groups = [];
  filteredUpcoming.forEach(L => {
    let g = groups.find(g => g.letter === L.letter);
    if (!g) { g = { letter: L.letter, items: [] }; groups.push(g); }
    g.items.push(L);
  });
  groups.sort((a, b) => a.letter.localeCompare(b.letter));

  return (
    <div style={{ position: "absolute", inset: 0, background: theme.bg, color: theme.text, overflow: "auto", paddingBottom: 40 }}>
      <ScreenHeader theme={theme} title={t("language")} onBack={() => goto("more")}/>
      <div style={{ padding: "0 16px" }}>
        <div style={{ position: "relative", marginBottom: 18 }}>
          <div style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: theme.sub }}>
            <Icon name="search" size={18}/>
          </div>
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder={t("searchLanguage")} style={{
            width: "100%", boxSizing: "border-box", padding: "12px 14px 12px 40px",
            borderRadius: 14, border: `1px solid ${theme.border}`, background: theme.surface,
            color: theme.text, fontSize: 14, outline: "none",
          }}/>
        </div>

        {filteredAvailable.length > 0 && (
          <React.Fragment>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8, padding: "0 4px" }}>
              <div style={{ fontSize: 13, fontWeight: 800, color: theme.primary }}>{t("commonLanguages")}</div>
              <div style={{ fontSize: 10, fontWeight: 700, color: theme.sub, textTransform: "uppercase", letterSpacing: 0.6 }}>{t("recommended")}</div>
            </div>
            <Card theme={theme} padding={0}>
              {filteredAvailable.map((L, i) => {
                const active = lang === L.k;
                return (
                  <div key={L.k} {...pressable(() => setLang(L.k))} style={{
                    display: "flex", alignItems: "center", gap: 12, padding: 14,
                    borderBottom: i < filteredAvailable.length - 1 ? `1px solid ${theme.border}` : "none",
                    background: active ? `${theme.primary}14` : "transparent",
                    cursor: "pointer",
                  }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 14, fontWeight: 700, color: active ? theme.primary : theme.text }}>{L.native}</div>
                      <div style={{ fontSize: 12, color: theme.sub }}>{L.name}</div>
                    </div>
                    <div style={{
                      width: 24, height: 24, borderRadius: "50%",
                      border: active ? "none" : `2px solid ${theme.border}`,
                      background: active ? theme.primary : "transparent",
                      color: "#fff", display: "grid", placeItems: "center",
                    }}>
                      {active && <Icon name="check" size={14}/>}
                    </div>
                  </div>
                );
              })}
            </Card>
          </React.Fragment>
        )}

        {groups.length > 0 && (
          <React.Fragment>
            <div style={{ fontSize: 13, fontWeight: 800, color: theme.primary, margin: "22px 0 8px", padding: "0 4px" }}>{t("allLanguages")}</div>
            {groups.map(g => (
              <div key={g.letter} style={{ marginBottom: 14 }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: theme.sub, padding: "0 4px 6px" }}>{g.letter}</div>
                <Card theme={theme} padding={0}>
                  {g.items.map((L, i) => (
                    <div key={L.name} onClick={() => {}} style={{
                      display: "flex", alignItems: "center", gap: 12, padding: 14,
                      borderBottom: i < g.items.length - 1 ? `1px solid ${theme.border}` : "none",
                      cursor: "pointer",
                    }}>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: 14, fontWeight: 700 }}>{L.native}</div>
                        <div style={{ fontSize: 12, color: theme.sub }}>{L.name}</div>
                      </div>
                      <div style={{
                        width: 24, height: 24, borderRadius: "50%",
                        border: `2px solid ${theme.border}`,
                      }}/>
                    </div>
                  ))}
                </Card>
              </div>
            ))}
          </React.Fragment>
        )}
      </div>
    </div>
  );
}
