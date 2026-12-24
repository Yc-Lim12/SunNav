import React from "react";
import { Icon } from "../../components/Icon.jsx";
import { Card, CrowdBar, Pill, ScreenHeader, StatusDot, Tag } from "../../components/ui.jsx";
import { pressable } from "../../lib/pressable.js";

// Facilities, Staff Directory, Notifications screens

// ---- FACILITIES ----
export function FacilitiesScreen({ theme, t, onOpenFacility }) {
  const [cat, setCat] = React.useState("all");
  const [filters, setFilters] = React.useState({ power: false, ac: false, wifi: false });
  const [query, setQuery] = React.useState("");
  function toggleFilter(k) { setFilters(prev => ({ ...prev, [k]: !prev[k] })); }
  const items = [
    { id: 1, name: "Starbucks", cat: "food", floor: "Foyer • GF", icon: "coffee", status: "open", crowd: 0.6, color: "#16A34A", img: null, power: true, ac: true, wifi: true, zone: "starbucks", photo: "starbucks" },
    { id: 2, name: "Fresco Cafe", cat: "food", floor: "Foyer • GF", icon: "coffee", status: "open", crowd: 0.4, color: "#EC4899", img: null, power: true, ac: true, wifi: true, zone: "fresco", photo: "fresco" },
    { id: 3, name: "Cafeteria", cat: "food", floor: "Foyer • GF", icon: "coffee", status: "open", crowd: 0.85, color: "#F59E0B", img: null, power: false, ac: true, wifi: false, zone: "cafeteria", photo: "cafeteria" },
    { id: 4, name: "Sunway Originals", cat: "service", floor: "Foyer • GF", icon: "gift", status: "closingSoon", crowd: 0.2, color: "#DC2626", img: null, power: false, ac: true, wifi: false, zone: "originals", photo: "foyer" },
    { id: 5, name: "Library", cat: "study", floor: "Building C • L2-L5", icon: "book", status: "open", crowd: 0.55, color: "#60A5FA", img: null, power: true, ac: true, wifi: true, zone: "library", photo: "library" },
    { id: 6, name: "Discussion Room A", cat: "study", floor: "Library • L3", icon: "users", status: "open", crowd: 0.3, color: "#A78BFA", img: null, power: true, ac: true, wifi: true, zone: "library", photo: "studyhub" },
    { id: 7, name: "Health Centre", cat: "health", floor: "Building B • L1", icon: "heart", status: "open", crowd: 0.1, color: "#F43F5E", img: null, power: false, ac: true, wifi: false, zone: "info", photo: "foyer" },
    { id: 8, name: "Counselling", cat: "health", floor: "Building B • L1", icon: "heart", status: "open", crowd: 0.05, color: "#10B981", img: null, power: false, ac: true, wifi: false, zone: "info", photo: "foyer" },
    { id: 9, name: "Registrar Office", cat: "service", floor: "Building A • GF", icon: "info", status: "open", crowd: 0.4, color: "#0EA5E9", img: null, power: false, ac: true, wifi: false, zone: "info", photo: "foyer" },
    { id: 10, name: "Bursary", cat: "service", floor: "Building A • L1", icon: "info", status: "closed", crowd: 0, color: "#6366F1", img: null, power: false, ac: true, wifi: false, zone: "info", photo: "foyer" },
  ];
  const cats = [
    { k: "all", l: t("categoryAll") },
    { k: "food", l: t("categoryFood") },
    { k: "study", l: t("categoryStudy") },
    { k: "service", l: t("categoryService") },
    { k: "health", l: t("categoryHealth") },
  ];
  const sectionMeta = {
    food: { label: t("categoryFood"), desc: t("facilitiesFoodDesc"), icon: "coffee" },
    study: { label: t("categoryStudy"), desc: t("facilitiesStudyDesc"), icon: "book" },
    service: { label: t("categoryService"), desc: t("facilitiesServiceDesc"), icon: "info" },
    health: { label: t("categoryHealth"), desc: t("facilitiesHealthDesc"), icon: "heart" },
  };
  const catOrder = ["food", "study", "service", "health"];
  const q = query.trim().toLowerCase();
  const filtered = items.filter(i => {
    if (cat !== "all" && i.cat !== cat) return false;
    if (filters.power && !i.power) return false;
    if (filters.ac && !i.ac) return false;
    if (filters.wifi && !i.wifi) return false;
    if (q && !(i.name.toLowerCase().includes(q) || i.floor.toLowerCase().includes(q))) return false;
    return true;
  });
  const shown = cat === "all"
    ? catOrder.map(k => ({ cat: k, meta: sectionMeta[k], list: filtered.filter(i => i.cat === k) })).filter(g => g.list.length)
    : [{ cat, meta: sectionMeta[cat], list: filtered }];

  function statusLabel(s) {
    if (s === "open") return t("open");
    if (s === "closingSoon") return t("closingSoon");
    return t("closed");
  }
  function statusColor(s) {
    if (s === "open") return theme.good;
    if (s === "closingSoon") return theme.accent;
    return theme.sub;
  }

  return (
    <div style={{ position: "absolute", inset: 0, background: theme.bg, color: theme.text, overflow: "auto", paddingBottom: 100 }}>
      <ScreenHeader theme={theme} title={t("facilities")} subtitle={`${items.length} ${t("facilities").toLowerCase()}`} large/>
      <div style={{ padding: "0 16px 10px" }}>
        <div style={{
          display: "flex", alignItems: "center", gap: 10,
          background: theme.elev, border: `1px solid ${theme.border}`,
          borderRadius: 12, padding: "10px 12px",
        }}>
          <Icon name="search" size={16}/>
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t("searchFacilities")} style={{ flex: 1, border: "none", outline: "none", background: "transparent", color: theme.text, fontSize: 14, minWidth: 0 }}/>
          {query && (
            <button onClick={() => setQuery("")} style={{ border: "none", background: "transparent", color: theme.sub, cursor: "pointer", display: "grid", placeItems: "center" }}>
              <Icon name="close" size={14}/>
            </button>
          )}
        </div>
      </div>
      <div style={{ padding: "0 16px 10px", display: "flex", gap: 6, overflowX: "auto", scrollbarWidth: "none" }}>
        {cats.map(c => (
          <Pill key={c.k} theme={theme} active={cat === c.k} onClick={() => setCat(c.k)}>{c.l}</Pill>
        ))}
      </div>
      <div style={{ padding: "0 16px 12px", display: "flex", gap: 6, overflowX: "auto", scrollbarWidth: "none" }}>
        <Pill theme={theme} active={filters.power} onClick={() => toggleFilter("power")} icon={<Icon name="plug" size={14}/>}>{t("filterPower")}</Pill>
        <Pill theme={theme} active={filters.ac} onClick={() => toggleFilter("ac")} icon={<Icon name="snow" size={14}/>}>{t("filterAC")}</Pill>
        <Pill theme={theme} active={filters.wifi} onClick={() => toggleFilter("wifi")} icon={<Icon name="wifi" size={14}/>}>{t("filterWifi")}</Pill>
      </div>
      <div style={{ padding: "0 16px" }}>
        {shown.map(group => (
          <div key={group.cat} style={{ marginBottom: 22 }}>
            {cat === "all" && (
              <div style={{ display: "flex", alignItems: "flex-start", gap: 10, marginBottom: 12, padding: "0 4px" }}>
                <div style={{ width: 28, height: 28, borderRadius: 9, background: `${theme.primary}1F`, color: theme.primary, display: "grid", placeItems: "center", flexShrink: 0 }}>
                  <Icon name={group.meta.icon} size={15}/>
                </div>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 800 }}>{group.meta.label}</div>
                  <div style={{ fontSize: 12, color: theme.sub, marginTop: 1 }}>{group.meta.desc}</div>
                </div>
              </div>
            )}
            {cat !== "all" && (
              <div style={{ fontSize: 12, color: theme.sub, marginBottom: 12, padding: "0 4px" }}>{group.meta.desc}</div>
            )}
            {group.list.map(it => (
              <div key={it.id} {...pressable(() => onOpenFacility(it))} style={{
                background: theme.surface, borderRadius: 18,
                marginBottom: 14, border: `1px solid ${theme.border}`,
                overflow: "hidden", cursor: "pointer",
              }}>
                <div style={{
                  height: 124, position: "relative", display: "grid", placeItems: "center",
                  background: it.img ? `center/cover no-repeat url(${it.img})` : `linear-gradient(135deg, ${it.color}30, ${it.color}0A)`,
                }}>
                  {!it.img && (
                    <div style={{ color: it.color, opacity: 0.55 }}>
                      <Icon name={it.icon} size={36}/>
                    </div>
                  )}
                  <div style={{
                    position: "absolute", top: 10, right: 10,
                    display: "inline-flex", alignItems: "center", gap: 5,
                    background: `${theme.bg}E6`, backdropFilter: "blur(6px)",
                    borderRadius: 999, padding: "5px 10px",
                    fontSize: 11, fontWeight: 700, color: statusColor(it.status),
                  }}>
                    <StatusDot color={statusColor(it.status)} size={6}/> {statusLabel(it.status)}
                  </div>
                </div>
                <div style={{ padding: "12px 14px", display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{ width: 40, height: 40, borderRadius: 12, background: `${it.color}1F`, color: it.color, display: "grid", placeItems: "center", flexShrink: 0 }}>
                    <Icon name={it.icon} size={18}/>
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 700, fontSize: 15 }}>{it.name}</div>
                    <div style={{ fontSize: 12, color: theme.sub, marginTop: 2, display: "flex", alignItems: "center", gap: 4 }}>
                      <Icon name="door" size={11}/> {it.floor}
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 5, marginTop: 6, flexWrap: "wrap" }}>
                      {it.power && <Tag theme={theme} icon="plug">{t("filterPower")}</Tag>}
                      {it.ac && <Tag theme={theme} icon="snow">{t("filterAC")}</Tag>}
                      {it.wifi && <Tag theme={theme} icon="wifi">{t("filterWifi")}</Tag>}
                    </div>
                  </div>
                  <CrowdBar level={it.crowd} theme={theme}/>
                  <Icon name="chevron-right" size={20}/>
                </div>
              </div>
            ))}
            {group.list.length === 0 && (
              <Card theme={theme} style={{ textAlign: "center", padding: 28, color: theme.sub, fontSize: 13 }}>
                No facilities match your filters
              </Card>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
