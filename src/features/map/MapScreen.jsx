import React from "react";
import { Icon } from "../../components/Icon.jsx";
import { Btn, StatusDot, Switch } from "../../components/ui.jsx";
import { TopDownMap } from "./TopDownMap.jsx";
import { VideoScrub360 } from "./VideoScrub360.jsx";
import { pressable } from "../../lib/pressable.js";

// Three.js is large, so hosted builds fetch it only when the map is opened.
const Map3D = React.lazy(() => import("./Map3D.jsx").then(m => ({ default: m.Map3D })));
const StreetView360 = React.lazy(() => import("./StreetView360.jsx").then(m => ({ default: m.StreetView360 })));

// ---- MAP ----
export function MapScreen({ theme, t, user, tweaks, goto, addPoints, setSeatFocus, navTarget, onClearNavTarget }) {
  const [layers, setLayers] = React.useState({ seats: true, friends: true, facilities: true, route: true });
  const [selected, setSelected] = React.useState(null);
  const [showLayers, setShowLayers] = React.useState(false);
  const [show360, setShow360] = React.useState(false);
  const [searchOpen, setSearchOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const [level, setLevel] = React.useState("G");
  const [routeMode, setRouteMode] = React.useState("lift"); // lift | escalator | stairs
  const [oku, setOku] = React.useState(false);
  const [navTo, setNavTo] = React.useState(null); // active navigation destination zone id
  const [arrived, setArrived] = React.useState(false);
  const [no3d, setNo3d] = React.useState(false); // WebGL missing or blocked
  const variant = no3d ? "topdown" : tweaks.mapVariant || "3d";

  // Real Sunway University stack: L12 → L1, then M2, M1, G (main foyer), LG, LG2, LG3
  const LEVELS = ["L12","L11","L10","L9","L8","L7","L6","L5","L4","L3","L2","L1","M2","M1","G","LG","LG2","LG3"];

  const zoneInfo = {
    starbucks: { name: "Starbucks", crowd: t("crowdMed"), seats: 4, walk: "2 min", floor: "M1", level: "M1", color: "#16A34A", accessible: true },
    originals: { name: "Sunway Originals", crowd: t("crowdLow"), seats: 0, walk: "1 min", floor: "G", level: "G", color: "#DC2626", accessible: true },
    cafeteria: { name: "Cafeteria", crowd: t("crowdHigh"), seats: 12, walk: "2 min", floor: "G", level: "G", color: "#F59E0B", accessible: true },
    library: { name: "Library Entrance", crowd: t("crowdLow"), seats: 24, walk: "2 min", floor: "G", level: "G", color: "#60A5FA", accessible: true },
    info: { name: "Info Counter", crowd: t("crowdLow"), seats: 0, walk: "1 min", floor: "G", level: "G", color: "#A78BFA", accessible: true },
    fresco: { name: "Fresco Cafe", crowd: t("crowdMed"), seats: 3, walk: "1 min", floor: "G", level: "G", color: "#EC4899", accessible: true },
  };

  // Coming from Seat Finder's "Navigate" action — auto-select and start navigation
  React.useEffect(() => {
    if (navTarget && zoneInfo[navTarget]) {
      setSelected(navTarget);
      setLevel(zoneInfo[navTarget].level);
      setNavTo(navTarget);
      setArrived(false);
      onClearNavTarget && onClearNavTarget();
    }
    // Runs only when a new target arrives; zoneInfo is rebuilt every render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [navTarget]);

  return (
    <div style={{ position: "absolute", inset: 0, background: theme.bg, color: theme.text, overflow: "hidden" }}>
      {/* 3D canvas */}
      <div style={{ position: "absolute", inset: 0, background: theme.dark ? "linear-gradient(180deg, #0a0a0f 0%, #1a1410 100%)" : "linear-gradient(180deg, #E0F2FE 0%, #FEF3C7 100%)" }}>
        {variant === "3d" && <React.Suspense fallback={null}><Map3D theme={theme} layers={layers} onZoneSelect={setSelected} onUnavailable={() => setNo3d(true)} paused={show360 || searchOpen}/></React.Suspense>}
        {variant === "topdown" && <TopDownMap theme={theme} layers={layers} onSelect={setSelected} selected={selected} zones={zoneInfo} navTarget={navTo}/>}
      </div>

      {/* Top header — floating */}
      <div style={{ position: "absolute", top: 50, left: 12, right: 12, zIndex: 10, display: "flex", gap: 8 }}>
        <button onClick={() => setSearchOpen(true)} style={{
          flex: 1, background: theme.dark ? "rgba(0,0,0,0.55)" : "rgba(255,255,255,0.85)",
          backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)",
          borderRadius: 14, padding: "10px 14px",
          display: "flex", alignItems: "center", gap: 10,
          border: `1px solid ${theme.dark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.06)"}`,
          color: theme.text, cursor: "pointer", textAlign: "left",
        }}>
          <Icon name="search" size={18}/>
          <span style={{ fontSize: 14, color: theme.sub }}>{t("searchPlaceholder")}</span>
        </button>
        <button aria-label={t("layers")} aria-expanded={showLayers} onClick={() => setShowLayers(!showLayers)} style={{
          width: 44, height: 44, borderRadius: 14,
          background: theme.dark ? "rgba(0,0,0,0.55)" : "rgba(255,255,255,0.85)",
          color: theme.text, cursor: "pointer", display: "grid", placeItems: "center",
          backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)",
          border: `1px solid ${theme.dark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.06)"}`,
        }}><Icon name="layers" size={20}/></button>
      </div>

      {/* Floor label */}
      <div style={{ position: "absolute", top: 105, left: 12, zIndex: 10 }}>
        <div style={{
          background: theme.dark ? "rgba(0,0,0,0.6)" : "rgba(255,255,255,0.9)",
          backdropFilter: "blur(20px)",
          padding: "6px 12px", borderRadius: 999,
          fontSize: 12, fontWeight: 700,
          display: "flex", alignItems: "center", gap: 6,
          color: theme.text,
        }}>
          <Icon name="compass" size={14}/> Foyer • {level === "G" ? t("levelG") + " (G)" : t("levelSelect") + " " + level}
        </div>
      </div>

      {/* Right side controls — real Sunway level rail (scrollable) */}
      <div style={{ position: "absolute", right: 12, top: 160, zIndex: 10, display: "flex", flexDirection: "column", gap: 8, alignItems: "center" }}>
        <div style={{
          display: "flex", flexDirection: "column", gap: 4,
          maxHeight: 320, overflowY: "auto", padding: 4, borderRadius: 14,
          background: theme.dark ? "rgba(0,0,0,0.45)" : "rgba(255,255,255,0.75)",
          backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)",
          border: `1px solid ${theme.dark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.06)"}`,
          scrollbarWidth: "none",
        }}>
          {LEVELS.map((lvl) => (
            <button key={lvl} onClick={() => setLevel(lvl)} style={{
              width: 36, height: 32, borderRadius: 9, flexShrink: 0,
              background: lvl === level ? theme.primary : (theme.dark ? "rgba(255,255,255,0.06)" : "rgba(255,255,255,0.9)"),
              color: lvl === level ? "#fff" : theme.text,
              border: lvl === level ? "none" : `1px solid ${theme.dark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.06)"}`,
              fontSize: 10, fontWeight: 800, cursor: "pointer",
            }}>{lvl}</button>
          ))}
        </div>
        <button style={{
          width: 36, height: 36, borderRadius: 10,
          background: theme.dark ? "rgba(0,0,0,0.55)" : "rgba(255,255,255,0.9)",
          color: theme.text, cursor: "pointer", display: "grid", placeItems: "center",
          backdropFilter: "blur(20px)",
          border: `1px solid ${theme.dark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.08)"}`,
        }} aria-label={t("recenter")} onClick={() => setLevel("G")}><Icon name="locate" size={18}/></button>
      </div>

      {/* Variant switcher */}
      <div style={{ position: "absolute", left: 12, bottom: 120, zIndex: 10 }}>
        <div style={{
          background: theme.dark ? "rgba(0,0,0,0.6)" : "rgba(255,255,255,0.92)",
          padding: 4, borderRadius: 999,
          backdropFilter: "blur(20px)",
          display: "flex", gap: 2,
          border: `1px solid ${theme.dark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.08)"}`,
        }}>
          {[{k:"3d",l:"3D"},{k:"topdown",l:"2D"}].map(v => (
            <button key={v.k} onClick={() => tweaks.setTweak && tweaks.setTweak("mapVariant", v.k)} style={{
              padding: "6px 12px", borderRadius: 999, border: "none",
              background: variant === v.k ? theme.primary : "transparent",
              color: variant === v.k ? "#fff" : theme.text,
              fontSize: 11, fontWeight: 700, cursor: "pointer",
            }}>{v.l}</button>
          ))}
        </div>
      </div>

      {/* Layers popover */}
      {showLayers && (
        <div style={{ position: "absolute", top: 104, right: 12, zIndex: 20, width: 200,
          background: theme.surface, border: `1px solid ${theme.border}`, borderRadius: 14, padding: 12,
          boxShadow: "0 12px 40px rgba(0,0,0,0.18)",
        }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: theme.sub, textTransform: "uppercase", letterSpacing: 0.6, marginBottom: 8 }}>{t("layers")}</div>
          {[
            { k: "seats", l: t("layerSeats"), c: theme.available },
            { k: "friends", l: t("layerFriends"), c: theme.rose },
            { k: "facilities", l: t("layerFacilities"), c: theme.accent },
            { k: "route", l: t("layerRoute"), c: theme.link },
          ].map(o => (
            <label key={o.k} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "6px 0", cursor: "pointer" }}>
              <span style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, fontWeight: 600 }}>
                <StatusDot color={o.c}/> {o.l}
              </span>
              <input type="checkbox" checked={layers[o.k]} onChange={(e) => setLayers(p => ({ ...p, [o.k]: e.target.checked }))} style={{ accentColor: theme.primary }}/>
            </label>
          ))}
        </div>
      )}

      {/* Bottom sheet — zone info or instructions */}
      {navTo ? null : selected ? (
        <div style={{
          position: "absolute", left: 0, right: 0, bottom: 80, zIndex: 15,
          background: theme.surface, borderTopLeftRadius: 24, borderTopRightRadius: 24,
          padding: "14px 18px 18px",
          boxShadow: "0 -10px 30px rgba(0,0,0,0.1)",
          borderTop: `1px solid ${theme.border}`,
        }}>
          <div style={{ width: 40, height: 5, borderRadius: 3, background: theme.border, margin: "0 auto 12px" }}/>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 50, height: 50, borderRadius: 14, background: `${zoneInfo[selected].color}22`, color: zoneInfo[selected].color, display: "grid", placeItems: "center" }}>
              <Icon name="door" size={24}/>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 17, fontWeight: 800 }}>{zoneInfo[selected].name}</div>
              <div style={{ fontSize: 12, color: theme.sub, marginTop: 2 }}>{zoneInfo[selected].floor} • {zoneInfo[selected].walk} • {zoneInfo[selected].crowd}</div>
            </div>
            <button aria-label="Close" onClick={() => setSelected(null)} style={{
              width: 32, height: 32, borderRadius: 10, border: "none", background: theme.elev, color: theme.sub, cursor: "pointer", display: "grid", placeItems: "center",
            }}><Icon name="close" size={18}/></button>
          </div>
          {zoneInfo[selected].seats > 0 && (
            <div {...pressable(() => { setSeatFocus && setSeatFocus(zoneInfo[selected].name); goto("seatfinder"); })} style={{
              marginTop: 12, padding: 10, background: theme.elev, borderRadius: 12,
              display: "flex", justifyContent: "space-between", alignItems: "center",
              cursor: "pointer", border: `1px solid ${theme.border}`,
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 36, height: 36, borderRadius: 10, background: `${theme.available}1F`, color: theme.available, display: "grid", placeItems: "center", flexShrink: 0 }}>
                  <Icon name="seat" size={18}/>
                </div>
                <div>
                  <div style={{ fontSize: 11, color: theme.sub, fontWeight: 600 }}>{t("available")}</div>
                  <div style={{ fontSize: 16, fontWeight: 800, color: theme.available }}>{zoneInfo[selected].seats} {t("seatsLeft")}</div>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 6, color: theme.link, fontSize: 12, fontWeight: 700 }}>
                {t("qaSeat")} <Icon name="chevron-right" size={16}/>
              </div>
            </div>
          )}

          {/* Route options — how to get there + OKU accessible route */}
          {(() => {
            const dest = zoneInfo[selected].level;
            const sameLvl = dest === level;
            const modes = [
              { k: "lift", label: t("byLift"), icon: "door", accessible: true },
              { k: "escalator", label: t("byEscalator"), icon: "layers", accessible: false },
              { k: "stairs", label: t("byStairs"), icon: "more", accessible: false },
            ];
            const effectiveMode = oku ? "lift" : routeMode;
            return (
              <div style={{ marginTop: 12, padding: 12, background: theme.elev, borderRadius: 12 }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
                  <div style={{ fontSize: 11, fontWeight: 700, color: theme.sub, textTransform: "uppercase", letterSpacing: 0.5 }}>{t("routeOptions")}</div>
                  <div style={{ fontSize: 11, fontWeight: 600, color: theme.sub }}>
                    {sameLvl ? t("sameLevel") : t("changeLevel").replace("{mode}", modes.find(m=>m.k===effectiveMode).label) + " " + dest}
                  </div>
                </div>

                {/* Transport chips */}
                <div style={{ display: "flex", gap: 6, marginBottom: 8, opacity: sameLvl ? 0.45 : 1 }}>
                  {modes.map(m => {
                    const disabled = oku && !m.accessible;
                    const active = effectiveMode === m.k;
                    return (
                      <button key={m.k} disabled={disabled || sameLvl} onClick={() => setRouteMode(m.k)} style={{
                        flex: 1, padding: "9px 6px", borderRadius: 10,
                        border: `1.5px solid ${active ? theme.primary : theme.border}`,
                        background: active ? theme.primary : theme.surface,
                        color: disabled ? theme.sub : (active ? "#fff" : theme.text),
                        fontSize: 12, fontWeight: 700, cursor: (disabled || sameLvl) ? "not-allowed" : "pointer",
                        textDecoration: disabled ? "line-through" : "none",
                        display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 5,
                      }}>
                        <Icon name={m.icon} size={14}/> {m.label}
                      </button>
                    );
                  })}
                </div>

                {/* OKU accessible toggle */}
                <div onClick={() => setOku(!oku)} style={{
                  width: "100%", display: "flex", alignItems: "center", gap: 10,
                  padding: "10px 12px", borderRadius: 10, cursor: "pointer",
                  background: oku ? `${theme.primary}15` : theme.surface,
                  border: `1.5px solid ${oku ? theme.primary : theme.border}`,
                }}>
                  <div style={{ width: 30, height: 30, borderRadius: 8, background: oku ? theme.primary : theme.elev, color: oku ? "#fff" : theme.sub, display: "grid", placeItems: "center", flexShrink: 0 }}>
                    <Icon name="accessible" size={18}/>
                  </div>
                  <div style={{ flex: 1, textAlign: "left" }}>
                    <div style={{ fontSize: 13, fontWeight: 700, color: theme.text }}>{t("okuRoute")}</div>
                    <div style={{ fontSize: 10.5, color: theme.sub, lineHeight: 1.3 }}>{oku ? t("okuNote") : t("okuOn")}</div>
                  </div>
                  <Switch theme={theme} checked={oku} onChange={() => setOku(!oku)}/>
                </div>
              </div>
            );
          })()}
          {/* 360° + Navigate row */}
          <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
            <button onClick={() => setShow360(true)} style={{
              flex: 1, padding: "12px 14px", borderRadius: 12,
              background: theme.elev, color: theme.text,
              border: `1.5px solid ${theme.border}`,
              fontSize: 13, fontWeight: 700, cursor: "pointer",
              display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 6,
            }}><Icon name="compass" size={16}/> {t("view360")}</button>
            <Btn theme={theme} onClick={() => { setNavTo(selected); setArrived(false); }} style={{ flex: 1 }} icon={<Icon name="arrow-right" size={16}/>}>{t("reserve")}</Btn>
          </div>
        </div>
      ) : (
        <div style={{ position: "absolute", left: 12, right: 12, bottom: 90, zIndex: 5, display: "flex", justifyContent: "center" }}>
          <div style={{
            background: theme.dark ? "rgba(0,0,0,0.6)" : "rgba(255,255,255,0.92)",
            padding: "8px 14px", borderRadius: 999,
            fontSize: 12, fontWeight: 600,
            color: theme.text,
            backdropFilter: "blur(20px)",
            border: `1px solid ${theme.dark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.06)"}`,
          }}>{t("tapBuilding")}</div>
        </div>
      )}

      {/* Floating 360 hint button when nothing selected */}
      {!selected && (
        <button onClick={() => setShow360(true)} style={{
          position: "absolute", right: 12, bottom: 96, zIndex: 12,
          padding: "10px 14px", borderRadius: 999,
          background: theme.primary, color: "#fff", border: "none",
          fontSize: 12, fontWeight: 800, cursor: "pointer",
          display: "inline-flex", alignItems: "center", gap: 6,
          boxShadow: `0 6px 20px ${theme.primary}66`,
        }}><Icon name="compass" size={16}/> {t("view360")}</button>
      )}

      {/* 360 modal — use real video for Fresco, procedural sphere for everything else */}
      {show360 && (selected === "fresco"
        ? <VideoScrub360 location={zoneInfo[selected]} onClose={() => setShow360(false)}/>
        : <React.Suspense fallback={null}><StreetView360 t={t} location={selected ? {...zoneInfo[selected], id: selected} : { name: t("floor"), id: "foyer" }} onClose={() => setShow360(false)}/></React.Suspense>
      )}

      {/* Navigation route overlay */}
      {navTo && (() => {
        const dest = zoneInfo[navTo];
        const levelChange = dest.level !== "G";
        const mode = oku ? "lift" : routeMode;
        const modeLabel = mode === "lift" ? t("byLift") : mode === "escalator" ? t("byEscalator") : t("byStairs");
        const modeIcon = mode === "lift" ? "door" : mode === "escalator" ? "layers" : "more";
        const baseMin = parseInt(dest.walk) || 2;
        const etaMin = baseMin + (levelChange ? 2 : 0);
        const distM = etaMin * 55;
        // Build turn-by-turn steps
        const steps = [{ icon: "locate", title: t("stepStart"), sub: t("startPoint"), color: theme.link }];
        if (levelChange) {
          steps.push({ icon: modeIcon, title: `${t("stepWalkTo")} ${modeLabel}`, sub: "~30 m", color: theme.sub });
          steps.push({ icon: modeIcon, title: `${t("stepTake")} ${modeLabel}`, sub: `${t("stepToLevel")} ${dest.level}`, color: oku ? theme.good : theme.accent, oku });
        }
        steps.push({ icon: "door", title: `${t("stepArrive")} ${dest.name}`, sub: dest.floor, color: dest.color, last: true });

        return (
          <>
            {/* Top navigating banner */}
            <div style={{ position: "absolute", top: 50, left: 12, right: 12, zIndex: 60 }}>
              <div style={{
                background: `linear-gradient(135deg, ${theme.primary}, ${theme.primaryDeep || theme.primary})`,
                color: "#fff", borderRadius: 16, padding: "12px 14px",
                display: "flex", alignItems: "center", gap: 12,
                boxShadow: `0 8px 24px ${theme.primary}55`,
              }}>
                <div style={{ width: 40, height: 40, borderRadius: 12, background: "rgba(255,255,255,0.2)", display: "grid", placeItems: "center", flexShrink: 0 }}>
                  <Icon name={oku ? "accessible" : "compass"} size={22}/>
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 11, opacity: 0.85, fontWeight: 700, textTransform: "uppercase", letterSpacing: 0.5 }}>{t("navTo")}</div>
                  <div style={{ fontSize: 16, fontWeight: 800, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{dest.name}</div>
                </div>
                <div style={{ textAlign: "right", flexShrink: 0 }}>
                  <div style={{ fontSize: 18, fontWeight: 800, lineHeight: 1 }}>{etaMin}<span style={{ fontSize: 11, fontWeight: 600 }}>{t("min")}</span></div>
                  <div style={{ fontSize: 11, opacity: 0.85 }}>{distM} m</div>
                </div>
              </div>
            </div>

            {/* Bottom route panel */}
            <div style={{
              position: "absolute", left: 0, right: 0, bottom: 80, zIndex: 60,
              background: theme.surface, borderTopLeftRadius: 24, borderTopRightRadius: 24,
              padding: "14px 18px 18px",
              boxShadow: "0 -10px 30px rgba(0,0,0,0.12)", borderTop: `1px solid ${theme.border}`,
              maxHeight: 360, overflowY: "auto",
            }}>
              <div style={{ width: 40, height: 5, borderRadius: 3, background: theme.border, margin: "0 auto 14px" }}/>

              {arrived ? (
                <div style={{ textAlign: "center", padding: "10px 0 4px" }}>
                  <div style={{ width: 64, height: 64, borderRadius: 20, background: `${theme.good}22`, color: theme.good, display: "grid", placeItems: "center", margin: "0 auto 12px" }}>
                    <Icon name="check" size={36}/>
                  </div>
                  <div style={{ fontSize: 19, fontWeight: 800 }}>{t("arrived")}</div>
                  <div style={{ fontSize: 13, color: theme.sub, marginTop: 4 }}>{dest.name} · {t("arrivedSub")}</div>
                  {tweaks.gamification && !user.guest && (
                    <div style={{ display: "inline-flex", alignItems: "center", gap: 6, marginTop: 12, padding: "6px 14px", borderRadius: 999, background: `${theme.accent}22`, color: "#B45309", fontSize: 13, fontWeight: 800 }}>
                      <Icon name="sparkle" size={16}/> {t("earnedNav")}
                    </div>
                  )}
                  <Btn theme={theme} full onClick={() => { setNavTo(null); setArrived(false); setSelected(null); }} style={{ marginTop: 16 }}>{t("endNav")}</Btn>
                </div>
              ) : (
                <>
                  {oku && (
                    <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 12px", borderRadius: 10, background: `${theme.good}15`, color: theme.good, fontSize: 12, fontWeight: 700, marginBottom: 12 }}>
                      <Icon name="accessible" size={16}/> {t("stepFree")}
                    </div>
                  )}
                  {/* Turn-by-turn steps */}
                  <div style={{ position: "relative" }}>
                    {steps.map((s, i) => (
                      <div key={i} style={{ display: "flex", gap: 12, paddingBottom: i < steps.length - 1 ? 18 : 0, position: "relative" }}>
                        {/* connector line */}
                        {i < steps.length - 1 && (
                          <div style={{ position: "absolute", left: 17, top: 36, bottom: 0, width: 2, background: theme.border }}/>
                        )}
                        <div style={{ width: 36, height: 36, borderRadius: 11, background: `${s.color}1F`, color: s.color, display: "grid", placeItems: "center", flexShrink: 0, zIndex: 1, border: `2px solid ${theme.surface}` }}>
                          <Icon name={s.icon} size={18}/>
                        </div>
                        <div style={{ flex: 1, paddingTop: 2 }}>
                          <div style={{ fontSize: 14, fontWeight: 700 }}>{s.title}</div>
                          <div style={{ fontSize: 12, color: theme.sub, marginTop: 1 }}>{s.sub}</div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div style={{ display: "flex", gap: 8, marginTop: 16 }}>
                    <button onClick={() => { setNavTo(null); }} style={{
                      flex: 1, padding: "13px 14px", borderRadius: 12,
                      background: theme.elev, color: theme.text, border: `1.5px solid ${theme.border}`,
                      fontSize: 14, fontWeight: 700, cursor: "pointer",
                    }}>{t("endNav")}</button>
                    <Btn theme={theme} full onClick={() => { setArrived(true); if (addPoints) addPoints(5); }} icon={<Icon name="check" size={16}/>} style={{ flex: 1.4 }}>{t("startNav")}</Btn>
                  </div>
                </>
              )}
            </div>
          </>
        );
      })()}

      {/* Search overlay */}
      {searchOpen && (() => {
        const q = query.trim().toLowerCase();
        const allResults = Object.keys(zoneInfo).map(id => ({ id, ...zoneInfo[id] }));
        const results = q
          ? allResults.filter(r => r.name.toLowerCase().includes(q) || r.id.includes(q))
          : allResults;
        return (
          <div style={{ position: "absolute", inset: 0, zIndex: 200, background: theme.bg, color: theme.text, display: "flex", flexDirection: "column", animation: "searchFade 0.2s ease-out" }}>
            <div style={{ padding: "50px 12px 10px", display: "flex", gap: 8, alignItems: "center" }}>
              <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 10, padding: "11px 14px", background: theme.elev, borderRadius: 14, border: `1.5px solid ${theme.primary}` }}>
                <Icon name="search" size={18}/>
                <input autoFocus value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t("searchPlaceholder")} style={{ flex: 1, border: "none", outline: "none", background: "transparent", color: theme.text, fontSize: 15, fontWeight: 500, minWidth: 0 }}/>
                {query && <button onClick={() => setQuery("")} style={{ background: "transparent", border: "none", color: theme.sub, cursor: "pointer", padding: 0, display: "grid" }}><Icon name="close" size={16}/></button>}
              </div>
              <button onClick={() => { setSearchOpen(false); setQuery(""); }} style={{ background: "transparent", border: "none", color: theme.link, fontSize: 14, fontWeight: 700, cursor: "pointer" }}>{t("cancel") || "Cancel"}</button>
            </div>
            <div style={{ flex: 1, overflow: "auto", padding: "6px 12px 20px" }}>
              {!q && <div style={{ fontSize: 11, fontWeight: 700, color: theme.sub, textTransform: "uppercase", letterSpacing: 0.6, padding: "8px 6px" }}>All locations</div>}
              {results.length === 0 && (
                <div style={{ textAlign: "center", padding: "50px 20px", color: theme.sub }}>
                  <Icon name="search" size={36}/>
                  <div style={{ fontSize: 14, fontWeight: 600, marginTop: 10 }}>No locations match "{query}"</div>
                </div>
              )}
              {results.map(r => (
                <button key={r.id} onClick={() => { setSelected(r.id); setSearchOpen(false); setQuery(""); }} style={{
                  width: "100%", display: "flex", alignItems: "center", gap: 12, padding: "12px 12px",
                  background: "transparent", border: "none", borderBottom: `1px solid ${theme.border}`,
                  cursor: "pointer", textAlign: "left", color: theme.text,
                }}>
                  <div style={{ width: 44, height: 44, borderRadius: 12, background: `${r.color}1F`, color: r.color, display: "grid", placeItems: "center", flexShrink: 0 }}>
                    <Icon name="door" size={20}/>
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 15, fontWeight: 700 }}>{r.name}</div>
                    <div style={{ fontSize: 12, color: theme.sub, marginTop: 2 }}>{r.floor} • {r.walk} • {r.seats > 0 ? `${r.seats} ${t("seatsLeft")}` : r.crowd}</div>
                  </div>
                  <Icon name="arrow-right" size={18}/>
                </button>
              ))}
            </div>
            <style>{`@keyframes searchFade { from { opacity: 0; transform: translateY(-8px) } to { opacity: 1; transform: translateY(0) } }`}</style>
          </div>
        );
      })()}
    </div>
  );
}
