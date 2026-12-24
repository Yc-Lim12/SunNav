import React from "react";
import { Icon } from "../../components/Icon.jsx";
import { Btn, Card, ScreenHeader } from "../../components/ui.jsx";
import { QRCodeBox } from "./QRCodeBox.jsx";
import { generateRedeemCode } from "./redeemCode.js";

export function RewardsScreen({ theme, t, user, goto, addPoints }) {
  const [view, setView] = React.useState("overview");
  const [cat, setCat] = React.useState("all");
  const [missionDone, setMissionDone] = React.useState({ checkin: false, seat: false, nav: false, share: false });
  const [countdown, setCountdown] = React.useState("--:--:--");
  const [confirmReward, setConfirmReward] = React.useState(null);
  const [successReward, setSuccessReward] = React.useState(null);
  const [redeemCode, setRedeemCode] = React.useState("");
  const [vouchers, setVouchers] = React.useState([]);
  const isGuest = user.guest;

  const rewards = [
    { id: 1, name: "Tall Iced Latte", vendor: "Starbucks", pts: 150, icon: "coffee", img: null, color: "#16A34A", cat: "food" },
    { id: 2, name: "Sunway Tote Bag", vendor: "Sunway Originals", pts: 300, icon: "gift", img: null, color: "#DC2626", cat: "merch" },
    { id: 3, name: "Set A Meal", vendor: "Cafeteria", pts: 200, icon: "coffee", img: null, color: "#F59E0B", cat: "food" },
    { id: 4, name: "Pastry Combo", vendor: "Fresco Cafe", pts: 120, icon: "coffee", img: null, color: "#EC4899", cat: "food" },
    { id: 5, name: "Notebook & Pen", vendor: "Sunway Originals", pts: 180, icon: "edit", img: null, color: "#A78BFA", cat: "study" },
    { id: 6, name: "5% Library Late Fee", vendor: "Library", pts: 500, icon: "book", img: null, color: "#60A5FA", cat: "study" },
    { id: 7, name: "Movie Night Ticket", vendor: "Student Life", pts: 250, icon: "calendar", img: null, color: "#0EA5E9", cat: "events" },
  ];
  const categories = [
    { k: "all", l: t("catAll") },
    { k: "food", l: t("catFood") },
    { k: "study", l: t("catStudy") },
    { k: "merch", l: t("catMerch") },
    { k: "events", l: t("catEvents") },
  ];
  const filteredRewards = cat === "all" ? rewards : rewards.filter(r => r.cat === cat);
  const history = [
    { name: "Tall Iced Latte", vendor: "Starbucks", date: "May 24", time: "2 hours ago", pts: -150, status: "Redeemed" },
    { name: "Daily check-in", vendor: "SunNav", date: "May 28", time: "1 day ago", pts: 2, status: "Earned" },
    { name: "Seat report", vendor: "SunNav", date: "May 27", time: "2 days ago", pts: 10, status: "Earned" },
    { name: "Navigation x3", vendor: "SunNav", date: "May 27", time: "2 days ago", pts: 15, status: "Earned" },
  ];
  const recentRedemption = history.find(h => h.pts < 0);
  const missions = [
    { k: "checkin", label: t("missionCheckin"), pts: 10, icon: "check", color: theme.good },
    { k: "seat", label: t("missionSeat"), pts: 5, icon: "seat", color: "#0EA5E9" },
    { k: "nav", label: t("missionNav"), pts: 15, icon: "compass", color: theme.link },
    { k: "share", label: t("missionShare"), pts: 5, icon: "users", color: theme.rose },
  ];

  function completeMission(m) {
    if (missionDone[m.k]) return;
    setMissionDone(prev => ({ ...prev, [m.k]: true }));
    addPoints(m.pts);
  }

  function redeemReward(r) {
    if (user.points < r.pts) return;
    addPoints(-r.pts);
    setConfirmReward(null);
    const code = generateRedeemCode();
    setRedeemCode(code);
    setSuccessReward(r);
    setVouchers(prev => [{ id: Date.now(), reward: r, code }, ...prev]);
  }

  function openVoucher(v) {
    setRedeemCode(v.code);
    setSuccessReward(v.reward);
  }

  React.useEffect(() => {
    function tick() {
      const now = new Date();
      const midnight = new Date(now);
      midnight.setHours(24, 0, 0, 0);
      const diff = midnight - now;
      const h = Math.floor(diff / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      setCountdown(`${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`);
    }
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  if (isGuest) {
    return (
      <div style={{ position: "absolute", inset: 0, background: theme.bg, color: theme.text, overflow: "auto" }}>
        <ScreenHeader theme={theme} title={t("rewards")} onBack={() => goto("more")}/>
        <div style={{ padding: "40px 32px", textAlign: "center" }}>
          <div style={{ width: 80, height: 80, borderRadius: 24, background: theme.heroGrad, margin: "0 auto 20px", display: "grid", placeItems: "center", color: "#fff" }}>
            <Icon name="lock" size={36}/>
          </div>
          <div style={{ fontSize: 20, fontWeight: 800 }}>{t("guestLocked")}</div>
          <div style={{ fontSize: 14, color: theme.sub, marginTop: 8, lineHeight: 1.5 }}>{t("guestLockedSub")}</div>
          <Btn theme={theme} full onClick={() => goto("login")} style={{ marginTop: 24 }}>{t("signIn")}</Btn>
        </div>
      </div>
    );
  }

  const redeemModals = (
    <React.Fragment>
      {/* Redeem confirmation modal */}
      {confirmReward && (
        <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }} onClick={() => setConfirmReward(null)}>
          <div onClick={(e) => e.stopPropagation()} style={{
            background: theme.surface, color: theme.text,
            borderRadius: 20, padding: 22, width: "100%", maxWidth: 320,
            textAlign: "center",
          }}>
            <div style={{
              width: 56, height: 56, borderRadius: 16, margin: "0 auto 14px",
              background: `${confirmReward.color}1F`, color: confirmReward.color,
              display: "grid", placeItems: "center",
            }}><Icon name={confirmReward.icon} size={26}/></div>
            <div style={{ fontSize: 17, fontWeight: 800 }}>{t("confirmRedeemTitle")}</div>
            <div style={{ fontSize: 14, fontWeight: 700, marginTop: 6 }}>{confirmReward.name}</div>
            <div style={{ fontSize: 13, color: theme.sub, marginTop: 8, lineHeight: 1.5 }}>
              {t("confirmRedeemBody").replace("{pts}", confirmReward.pts)}
            </div>
            <div style={{ display: "flex", gap: 10, marginTop: 18 }}>
              <Btn theme={theme} variant="secondary" full onClick={() => setConfirmReward(null)}>{t("cancel")}</Btn>
              <Btn theme={theme} full onClick={() => redeemReward(confirmReward)}>{t("confirmRedeemYes")}</Btn>
            </div>
          </div>
        </div>
      )}

      {/* Redeem success modal */}
      {successReward && (
        <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }} onClick={() => setSuccessReward(null)}>
          <div onClick={(e) => e.stopPropagation()} style={{
            background: theme.surface, color: theme.text,
            borderRadius: 20, padding: 22, width: "100%", maxWidth: 320,
            textAlign: "center",
          }}>
            <div style={{
              width: 56, height: 56, borderRadius: 16, margin: "0 auto 14px",
              background: `${theme.good}1F`, color: theme.good,
              display: "grid", placeItems: "center",
            }}><Icon name="check" size={28}/></div>
            <div style={{ fontSize: 17, fontWeight: 800 }}>{t("redeemedSuccessfully")}</div>
            <div style={{ fontSize: 14, fontWeight: 700, marginTop: 6 }}>{successReward.name}</div>
            <div style={{ fontSize: 13, color: theme.sub, marginTop: 8, lineHeight: 1.5 }}>
              {t("redeemSuccessBody").replace("{vendor}", successReward.vendor)}
            </div>
            <div style={{ marginTop: 16 }}>
              <QRCodeBox data={redeemCode} theme={theme} size={160}/>
              <div style={{ fontSize: 11, fontWeight: 700, color: theme.sub, textTransform: "uppercase", letterSpacing: 1, marginTop: 10 }}>{t("redemptionCode")}</div>
              <div style={{ fontSize: 18, fontWeight: 800, letterSpacing: 2, marginTop: 2, fontFamily: "monospace" }}>{redeemCode}</div>
            </div>
            <Btn theme={theme} full onClick={() => setSuccessReward(null)} style={{ marginTop: 18 }}>{t("done")}</Btn>
          </div>
        </div>
      )}
    </React.Fragment>
  );

  if (view !== "overview") {
    return (
      <div style={{ position: "absolute", inset: 0, background: theme.bg, color: theme.text, overflow: "auto", paddingBottom: 100 }}>
        <ScreenHeader theme={theme} title={view === "catalog" ? t("availableRewards") : view === "earn" ? t("earnedTitle") : t("history")} onBack={() => setView("overview")}/>

        {view === "catalog" && (
          <div style={{ padding: "0 16px 14px" }}>
            <div style={{ display: "flex", gap: 8, overflowX: "auto", paddingBottom: 10, marginBottom: 4 }}>
              {categories.map(c => (
                <button key={c.k} onClick={() => setCat(c.k)} style={{
                  flexShrink: 0, padding: "7px 14px", borderRadius: 999, border: `1px solid ${cat === c.k ? theme.primary : theme.border}`,
                  background: cat === c.k ? theme.primary : theme.surface,
                  color: cat === c.k ? "#fff" : theme.text,
                  fontSize: 12, fontWeight: 700, cursor: "pointer", whiteSpace: "nowrap",
                }}>{c.l}</button>
              ))}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              {filteredRewards.map(r => {
                const can = user.points >= r.pts;
                return (
                  <div key={r.id} style={{
                    display: "flex", flexDirection: "column",
                    background: theme.surface, border: `1px solid ${theme.border}`,
                    borderRadius: 16, overflow: "hidden",
                    opacity: can ? 1 : 0.7,
                  }}>
                    {/* Icon stub */}
                    <div style={{
                      width: "100%", aspectRatio: "1.4",
                      display: "grid", placeItems: "center",
                      background: r.img ? `center/cover no-repeat url(${r.img})` : `linear-gradient(135deg, ${r.color}30, ${r.color}0A)`,
                      color: r.color,
                    }}>
                      {!r.img && <Icon name={r.icon} size={28}/>}
                    </div>
                    {/* Details */}
                    <div style={{ flex: 1, padding: "10px 12px", minWidth: 0, display: "flex", flexDirection: "column" }}>
                      <div style={{ fontSize: 13, fontWeight: 700, lineHeight: 1.25, minHeight: 32 }}>{r.name}</div>
                      <div style={{ fontSize: 11, color: theme.sub, marginTop: 2 }}>{r.vendor}</div>
                      <div style={{ fontSize: 14, fontWeight: 800, color: theme.link, display: "flex", alignItems: "center", gap: 3, marginTop: 8 }}><Icon name="sparkle" size={12}/> {r.pts} {t("pts")}</div>
                      <button disabled={!can} onClick={() => setConfirmReward(r)} style={{
                        width: "100%", padding: "8px 6px", borderRadius: 10, marginTop: 10,
                        border: can ? "none" : `1px solid ${theme.border}`,
                        background: can ? theme.primary : "transparent",
                        color: can ? "#fff" : theme.sub,
                        fontSize: 12, fontWeight: 700, cursor: can ? "pointer" : "not-allowed",
                      }}>{can ? t("redeem") : `+${r.pts - user.points}`}</button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {view === "earn" && (
          <div style={{ padding: "0 16px 14px" }}>
            <Card theme={theme} padding={0}>
              {[
                { l: t("earnNav"), i: "compass", c: theme.link },
                { l: t("earnReport"), i: "seat", c: theme.good },
                { l: t("earnDaily"), i: "qr", c: theme.accent },
                { l: t("earnFriend"), i: "users", c: theme.rose },
              ].map((e, i, arr) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px 16px", borderBottom: i < arr.length - 1 ? `1px solid ${theme.border}` : "none" }}>
                  <div style={{ width: 38, height: 38, borderRadius: 11, background: `${e.c}1F`, color: e.c, display: "grid", placeItems: "center" }}><Icon name={e.i} size={18}/></div>
                  <div style={{ flex: 1, fontSize: 13, fontWeight: 600 }}>{e.l}</div>
                </div>
              ))}
            </Card>
            <Btn theme={theme} full onClick={() => addPoints(5)} style={{ marginTop: 16 }} icon={<Icon name="sparkle" size={16}/>}>{t("earnPointsNow")}</Btn>
          </div>
        )}

        {view === "history" && (
          <div style={{ padding: "0 16px 14px" }}>
            <Card theme={theme} padding={0}>
              {history.map((h, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 14px", borderBottom: i < history.length - 1 ? `1px solid ${theme.border}` : "none" }}>
                  <div style={{ width: 36, height: 36, borderRadius: 10, background: h.pts < 0 ? `${theme.bad}1F` : `${theme.good}1F`, color: h.pts < 0 ? theme.bad : theme.good, display: "grid", placeItems: "center" }}>
                    <Icon name={h.pts < 0 ? "gift" : "sparkle"} size={16}/>
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, fontWeight: 700 }}>{h.name}</div>
                    <div style={{ fontSize: 11, color: theme.sub, marginTop: 1 }}>{h.vendor} • {h.date}</div>
                  </div>
                  <div style={{ fontSize: 14, fontWeight: 800, color: h.pts < 0 ? theme.bad : theme.good }}>
                    {h.pts > 0 ? "+" : ""}{h.pts}
                  </div>
                </div>
              ))}
            </Card>
          </div>
        )}

        {redeemModals}
      </div>
    );
  }

  return (
    <div style={{ position: "absolute", inset: 0, background: theme.bg, color: theme.text, overflow: "auto", paddingBottom: 100 }}>
      <ScreenHeader theme={theme} title={t("rewards")} onBack={() => goto("more")} right={
        <button onClick={() => goto("faq")} style={{
          width: 38, height: 38, borderRadius: 12, border: "none",
          background: theme.elev, color: theme.text, cursor: "pointer", display: "grid", placeItems: "center",
        }}><Icon name="help" size={18}/></button>
      }/>

      <div style={{ padding: "0 16px" }}>
        {/* My balance */}
        <div style={{
          background: theme.heroGrad, color: "#fff", borderRadius: 20,
          padding: "20px 20px 22px", position: "relative", overflow: "hidden",
        }}>
          <div style={{ position: "absolute", top: -16, right: -16, fontSize: 90, opacity: 0.18 }}>
            <Icon name="gift" size={90}/>
          </div>
          <div style={{ fontSize: 13, fontWeight: 700, opacity: 0.85, textTransform: "uppercase", letterSpacing: 0.6 }}>{t("myBalance")}</div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginTop: 6 }}>
            <div style={{ fontSize: 40, fontWeight: 800, letterSpacing: -1, lineHeight: 1 }}>{user.points.toLocaleString()}</div>
            <div style={{ fontSize: 16, opacity: 0.9, fontWeight: 700 }}>{t("pts")}</div>
          </div>
          <div style={{ fontSize: 12, opacity: 0.85, marginTop: 6, display: "flex", alignItems: "center", gap: 6 }}>
            <Icon name="bell" size={13}/> 129 {t("willExpireBefore")} 26 Jun 2026
          </div>
          <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
            <Btn theme={theme} onClick={() => setView("catalog")} style={{ flex: 1, background: "#fff", color: theme.primary, boxShadow: "none" }} icon={<Icon name="gift" size={16}/>}>{t("redeemNow")}</Btn>
            <Btn theme={theme} onClick={() => setView("history")} style={{ flex: 1, background: "rgba(255,255,255,0.16)", color: "#fff", boxShadow: "none" }} icon={<Icon name="calendar" size={16}/>}>{t("viewHistory")}</Btn>
          </div>
        </div>

        {/* Quick actions */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 8, marginTop: 14 }}>
          {[
            { l: t("redeemVoucher"), i: "gift", c: theme.accent, onClick: () => setView("catalog") },
            { l: t("earnMorePoints"), i: "sparkle", c: theme.good, onClick: () => setView("earn") },
            { l: t("pointsHistory"), i: "calendar", c: "#7C3AED", onClick: () => setView("history") },
            { l: t("missionsLabel"), i: "trophy", c: theme.accent, onClick: () => document.getElementById("daily-missions-card")?.scrollIntoView({ behavior: "smooth", block: "center" }) },
          ].map((a, i) => (
            <div key={i} onClick={a.onClick} style={{ textAlign: "center", cursor: "pointer" }}>
              <div style={{
                width: "100%", aspectRatio: "1", borderRadius: 14, background: `${a.c}1A`, color: a.c,
                display: "grid", placeItems: "center", marginBottom: 6,
              }}><Icon name={a.i} size={22}/></div>
              <div style={{ fontSize: 11, fontWeight: 700, lineHeight: 1.3 }}>{a.l}</div>
            </div>
          ))}
        </div>

        {/* Available Rewards */}
        <Card theme={theme} padding={14} style={{ marginTop: 16 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
            <div style={{ fontSize: 15, fontWeight: 800 }}>{t("availableRewards")}</div>
            <button onClick={() => setView("catalog")} style={{ background: "transparent", border: "none", color: theme.link, fontSize: 12, fontWeight: 700, cursor: "pointer" }}>{t("viewAll")} ›</button>
          </div>
          <div style={{ display: "flex", gap: 8, overflowX: "auto", paddingBottom: 10, marginBottom: 4 }}>
            {categories.map(c => (
              <button key={c.k} onClick={() => setCat(c.k)} style={{
                flexShrink: 0, padding: "6px 13px", borderRadius: 999, border: `1px solid ${cat === c.k ? theme.primary : theme.border}`,
                background: cat === c.k ? theme.primary : theme.elev,
                color: cat === c.k ? "#fff" : theme.text,
                fontSize: 12, fontWeight: 700, cursor: "pointer", whiteSpace: "nowrap",
              }}>{c.l}</button>
            ))}
          </div>
          <div style={{ display: "flex", gap: 10, overflowX: "auto", paddingBottom: 4 }}>
            {filteredRewards.map(r => {
              const can = user.points >= r.pts;
              return (
                <div key={r.id} style={{
                  flexShrink: 0, width: 120, background: theme.elev, border: `1px solid ${theme.border}`,
                  borderRadius: 14, overflow: "visible", position: "relative", opacity: can ? 1 : 0.7,
                }}>
                  <div style={{
                    width: "100%", aspectRatio: "1.3", borderRadius: "14px 14px 0 0",
                    display: "grid", placeItems: "center", background: `linear-gradient(135deg, ${r.color}30, ${r.color}0A)`, color: r.color,
                  }}><Icon name={r.icon} size={24}/></div>
                  {/* Perforated divider */}
                  <div style={{ position: "relative", borderTop: `1.5px dashed ${theme.border}`, margin: "0 10px" }}>
                    <div style={{ position: "absolute", top: -7, left: -17, width: 14, height: 14, borderRadius: "50%", background: theme.bg }}/>
                    <div style={{ position: "absolute", top: -7, right: -17, width: 14, height: 14, borderRadius: "50%", background: theme.bg }}/>
                  </div>
                  <div style={{ padding: 10 }}>
                    <div style={{ fontSize: 12, fontWeight: 700, lineHeight: 1.25 }}>{r.name}</div>
                    <div style={{ fontSize: 14, fontWeight: 800, color: theme.link, marginTop: 4, display: "flex", alignItems: "center", gap: 3 }}><Icon name="sparkle" size={11}/> {r.pts}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Daily Missions */}
        <Card theme={theme} padding={14} style={{ marginTop: 14 }} id="daily-missions-card">
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ fontSize: 15, fontWeight: 800 }}>{t("dailyMissions")}</div>
            <div style={{ fontSize: 11, fontWeight: 700, color: theme.sub }}>{countdown}</div>
          </div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 2, marginBottom: 12 }}>
            <div style={{ fontSize: 12, color: theme.sub }}>{t("dailyMissionsSub")}</div>
            <div style={{ fontSize: 12, fontWeight: 800, color: theme.good }}>{Object.values(missionDone).filter(Boolean).length}/{missions.length} {t("missionDone")}</div>
          </div>
          <div style={{ height: 5, borderRadius: 3, background: theme.border, overflow: "hidden", marginBottom: 12 }}>
            <div style={{ width: `${(Object.values(missionDone).filter(Boolean).length / missions.length) * 100}%`, height: "100%", borderRadius: 3, background: theme.good, transition: "width 0.3s" }}/>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            {missions.map(m => {
              const done = missionDone[m.k];
              return (
                <div key={m.k} onClick={() => completeMission(m)} style={{
                  background: theme.elev, borderRadius: 14, padding: 12, cursor: done ? "default" : "pointer",
                  border: `1px solid ${theme.border}`,
                }}>
                  <div style={{
                    width: 34, height: 34, borderRadius: "50%", background: `${m.color}1F`, color: m.color,
                    display: "grid", placeItems: "center", marginBottom: 8,
                  }}><Icon name={done ? "check" : m.icon} size={16}/></div>
                  <div style={{ fontSize: 12, fontWeight: 700, lineHeight: 1.25, minHeight: 30 }}>{m.label}</div>
                  <div style={{ fontSize: 12, fontWeight: 800, color: theme.good, marginTop: 4 }}>+{m.pts}{t("pts")}</div>
                  <div style={{ height: 5, borderRadius: 3, background: theme.border, overflow: "hidden", marginTop: 8 }}>
                    <div style={{ width: done ? "100%" : "0%", height: "100%", borderRadius: 3, background: m.color, transition: "width 0.3s" }}/>
                  </div>
                  <div style={{ fontSize: 10, color: theme.sub, marginTop: 4, textAlign: "right" }}>{done ? "1/1" : "0/1"}</div>
                </div>
              );
            })}
          </div>
        </Card>

        {/* My Vouchers */}
        <Card theme={theme} padding={14} style={{ marginTop: 14 }}>
          <div style={{ fontSize: 15, fontWeight: 800, marginBottom: 10 }}>{t("myVouchers")}</div>
          {vouchers.length === 0 ? (
            <div style={{ fontSize: 12, color: theme.sub, lineHeight: 1.5 }}>{t("noVouchersYet")}</div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {vouchers.map(v => (
                <button key={v.id} onClick={() => openVoucher(v)} style={{
                  display: "flex", alignItems: "center", gap: 12, cursor: "pointer",
                  background: theme.elev, border: "none", borderRadius: 12, padding: "10px 12px",
                  width: "100%", textAlign: "left", font: "inherit", color: theme.text,
                }}>
                  <div style={{ width: 38, height: 38, borderRadius: 11, background: `${v.reward.color}1F`, color: v.reward.color, display: "grid", placeItems: "center", flexShrink: 0 }}>
                    <Icon name={v.reward.icon} size={18}/>
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 13, fontWeight: 700 }}>{v.reward.name}</div>
                    <div style={{ fontSize: 11, color: theme.sub, marginTop: 1, fontFamily: "monospace" }}>{v.code}</div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 4, color: theme.link, fontSize: 12, fontWeight: 700, flexShrink: 0 }}>
                    <Icon name="qr" size={14}/> {t("viewVoucher")}
                  </div>
                </button>
              ))}
            </div>
          )}
        </Card>

        {/* Recent Redemption */}
        {recentRedemption && (
          <Card theme={theme} padding={14} style={{ marginTop: 14 }}>
            <div style={{ fontSize: 15, fontWeight: 800, marginBottom: 10 }}>{t("recentRedemption")}</div>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ width: 38, height: 38, borderRadius: 11, background: `${theme.good}1F`, color: theme.good, display: "grid", placeItems: "center" }}>
                <Icon name="check" size={18}/>
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 700 }}>{recentRedemption.name}</div>
                <div style={{ fontSize: 11, color: theme.sub, marginTop: 1 }}>{t("redeemedSuccessfully")} • {recentRedemption.time}</div>
              </div>
              <div style={{ fontSize: 14, fontWeight: 800, color: theme.sub }}>{recentRedemption.pts} {t("pts")}</div>
            </div>
          </Card>
        )}

        {/* Expiring Soon */}
        <div onClick={() => setView("catalog")} style={{
          display: "flex", alignItems: "center", gap: 12, marginTop: 14,
          background: `${theme.accent}14`, border: `1px solid ${theme.accent}40`,
          borderRadius: 16, padding: 14, cursor: "pointer",
        }}>
          <div style={{ width: 38, height: 38, borderRadius: 11, background: `${theme.accent}26`, color: theme.accent, display: "grid", placeItems: "center" }}>
            <Icon name="bell" size={18}/>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 800 }}>{t("expiringSoon")}</div>
            <div style={{ fontSize: 12, color: theme.sub, marginTop: 1 }}>129 {t("pts")} {t("expiringIn")} 12 {t("daysLabel")}</div>
          </div>
          <Icon name="chevron-right" size={18} />
        </div>
      </div>
      {redeemModals}
    </div>
  );
}
