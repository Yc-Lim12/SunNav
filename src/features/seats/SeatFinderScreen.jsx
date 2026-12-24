import React from "react";
import { Icon } from "../../components/Icon.jsx";
import { Btn, Card, PhotoPlaceholder, Pill, ScreenHeader, StatusDot, StatusPill, Switch, Tag } from "../../components/ui.jsx";

// ---- SEAT FINDER ----
export function SeatFinderScreen({ theme, t, tweaks, goto, addPoints, focusLocation, onClearFocus, onNavigate }) {
  const [filters, setFilters] = React.useState({ power: false, ac: false, wifi: false, quiet: false, social: false, group: false, solo: false });
  const [sheetOpen, setSheetOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const variant = tweaks.seatVariant || "cards";
  const seats = [
    { id: "L2-A12", name: "Library L2 • Window Pod", building: "Library", icon: "book", photo: "library", zone: "library", capacity: 4, status: "available", power: true, ac: true, wifi: "strong", noise: "quiet", walk: 2, light: "bright" },
    { id: "L2-B07", name: "Library L2 • Group Booth", building: "Library", icon: "book", photo: "library", zone: "library", capacity: 6, status: "occupied", power: true, ac: true, wifi: "strong", noise: "quiet", walk: 2, light: "bright" },
    { id: "L3-Q1", name: "Library L3 • Silent Pod", building: "Library", icon: "book", photo: "library", zone: "library", capacity: 1, status: "available", power: true, ac: true, wifi: "strong", noise: "quiet", walk: 3, light: "soft" },
    { id: "F-S03", name: "Foyer Study Pod 3", building: "Foyer", icon: "layers", photo: "foyer", zone: "info", capacity: 1, status: "available", power: true, ac: false, wifi: "med", noise: "med", walk: 1, light: "natural" },
    { id: "FC-T05", name: "Fresco Cafe • Table 5", building: "Fresco Cafe", icon: "coffee", photo: "fresco", zone: "fresco", capacity: 4, status: "available", power: false, ac: true, wifi: "strong", noise: "social", walk: 2, light: "warm" },
    { id: "C-T11", name: "Cafeteria • Table 11", building: "Cafeteria", icon: "coffee", photo: "cafeteria", zone: "cafeteria", capacity: 4, status: "occupied", power: false, ac: true, wifi: "med", noise: "social", walk: 2, light: "bright" },
  ];

  // If we arrived here from a building on the map, key word match its seats
  const focusKeyword = focusLocation ? focusLocation.split(/[•·]| Cafe| Centre| Office/)[0].trim().split(" ")[0] : null;
  const focusMatches = focusKeyword ? seats.filter(s => s.name.toLowerCase().includes(focusKeyword.toLowerCase())) : [];

  React.useEffect(() => () => { onClearFocus && onClearFocus(); }, []);

  const activeFilterCount = Object.values(filters).filter(Boolean).length;
  const baseList = focusKeyword && focusMatches.length > 0 ? focusMatches : seats;
  const q = query.trim().toLowerCase();
  const shown = baseList.filter(s => {
    if (q && !(s.name.toLowerCase().includes(q) || s.id.toLowerCase().includes(q) || s.building.toLowerCase().includes(q))) return false;
    if (filters.power && !s.power) return false;
    if (filters.ac && !s.ac) return false;
    if (filters.wifi && s.wifi !== "strong") return false;
    if (filters.quiet && s.noise !== "quiet") return false;
    if (filters.social && s.noise !== "social") return false;
    if (filters.group && s.capacity < 4) return false;
    if (filters.solo && s.capacity > 1) return false;
    return true;
  });

  function toggleFilter(k) { setFilters(p => ({ ...p, [k]: !p[k] })); }

  const [reservedIds, setReservedIds] = React.useState([]);
  const [reportedIds, setReportedIds] = React.useState([]);
  const [toast, setToast] = React.useState("");
  function reserveSeat(seat) {
    if (reservedIds.includes(seat.id)) return;
    setReservedIds(prev => [...prev, seat.id]);
    addPoints && addPoints(5);
    setToast(`Reserved ${seat.name.split(/[•·]/)[0].trim()} • +5 SunPoints`);
    setTimeout(() => setToast(""), 2600);
  }
  function reportSeat(seat, accurate) {
    if (reportedIds.includes(seat.id)) return;
    setReportedIds(prev => [...prev, seat.id]);
    addPoints && addPoints(10);
    setToast(accurate ? t("statusConfirmed") : t("statusCorrected"));
    setTimeout(() => setToast(""), 2600);
  }

  return (
    <div style={{ position: "absolute", inset: 0, background: theme.bg, color: theme.text, overflow: "auto", paddingBottom: 100 }}>
      <ScreenHeader theme={theme} onBack={() => goto("home")} title={t("seatFinder")}
        subtitle={<span style={{display: "inline-flex", alignItems: "center", gap: 6}}><StatusDot color={theme.good} size={6}/>{t("liveSync")}</span>}
        right={
          <button onClick={() => setSheetOpen(true)} style={{
            display: "flex", alignItems: "center", gap: 6,
            padding: "9px 14px", borderRadius: 12,
            background: activeFilterCount > 0 ? theme.primary : theme.elev,
            color: activeFilterCount > 0 ? "#fff" : theme.text,
            border: `1px solid ${activeFilterCount > 0 ? theme.primary : theme.border}`,
            fontSize: 13, fontWeight: 700, cursor: "pointer",
          }}>
            <Icon name="filter" size={16}/> {t("filters")} {activeFilterCount > 0 && <span style={{ background: "rgba(255,255,255,0.3)", borderRadius: 999, padding: "0 6px", fontSize: 11 }}>{activeFilterCount}</span>}
          </button>
        }/>

      {/* Contextual banner — shown when arriving from a specific building on the map */}
      {focusLocation && (
        <div style={{ padding: "0 16px 10px" }}>
          <div style={{
            display: "flex", alignItems: "center", gap: 10,
            background: `${theme.link}14`, border: `1px solid ${theme.link}33`,
            borderRadius: 14, padding: "10px 12px",
          }}>
            <div style={{ width: 34, height: 34, borderRadius: 10, background: `${theme.link}22`, color: theme.link, display: "grid", placeItems: "center", flexShrink: 0 }}>
              <Icon name="locate" size={16}/>
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: theme.text }}>
                {focusMatches.length > 0
                  ? `Showing seats at ${focusLocation}`
                  : `No live seats listed at ${focusLocation} yet`}
              </div>
              <div style={{ fontSize: 11, color: theme.sub, marginTop: 1 }}>
                {focusMatches.length > 0 ? `${focusMatches.length} found nearby` : "Showing all available seats instead"}
              </div>
            </div>
            <button onClick={() => onClearFocus && onClearFocus()} style={{
              background: "transparent", border: "none", color: theme.link,
              fontSize: 12, fontWeight: 700, cursor: "pointer", padding: "4px 6px", whiteSpace: "nowrap",
            }}>{t("viewAll")}</button>
          </div>
        </div>
      )}

      {/* Search */}
      <div style={{ padding: "0 16px 10px" }}>
        <div style={{
          display: "flex", alignItems: "center", gap: 10,
          background: theme.elev, border: `1px solid ${theme.border}`,
          borderRadius: 12, padding: "10px 12px",
        }}>
          <Icon name="search" size={16}/>
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t("searchSeats")} style={{ flex: 1, border: "none", outline: "none", background: "transparent", color: theme.text, fontSize: 14, minWidth: 0 }}/>
          {query && (
            <button onClick={() => setQuery("")} style={{ border: "none", background: "transparent", color: theme.sub, cursor: "pointer", display: "grid", placeItems: "center" }}>
              <Icon name="close" size={14}/>
            </button>
          )}
        </div>
      </div>

      {/* Quick filter chips */}
      <div style={{ padding: "4px 16px 12px", display: "flex", gap: 6, overflowX: "auto", scrollbarWidth: "none" }}>
        <Pill theme={theme} active={filters.power} onClick={() => toggleFilter("power")} icon={<Icon name="plug" size={14}/>}>{t("filterPower")}</Pill>
        <Pill theme={theme} active={filters.ac} onClick={() => toggleFilter("ac")} icon={<Icon name="snow" size={14}/>}>{t("filterAC")}</Pill>
        <Pill theme={theme} active={filters.wifi} onClick={() => toggleFilter("wifi")} icon={<Icon name="wifi" size={14}/>}>{t("filterWifi")}</Pill>
        <Pill theme={theme} active={filters.quiet} onClick={() => toggleFilter("quiet")} icon={<Icon name="quiet" size={14}/>}>{t("filterQuiet")}</Pill>
        <Pill theme={theme} active={filters.solo} onClick={() => toggleFilter("solo")} icon={<Icon name="user" size={14}/>}>{t("filterSolo")}</Pill>
      </div>

      {/* Summary */}
      <div style={{ padding: "0 16px 12px" }}>
        <div style={{ display: "flex", gap: 8 }}>
          <SummaryStat theme={theme} count={shown.filter(s => s.status === "available").length} label={t("available")} color={theme.available}/>
          <SummaryStat theme={theme} count={shown.filter(s => s.status === "occupied").length} label={t("occupied")} color={theme.occupied}/>
          <SummaryStat theme={theme} count={shown.length} label="Total" color={theme.sub}/>
        </div>
      </div>

      {/* Seat list, grouped by building */}
      <div style={{ padding: "0 16px" }}>
        {(() => {
          const groups = [];
          shown.forEach(s => {
            let g = groups.find(g => g.building === s.building);
            if (!g) { g = { building: s.building, icon: s.icon, seats: [] }; groups.push(g); }
            g.seats.push(s);
          });
          return groups.map(g => (
            <div key={g.building} style={{ marginBottom: 18 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8, padding: "0 4px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13, fontWeight: 700, color: theme.sub, textTransform: "uppercase", letterSpacing: 0.6 }}>
                  <Icon name={g.icon} size={14}/> {g.building}
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  {g.building === "Library" && (
                    <button onClick={() => goto("librarybooking")} style={{
                      border: "none", background: "transparent", color: theme.link,
                      fontSize: 11, fontWeight: 700, cursor: "pointer", padding: 0,
                      display: "flex", alignItems: "center", gap: 4,
                    }}>
                      <Icon name="layers" size={12}/> {t("bookARoom")}
                    </button>
                  )}
                  <div style={{ fontSize: 11, fontWeight: 700, color: theme.good }}>
                    {g.seats.filter(s => s.status === "available").length}/{g.seats.length} {t("available")}
                  </div>
                </div>
              </div>
              {g.seats.map(s => <SeatCard key={s.id} seat={s} theme={theme} t={t} bookable={s.noise !== "social"} reserved={reservedIds.includes(s.id)} onReserve={() => reserveSeat(s)} reported={reportedIds.includes(s.id)} onReport={(accurate) => reportSeat(s, accurate)} onNavigate={() => onNavigate && onNavigate(s.zone)}/>)}
            </div>
          ));
        })()}
        {shown.length === 0 && <Card theme={theme} style={{ textAlign: "center", padding: 36 }}>
          <div style={{ fontSize: 36 }}>🪑</div>
          <div style={{ fontWeight: 700, marginTop: 10 }}>No seats match your filters</div>
          <div style={{ fontSize: 13, color: theme.sub, marginTop: 4 }}>Try removing some filters</div>
        </Card>}
      </div>

      {/* Filter Sheet */}
      {sheetOpen && (
        <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 100, display: "flex", alignItems: "flex-end" }} onClick={() => setSheetOpen(false)}>
          <div onClick={(e) => e.stopPropagation()} style={{
            background: theme.surface, color: theme.text,
            borderTopLeftRadius: 28, borderTopRightRadius: 28,
            padding: "16px 20px 32px",
            width: "100%",
            animation: "slideUp 0.25s ease-out",
          }}>
            <div style={{ width: 40, height: 5, borderRadius: 3, background: theme.border, margin: "0 auto 16px" }}/>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
              <div style={{ fontSize: 20, fontWeight: 800 }}>{t("filters")}</div>
              <button onClick={() => setFilters({})} style={{ background: "transparent", border: "none", color: theme.link, fontSize: 14, fontWeight: 700, cursor: "pointer" }}>{t("clear")}</button>
            </div>
            <FilterGroup theme={theme} label={t("filterPower")} icon="plug" active={filters.power} onToggle={() => toggleFilter("power")}/>
            <FilterGroup theme={theme} label={t("filterAC")} icon="snow" active={filters.ac} onToggle={() => toggleFilter("ac")}/>
            <FilterGroup theme={theme} label={t("filterWifi")} icon="wifi" active={filters.wifi} onToggle={() => toggleFilter("wifi")}/>
            <div style={{ height: 1, background: theme.border, margin: "12px 0" }}/>
            <div style={{ fontSize: 11, fontWeight: 700, color: theme.sub, textTransform: "uppercase", letterSpacing: 0.6, marginBottom: 8 }}>Atmosphere</div>
            <FilterGroup theme={theme} label={t("filterQuiet")} icon="quiet" active={filters.quiet} onToggle={() => toggleFilter("quiet")}/>
            <FilterGroup theme={theme} label={t("filterSocial")} icon="volume" active={filters.social} onToggle={() => toggleFilter("social")}/>
            <div style={{ height: 1, background: theme.border, margin: "12px 0" }}/>
            <div style={{ fontSize: 11, fontWeight: 700, color: theme.sub, textTransform: "uppercase", letterSpacing: 0.6, marginBottom: 8 }}>{t("capacity")}</div>
            <FilterGroup theme={theme} label={t("filterSolo")} icon="user" active={filters.solo} onToggle={() => toggleFilter("solo")}/>
            <FilterGroup theme={theme} label={t("filterGroup")} icon="users" active={filters.group} onToggle={() => toggleFilter("group")}/>
            <Btn theme={theme} full onClick={() => setSheetOpen(false)} style={{ marginTop: 14 }}>{t("apply")} ({shown.length})</Btn>
          </div>
          <style>{`@keyframes slideUp { from { transform: translateY(100%) } to { transform: translateY(0) } }`}</style>
        </div>
      )}

      {toast && (
        <div style={{
          position: "absolute", left: "50%", bottom: 110, transform: "translateX(-50%)",
          background: theme.good, color: "#fff",
          padding: "10px 18px", borderRadius: 999,
          fontSize: 13, fontWeight: 700, whiteSpace: "nowrap",
          boxShadow: "0 8px 24px rgba(0,0,0,0.2)",
          zIndex: 200, display: "flex", alignItems: "center", gap: 8,
          animation: "seatToastIn 0.25s ease-out",
        }}>
          <Icon name="check" size={16}/> {toast}
        </div>
      )}
      <style>{`@keyframes seatToastIn { from { transform: translate(-50%, 16px); opacity: 0 } to { transform: translate(-50%, 0); opacity: 1 } }`}</style>
    </div>
  );
}

