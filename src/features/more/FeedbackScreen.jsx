import React from "react";
import { Icon } from "../../components/Icon.jsx";
import { Btn, Pill, ScreenHeader } from "../../components/ui.jsx";

// ---- FEEDBACK ----
export function FeedbackScreen({ theme, t, goto }) {
  const [rating, setRating] = React.useState(0);
  const [text, setText] = React.useState("");
  const [cat, setCat] = React.useState("general");
  const [photoName, setPhotoName] = React.useState("");
  const [sent, setSent] = React.useState(false);
  const cats = [
    { k: "general", l: t("fbCatGeneral") },
    { k: "map", l: t("fbCatMap") },
    { k: "seats", l: t("fbCatSeats") },
    { k: "friends", l: t("fbCatFriends") },
    { k: "rewards", l: t("fbCatRewards") },
    { k: "bug", l: t("fbCatBug") },
  ];
  if (sent) {
    return (
      <div style={{ position: "absolute", inset: 0, background: theme.bg, color: theme.text, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 40 }}>
        <div style={{ width: 90, height: 90, borderRadius: 28, background: `${theme.good}22`, color: theme.good, display: "grid", placeItems: "center", marginBottom: 20 }}>
          <Icon name="check" size={50}/>
        </div>
        <div style={{ fontSize: 22, fontWeight: 800, textAlign: "center" }}>{t("thanks")}</div>
        <Btn theme={theme} full style={{ marginTop: 30, maxWidth: 280 }} onClick={() => goto("more")}>Back to home</Btn>
      </div>
    );
  }
  return (
    <div style={{ position: "absolute", inset: 0, background: theme.bg, color: theme.text, overflow: "auto", paddingBottom: 40 }}>
      <ScreenHeader theme={theme} title={t("feedback")} onBack={() => goto("more")}/>
      <div style={{ padding: "0 20px" }}>
        <div style={{ fontSize: 16, fontWeight: 700, marginBottom: 12 }}>{t("fbHow")}</div>
        <div style={{ display: "flex", gap: 8, marginBottom: 24 }}>
          {[1,2,3,4,5].map(n => (
            <button key={n} onClick={() => setRating(n)} style={{
              flex: 1, aspectRatio: "1", borderRadius: 14, border: "none",
              background: rating >= n ? theme.primary : theme.elev,
              color: rating >= n ? "#fff" : theme.sub, cursor: "pointer",
              display: "grid", placeItems: "center",
            }}><Icon name="star" size={26}/></button>
          ))}
        </div>
        <div style={{ fontSize: 11, fontWeight: 700, color: theme.sub, textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 8 }}>{t("fbCategory")}</div>
        <div style={{ display: "flex", gap: 6, marginBottom: 18, flexWrap: "wrap" }}>
          {cats.map(c => (
            <Pill key={c.k} theme={theme} active={cat === c.k} onClick={() => setCat(c.k)}>{c.l}</Pill>
          ))}
        </div>
        <div style={{ fontSize: 11, fontWeight: 700, color: theme.sub, textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 8 }}>{t("fbTellMore")}</div>
        <textarea value={text} onChange={(e) => setText(e.target.value)} style={{
          width: "100%", minHeight: 100, padding: 14,
          background: theme.elev, border: `1.5px solid ${theme.border}`,
          borderRadius: 14, color: theme.text, fontSize: 14, fontFamily: "inherit",
          outline: "none", resize: "vertical",
        }} placeholder="What went well? What could be better?"/>

        <label style={{
          display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
          marginTop: 14, padding: "13px 14px", borderRadius: 14,
          border: `1.5px dashed ${theme.border}`, color: theme.sub,
          fontSize: 13, fontWeight: 700, cursor: "pointer",
        }}>
          <Icon name="camera" size={16}/>
          <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{photoName || t("fbAttachPhoto")}</span>
          <input type="file" accept="image/*" style={{ display: "none" }} onChange={(e) => setPhotoName(e.target.files[0] ? e.target.files[0].name : "")}/>
        </label>

        <Btn theme={theme} full disabled={rating === 0} onClick={() => setSent(true)} style={{ marginTop: 20 }} icon={<Icon name="send" size={16}/>}>{t("submit")}</Btn>
      </div>
    </div>
  );
}
