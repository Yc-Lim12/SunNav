import React from "react";
import { Icon } from "../../components/Icon.jsx";
import { Btn, Card, Input, ScreenHeader } from "../../components/ui.jsx";
import { trCat, trDept, trRole } from "./directoryI18n.js";
import { DEPTS } from "./staffData.js";
import { useToast } from "../../hooks/useToast.js";
import { pressable } from "../../lib/pressable.js";

export function DirectoryScreen({ theme, t, lang }) {
  const [search, setSearch] = React.useState("");
  const [selected, setSelected] = React.useState(null);
  const [openCat, setOpenCat] = React.useState(null);
  const [openDepts, setOpenDepts] = React.useState({ "Sunway Diploma Studies (SDS)": true });
  const [showFilter, setShowFilter] = React.useState(false);
  const [activeFilter, setActiveFilter] = React.useState(null);

  const toggleDept = (name, group) => {
    setOpenDepts(prev => {
      const willOpen = !prev[name];
      const next = { ...prev, [name]: willOpen };
      if (willOpen) {
        if (name === "Sunway Diploma Studies (SDS)") setOpenCat(null);
        if (group) group.forEach(n => { if (n !== name) next[n] = false; });
      }
      return next;
    });
  };

  const allStaff = DEPTS.flatMap(d => d.staff.map(s => ({ ...s, dept: d.name, cat: d.cat, location: d.location, color: d.color })));

  const filtered = search ? allStaff.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.role.toLowerCase().includes(search.toLowerCase()) ||
    s.dept.toLowerCase().includes(search.toLowerCase()) ||
    trDept(s.dept, lang).toLowerCase().includes(search.toLowerCase()) ||
    trRole(s.role, lang).toLowerCase().includes(search.toLowerCase())
  ) : null;

  const sds = DEPTS.find(d => d.cat === "sds");
  const otherCats = ["academic", "student", "corporate"].map(key => ({ key, depts: DEPTS.filter(d => d.cat === key) }));

  const filterOptions = [
    { key: "sds", label: trDept(sds.name, lang), color: sds.color, icon: "star" },
    ...otherCats.map(({ key, depts }) => ({ key, label: trCat(key, lang), color: theme.link, icon: "layers", count: depts.length })),
  ];
  const activeFilterOpt = filterOptions.find(o => o.key === activeFilter);

  function jumpTo(key) {
    if (key === "sds") {
      setOpenDepts(prev => ({ ...prev, [sds.name]: true }));
      setOpenCat(null);
    } else {
      setOpenCat(key);
      setOpenDepts(prev => ({ ...prev, [sds.name]: false }));
    }
    setActiveFilter(key);
    setShowFilter(false);
  }

  if (selected) {
    return <StaffDetail staff={selected} theme={theme} t={t} lang={lang} onBack={() => setSelected(null)}/>;
  }

  return (
    <div style={{ position: "absolute", inset: 0, background: theme.bg, color: theme.text, overflow: "auto", paddingBottom: 100 }}>
      <ScreenHeader theme={theme} title={t("directory")} large/>
      <div style={{ padding: "0 16px 10px", display: "flex", gap: 8 }}>
        <div style={{ flex: 1 }}>
          <Input theme={theme} icon={<Icon name="search" size={18}/>} placeholder={t("searchPlaceholder")} value={search} onChange={setSearch}/>
        </div>
        <button onClick={() => setShowFilter(true)} style={{
          width: 44, height: 44, borderRadius: 14, border: `1px solid ${theme.border}`,
          background: activeFilter ? `${theme.primary}1A` : theme.surface,
          color: activeFilter ? theme.primary : theme.sub,
          display: "grid", placeItems: "center", cursor: "pointer", flexShrink: 0,
        }}><Icon name="layers" size={18}/></button>
      </div>

      {activeFilter && !filtered && (
        <div style={{ padding: "0 16px 10px" }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            background: `${activeFilterOpt.color}1A`, border: `1px solid ${activeFilterOpt.color}44`,
            borderRadius: 12, padding: "6px 10px",
          }}>
            <span style={{ fontSize: 12, fontWeight: 700, color: activeFilterOpt.color }}>{t("viewingCategory")}: {activeFilterOpt.label}</span>
            <button onClick={() => setActiveFilter(null)} style={{ background: "transparent", border: "none", color: activeFilterOpt.color, cursor: "pointer", display: "grid", placeItems: "center", padding: 0 }}>
              <Icon name="close" size={14}/>
            </button>
          </div>
        </div>
      )}

      <div style={{ padding: "0 16px" }}>
        {filtered ? (
          <>
            {filtered.length > 0 ? filtered.map(s => <StaffRow key={`${s.dept}/${s.email}`} s={s} onClick={() => setSelected(s)} theme={theme} lang={lang}/>) :
              <Card theme={theme} style={{ textAlign: "center", padding: 30 }}>
                <div style={{ fontSize: 14, color: theme.sub }}>No results for "{search}"</div>
              </Card>}
          </>
        ) : (
          <>
            {/* Featured: the student's own school is pinned to the top with an honest reason why */}
            <div style={{ marginBottom: 18 }}>
              <div {...pressable(() => toggleDept(sds.name))} style={{
                display: "flex", alignItems: "center", gap: 10, marginBottom: 10, padding: "12px 14px",
                background: `linear-gradient(135deg, ${sds.color}26, ${sds.color}08)`,
                border: `1px solid ${sds.color}44`, borderRadius: 16, cursor: "pointer",
              }}>
                <div style={{ width: 38, height: 38, borderRadius: 12, background: sds.color, color: "#fff", display: "grid", placeItems: "center", flexShrink: 0 }}>
                  <Icon name="star" size={18}/>
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 10, fontWeight: 800, color: sds.color, letterSpacing: 0.6, textTransform: "uppercase" }}>
                    {lang === "ms" ? "Disematkan untuk anda" : lang === "zh" ? "为您置顶显示" : "Pinned for you"}
                  </div>
                  <div style={{ fontSize: 14, fontWeight: 800, marginTop: 2 }}>{trDept(sds.name, lang)}</div>
                  <div style={{ fontSize: 11, color: theme.sub, marginTop: 1, lineHeight: 1.4 }}>
                    {lang === "ms" ? "Dipaparkan dahulu kerana anda berdaftar dalam program Diploma" :
                     lang === "zh" ? "因为您注册的是文凭课程，所以优先显示" :
                     "Pinned here because you're enrolled in a Diploma programme"}
                  </div>
                </div>
                <div style={{ transform: openDepts[sds.name] ? "rotate(90deg)" : "rotate(0deg)", transition: "transform 0.2s", color: sds.color, flexShrink: 0 }}>
                  <Icon name="chevron-right" size={18}/>
                </div>
              </div>
              {openDepts[sds.name] && (
              <div style={{ paddingLeft: 2 }}>
                {sds.staff.map(s => <StaffRow key={s.name} s={{...s, dept: sds.name, cat: sds.cat, location: sds.location, color: sds.color}} onClick={() => setSelected({...s, dept: sds.name, cat: sds.cat, location: sds.location, color: sds.color})} theme={theme} lang={lang}/>)}
              </div>
              )}
            </div>

            {otherCats.map(({ key, depts: catDepts }) => {
              const totalStaff = catDepts.reduce((sum, d) => sum + d.staff.length, 0);
              const isOpen = openCat === key;
              return (
                <div key={key} style={{ marginBottom: 10 }}>
                  <div {...pressable(() => {
                    const willOpen = !isOpen;
                    setOpenCat(willOpen ? key : null);
                    if (willOpen) setOpenDepts(prev => ({ ...prev, [sds.name]: false }));
                  })} style={{
                    display: "flex", alignItems: "center", gap: 10, padding: "12px 14px",
                    background: theme.surface, borderRadius: 14, border: `1px solid ${theme.border}`,
                    cursor: "pointer",
                  }}>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 14, fontWeight: 800 }}>{trCat(key, lang)}</div>
                      <div style={{ fontSize: 11, color: theme.sub, marginTop: 2 }}>{catDepts.length} departments • {totalStaff} staff</div>
                    </div>
                    <div style={{ transform: isOpen ? "rotate(90deg)" : "rotate(0deg)", transition: "transform 0.2s", color: theme.sub, flexShrink: 0 }}>
                      <Icon name="chevron-right" size={18}/>
                    </div>
                  </div>
                  {isOpen && (
                    <div style={{ marginTop: 10, paddingLeft: 2 }}>
                      {catDepts.map(d => {
                        const deptOpen = !!openDepts[d.name];
                        return (
                        <div key={d.name} style={{ marginBottom: 10 }}>
                          <div {...pressable(() => toggleDept(d.name, catDepts.map(x => x.name)))} style={{ display: "flex", alignItems: "center", gap: 8, padding: "10px 12px", background: theme.surface, borderRadius: 12, border: `1px solid ${theme.border}`, cursor: "pointer" }}>
                            <div style={{ width: 4, height: 18, borderRadius: 2, background: d.color }}/>
                            <div style={{ flex: 1, minWidth: 0 }}>
                              <div style={{ fontSize: 13, fontWeight: 700 }}>{trDept(d.name, lang)}</div>
                              <div style={{ fontSize: 11, color: theme.sub, marginTop: 1 }}>{d.staff.length} {lang === "ms" ? "ahli" : lang === "zh" ? "位成员" : "members"}</div>
                            </div>
                            <div style={{ transform: deptOpen ? "rotate(90deg)" : "rotate(0deg)", transition: "transform 0.2s", color: theme.sub, flexShrink: 0 }}>
                              <Icon name="chevron-right" size={16}/>
                            </div>
                          </div>
                          {deptOpen && (
                            <div style={{ marginTop: 8, paddingLeft: 2 }}>
                              {d.staff.map(s => <StaffRow key={s.name} s={{...s, dept: d.name, cat: d.cat, location: d.location, color: d.color}} onClick={() => setSelected({...s, dept: d.name, cat: d.cat, location: d.location, color: d.color})} theme={theme} lang={lang}/>)}
                            </div>
                          )}
                        </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </>
        )}
      </div>

      {showFilter && (
        <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.55)", zIndex: 150, display: "flex", alignItems: "flex-end", animation: "dirFadeIn 0.2s ease" }}
             onClick={() => setShowFilter(false)}>
          <div onClick={(e) => e.stopPropagation()} style={{
            background: theme.surface, color: theme.text,
            width: "100%",
            borderTopLeftRadius: 28, borderTopRightRadius: 28,
            padding: "14px 20px 32px",
            maxHeight: "80%", overflowY: "auto",
            animation: "dirSlideUp 0.28s cubic-bezier(0.32,0.72,0,1)",
          }}>
            <div style={{ width: 40, height: 5, borderRadius: 3, background: theme.border, margin: "0 auto 14px" }}/>
            <div style={{ fontSize: 17, fontWeight: 800, marginBottom: 2 }}>{t("browseByCategory")}</div>
            <div style={{ fontSize: 12, color: theme.sub, marginBottom: 14 }}>{t("browseSub")}</div>
            {filterOptions.map(opt => (
              <div key={opt.key} {...pressable(() => jumpTo(opt.key))} style={{
                display: "flex", alignItems: "center", gap: 12, padding: "12px 14px",
                background: theme.elev, borderRadius: 14, border: `1px solid ${theme.border}`,
                marginBottom: 8, cursor: "pointer",
              }}>
                <div style={{ width: 36, height: 36, borderRadius: 11, background: `${opt.color}1F`, color: opt.color, display: "grid", placeItems: "center", flexShrink: 0 }}>
                  <Icon name={opt.icon} size={18}/>
                </div>
                <div style={{ flex: 1, fontSize: 13, fontWeight: 700 }}>{opt.label}</div>
                <Icon name="chevron-right" size={16}/>
              </div>
            ))}
            {activeFilter && (
              <button onClick={() => { setActiveFilter(null); setShowFilter(false); }} style={{
                width: "100%", padding: "12px 14px", borderRadius: 14, border: `1px solid ${theme.border}`,
                background: "transparent", color: theme.sub, fontSize: 13, fontWeight: 700, cursor: "pointer", marginTop: 4,
              }}>{t("showAllCategories")}</button>
            )}
          </div>
          <style>{`
            @keyframes dirSlideUp { from { transform: translateY(100%) } to { transform: translateY(0) } }
            @keyframes dirFadeIn { from { opacity: 0 } to { opacity: 1 } }
          `}</style>
        </div>
      )}
    </div>
  );
}

export function StaffRow({ s, onClick, theme, lang }) {
  return (
    <div {...pressable(onClick)} style={{
      background: theme.surface, borderRadius: 14, padding: 12,
      marginBottom: 8, border: `1px solid ${theme.border}`,
      display: "flex", alignItems: "center", gap: 12, cursor: "pointer",
    }}>
      <div style={{ width: 46, height: 46, borderRadius: 14, background: `linear-gradient(135deg, ${s.color}, ${s.color}AA)`, color: "#fff", display: "grid", placeItems: "center", fontWeight: 700, fontSize: 16 }}>{s.img || s.name[0]}</div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontWeight: 700, fontSize: 14, lineHeight: 1.2 }}>{s.name}</div>
        <div style={{ fontSize: 12, color: theme.sub, marginTop: 2 }}>{trRole(s.role, lang)}</div>
        <div style={{ fontSize: 11, color: theme.sub, marginTop: 3, display: "flex", alignItems: "center", gap: 4, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
          <Icon name="door" size={11}/> {trDept(s.dept, lang)}
        </div>
      </div>
      <Icon name="chevron-right" size={20}/>
    </div>
  );
}

export function StaffDetail({ staff: s, theme, t, lang, onBack }) {
  const [toast, showToast] = useToast(3200);
  function findLocation() {
    showToast(`📍 ${trDept(s.dept, lang)} — ${s.location || s.office || ""}`);
  }
  function emailStaff() {
    window.location.href = "mailto:" + s.email;
  }
  const findLabel = lang === "ms" ? "Cari Lokasi" : lang === "zh" ? "查找位置" : "Find Location";
  return (
    <div style={{ position: "absolute", inset: 0, background: theme.bg, color: theme.text, overflow: "auto", paddingBottom: 40 }}>
      <div style={{
        background: `linear-gradient(160deg, ${s.color} 0%, ${s.color}AA 100%)`,
        padding: "50px 20px 30px",
        color: "#fff",
        position: "relative",
      }}>
        <button onClick={onBack} style={{
          width: 38, height: 38, borderRadius: 12, border: "none",
          background: "rgba(255,255,255,0.2)", color: "#fff", cursor: "pointer",
          display: "grid", placeItems: "center", backdropFilter: "blur(10px)",
        }}><Icon name="arrow-left" size={20}/></button>
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 18 }}>
          <div style={{
            width: 80, height: 80, borderRadius: 24, background: "rgba(255,255,255,0.25)",
            border: "3px solid rgba(255,255,255,0.4)",
            display: "grid", placeItems: "center", fontSize: 30, fontWeight: 800, color: "#fff",
          }}>{s.img || s.name[0]}</div>
          <div>
            <div style={{ fontSize: 22, fontWeight: 800, letterSpacing: -0.4 }}>{s.name}</div>
            <div style={{ fontSize: 14, opacity: 0.9, marginTop: 4 }}>{trRole(s.role, lang)}</div>
            <div style={{ fontSize: 12, opacity: 0.8, marginTop: 2 }}>{trDept(s.dept, lang)}</div>
          </div>
        </div>
      </div>
      <div style={{ padding: 20 }}>
        <DetailRow theme={theme} icon="door" label={t("office")} value={s.office || s.location}/>
        {s.section && <DetailRow theme={theme} icon="layers" label={t("section")} value={s.section}/>}
        {s.ext && <DetailRow theme={theme} icon="phone" label={t("extension")} value={s.ext}/>}
        {s.hours && <DetailRow theme={theme} icon="calendar" label={t("consult")} value={s.hours}/>}
        <DetailRow theme={theme} icon="mail" label={t("email_")} value={s.email}/>
        <div style={{ display: "flex", gap: 8, marginTop: 16 }}>
          <Btn theme={theme} full onClick={findLocation} icon={<Icon name="locate" size={18}/>}>{findLabel}</Btn>
          <Btn theme={theme} variant="secondary" full onClick={emailStaff} icon={<Icon name="mail" size={18}/>}>{t("email_")}</Btn>
        </div>
      </div>
      {toast && (
        <div style={{
          position: "absolute", left: "50%", bottom: 28, transform: "translateX(-50%)",
          maxWidth: "86%",
          background: "rgba(20,20,24,0.94)",
          color: "#fff",
          padding: "10px 16px", borderRadius: 14,
          fontSize: 12.5, fontWeight: 600, lineHeight: 1.4,
          boxShadow: "0 8px 24px rgba(0,0,0,0.25)",
          zIndex: 200, display: "flex", alignItems: "center", gap: 8,
          animation: "staffToastIn 0.25s ease-out",
        }}>
          <Icon name="locate" size={16}/> <span>{toast}</span>
        </div>
      )}
      <style>{`@keyframes staffToastIn { from { transform: translate(-50%, 16px); opacity: 0 } to { transform: translate(-50%, 0); opacity: 1 } }`}</style>
    </div>
  );
}

export function DetailRow({ theme, icon, label, value }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 0", borderBottom: `1px solid ${theme.border}` }}>
      <div style={{ width: 38, height: 38, borderRadius: 11, background: theme.elev, color: theme.sub, display: "grid", placeItems: "center" }}>
        <Icon name={icon} size={18}/>
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 11, color: theme.sub, fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.5 }}>{label}</div>
        <div style={{ fontSize: 14, fontWeight: 600, marginTop: 2 }}>{value}</div>
      </div>
    </div>
  );
}