export function SummaryStat({ theme, count, label, color }) {
  return (
    <div style={{ flex: 1, padding: 12, background: theme.surface, borderRadius: 14, border: `1px solid ${theme.border}`, textAlign: "center" }}>
      <div style={{ fontSize: 22, fontWeight: 800, color, lineHeight: 1 }}>{count}</div>
      <div style={{ fontSize: 11, color: theme.sub, fontWeight: 600, marginTop: 4, textTransform: "uppercase", letterSpacing: 0.5 }}>{label}</div>
    </div>
  );
}

export function FilterGroup({ theme, label, icon, active, onToggle }) {
  return (
    <label style={{
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "10px 12px", borderRadius: 12,
      background: active ? `${theme.primary}10` : "transparent",
      cursor: "pointer", marginBottom: 4,
    }}>
      <span style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 14, fontWeight: 600 }}>
        <span style={{ width: 32, height: 32, borderRadius: 9, background: active ? theme.primary : theme.elev, color: active ? "#fff" : theme.sub, display: "grid", placeItems: "center" }}>
          <Icon name={icon} size={16}/>
        </span>
        {label}
      </span>
      <Switch theme={theme} checked={active} onChange={onToggle}/>
    </label>
  );
}

export function SeatCard({ seat, theme, t, bookable, reserved, onReserve, reported, onReport, onNavigate }) {
  const occ = seat.status === "occupied";
  return (
    <div style={{
      background: theme.surface, borderRadius: 16, overflow: "hidden",
      marginBottom: 12, border: `1px solid ${reserved ? theme.good : theme.border}`,
      opacity: occ ? 0.7 : 1,
      transition: "border-color 0.2s",
    }}>
      {/* Photo banner */}
      <div style={{ position: "relative" }}>
        <PhotoPlaceholder theme={theme} kind={seat.photo} w="100%" h={120}/>
        <div style={{ position: "absolute", top: 10, left: 10 }}>
          <StatusPill theme={theme} kind={occ ? "occupied" : "available"}>
            {occ ? t("occupied") : t("available")}
          </StatusPill>
        </div>
        <div style={{
          position: "absolute", bottom: 10, right: 10,
          background: "rgba(0,0,0,0.45)", color: "#fff",
          padding: "4px 9px", borderRadius: 999, fontSize: 11, fontWeight: 700,
          display: "flex", alignItems: "center", gap: 4,
        }}>
          <Icon name="users" size={12}/> {seat.capacity} • {seat.walk} {t("min")}
        </div>
      </div>

      <div style={{ padding: 14 }}>
        <div style={{ fontWeight: 700, fontSize: 15 }}>{seat.name}</div>
        <div style={{ fontSize: 12, color: theme.sub, marginTop: 2 }}>{seat.id}</div>

        <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 10, flexWrap: "wrap" }}>
          {seat.power && <Tag theme={theme} icon="plug">{t("filterPower")}</Tag>}
          {seat.ac && <Tag theme={theme} icon="snow">{t("filterAC")}</Tag>}
          {seat.wifi === "strong" && <Tag theme={theme} icon="wifi">{t("filterWifi")}</Tag>}
          {seat.noise === "quiet" && <Tag theme={theme} icon="quiet">{t("filterQuiet")}</Tag>}
          {seat.noise === "social" && <Tag theme={theme} icon="volume">{t("filterSocial")}</Tag>}
          <div style={{ marginLeft: "auto" }}>
            {reported ? (
              <div style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 11, color: theme.good, fontWeight: 700 }}>
                <Icon name="check" size={12}/> {t("statusReported")}
              </div>
            ) : (
              <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                <button onClick={() => onReport(true)} title={t("confirmAccurate")} style={{
                  width: 24, height: 24, borderRadius: 7, border: `1px solid ${theme.border}`,
                  background: "transparent", color: theme.good, cursor: "pointer",
                  display: "grid", placeItems: "center",
                }}><Icon name="check" size={12}/></button>
                <button onClick={() => onReport(false)} title={t("confirmWrong")} style={{
                  width: 24, height: 24, borderRadius: 7, border: `1px solid ${theme.border}`,
                  background: "transparent", color: theme.bad, cursor: "pointer",
                  display: "grid", placeItems: "center",
                }}><Icon name="close" size={12}/></button>
              </div>
            )}
          </div>
        </div>

        {/* Actions */}
        <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
          <button onClick={onNavigate} style={{
            flex: 1, padding: "10px 12px", borderRadius: 10,
            background: theme.elev, color: theme.text,
            border: `1px solid ${theme.border}`,
            fontSize: 13, fontWeight: 700, cursor: "pointer",
            display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
          }}>
            <Icon name="compass" size={14}/> {t("reserve")}
          </button>
          {!occ && bookable && (
            <button onClick={onReserve} disabled={reserved} style={{
              flex: 1, padding: "10px 12px", borderRadius: 10,
              background: reserved ? `${theme.good}1F` : theme.primary,
              color: reserved ? theme.good : "#fff",
              border: reserved ? `1px solid ${theme.good}55` : "none",
              cursor: reserved ? "default" : "pointer",
              fontSize: 13, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
              transition: "all 0.15s",
            }}>
              {reserved ? <><Icon name="check" size={14}/> Reserved</> : <>Reserve <Icon name="arrow-right" size={14}/></>}
            </button>
          )}
          {!bookable && (
            <div style={{
              flex: 1, padding: "10px 12px", borderRadius: 10,
              background: theme.elev, color: theme.sub,
              fontSize: 12, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", gap: 6, whiteSpace: "nowrap",
            }}>
              <Icon name="users" size={12}/> {t("walkInSeating")}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
