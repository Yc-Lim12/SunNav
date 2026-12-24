// `tone` names a theme colour; `color` is a fixed one.
export const NOTIFICATIONS = [
  { id: 1, title: "+5 SunPoints earned", body: "Successful navigation to BB-2-15", time: "2m ago", icon: "sparkle", tone: "accent", unread: true },
  { id: 2, title: "Class starting soon", body: "HCI in BB-2-15 starts in 14 min", time: "12m ago", icon: "calendar", tone: "link", unread: true },
  { id: 3, title: "Wei Ling is at Library L2", body: "Tap to view on map", time: "30m ago", icon: "users", tone: "rose", unread: true },
  { id: 4, title: "New reward unlocked!", body: "Tall Iced Latte at Starbucks", time: "2h ago", icon: "gift", color: "#16A34A", unread: false },
  { id: 5, title: "Map updated", body: "Building C 5th floor has been added", time: "Yesterday", icon: "info", tone: "sub", unread: false },
  { id: 6, title: "+10 SunPoints", body: "Accurate seat report at Fresco Cafe", time: "Yesterday", icon: "sparkle", tone: "accent", unread: false },
];

export function unreadIds(readIds) {
  return NOTIFICATIONS.filter(n => n.unread && !readIds.includes(n.id)).map(n => n.id);
}
