import React from "react";
import { Icon } from "../../components/Icon.jsx";
import { ScreenHeader } from "../../components/ui.jsx";

// ---- NOTIFICATIONS ----
export function NotificationsScreen({ theme, t, goto, addPoints }) {
  const [items, setItems] = React.useState([
    { id: 1, type: "points", title: "+5 SunPoints earned", body: "Successful navigation to BB-2-15", time: "2m ago", icon: "sparkle", color: theme.accent, unread: true },
    { id: 2, type: "class", title: "Class starting soon", body: "HCI in BB-2-15 starts in 14 min", time: "12m ago", icon: "calendar", color: theme.link, unread: true },
    { id: 3, type: "friend", title: "Wei Ling is at Library L2", body: "Tap to view on map", time: "30m ago", icon: "users", color: theme.rose, unread: true },
    { id: 4, type: "reward", title: "New reward unlocked!", body: "Tall Iced Latte at Starbucks", time: "2h ago", icon: "gift", color: "#16A34A", unread: false },
    { id: 5, type: "system", title: "Map updated", body: "Building C 5th floor has been added", time: "Yesterday", icon: "info", color: theme.sub, unread: false },
    { id: 6, type: "points", title: "+10 SunPoints", body: "Accurate seat report at Fresco Cafe", time: "Yesterday", icon: "sparkle", color: theme.accent, unread: false },
  ]);
  function markRead(id) { setItems(items.map(i => i.id === id ? {...i, unread: false} : i)); }
  const unreadCount = items.filter(i => i.unread).length;

  return (
    <div style={{ position: "absolute", inset: 0, background: theme.bg, color: theme.text, overflow: "auto", paddingBottom: 40 }}>
      <ScreenHeader theme={theme} title={t("notifications")} onBack={() => goto("home")} subtitle={`${unreadCount} new`}
        right={unreadCount > 0 ? <button onClick={() => setItems(items.map(i=>({...i,unread:false})))} style={{ background: "transparent", border: "none", color: theme.link, fontSize: 13, fontWeight: 700, cursor: "pointer" }}>Mark all</button> : null}
      />
      <div style={{ padding: "0 16px" }}>
        {items.map(it => (
          <div key={it.id} onClick={() => markRead(it.id)} style={{
            display: "flex", gap: 12, padding: "14px 12px",
            background: it.unread ? `${theme.primary}08` : "transparent",
            borderRadius: 14,
            cursor: "pointer",
            position: "relative",
            marginBottom: 4,
          }}>
            <div style={{ width: 42, height: 42, borderRadius: 12, background: `${it.color}1A`, color: it.color, display: "grid", placeItems: "center", flexShrink: 0 }}>
              <Icon name={it.icon} size={20}/>
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
                <div style={{ fontWeight: 700, fontSize: 14 }}>{it.title}</div>
                <div style={{ fontSize: 11, color: theme.sub, whiteSpace: "nowrap" }}>{it.time}</div>
              </div>
              <div style={{ fontSize: 13, color: theme.sub, marginTop: 2, lineHeight: 1.4 }}>{it.body}</div>
            </div>
            {it.unread && <div style={{ position: "absolute", top: 18, right: 10, width: 8, height: 8, borderRadius: 4, background: theme.primary }}/>}
          </div>
        ))}
      </div>
    </div>
  );
}
