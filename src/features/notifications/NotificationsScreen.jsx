import React from "react";
import { Icon } from "../../components/Icon.jsx";
import { ScreenHeader } from "../../components/ui.jsx";
import { NOTIFICATIONS, unreadIds } from "./notificationData.js";
import { pressable } from "../../lib/pressable.js";

// ---- NOTIFICATIONS ----
export function NotificationsScreen({ theme, t, goto, session, dispatch }) {
  const unread = unreadIds(session.readNotifications);
  const markRead = (ids) => dispatch({ type: "readNotifications", ids });
  const items = NOTIFICATIONS.map(n => ({ ...n, color: n.color || theme[n.tone], unread: unread.includes(n.id) }));

  return (
    <div style={{ position: "absolute", inset: 0, background: theme.bg, color: theme.text, overflow: "auto", paddingBottom: 40 }}>
      <ScreenHeader theme={theme} title={t("notifications")} onBack={() => goto("home")} subtitle={`${unread.length} new`}
        right={unread.length > 0 ? <button onClick={() => markRead(unread)} style={{ background: "transparent", border: "none", color: theme.link, fontSize: 13, fontWeight: 700, cursor: "pointer" }}>Mark all</button> : null}
      />
      <div style={{ padding: "0 16px" }}>
        {items.map(it => (
          <div key={it.id} {...pressable(() => markRead([it.id]))} style={{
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
