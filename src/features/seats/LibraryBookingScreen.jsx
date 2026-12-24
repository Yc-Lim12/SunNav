import React from "react";
import { Icon } from "../../components/Icon.jsx";
import { Card, ScreenHeader } from "../../components/ui.jsx";
import { dayKey } from "../../app/session.js";
import { useToast } from "../../hooks/useToast.js";

// ---- LIBRARY BOOKING ----
export function LibraryBookingScreen({ theme, t, user, goto, session, dispatch }) {
  const rooms = [
    { id: "GDR-A", name: "Group Discussion Room A", capacity: 6, icon: "users" },
    { id: "GDR-B", name: "Group Discussion Room B", capacity: 8, icon: "users" },
    { id: "SSP-1", name: "Silent Study Pod 1", capacity: 1, icon: "book" },
    { id: "SSP-2", name: "Silent Study Pod 2", capacity: 1, icon: "book" },
  ];
  const timeSlots = ["09:00–11:00", "11:00–13:00", "13:00–15:00", "15:00–17:00", "17:00–19:00"];
  const days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i);
    return d;
  });

  const [selectedDay, setSelectedDay] = React.useState(0);
  const [selectedSlot, setSelectedSlot] = React.useState(null);
  const { bookings } = session;
  const [toast, showToast] = useToast(2600);

  // Keyed by date, not by position in the week, so a booking stays on its day.
  const bookingKey = (roomId, slotIdx) => `${dayKey(days[selectedDay])}/${slotIdx}/${roomId}`;

  // Deterministic "already booked" slots, for realism
  function isPreBooked(roomId, dayIdx, slotIdx) {
    const seed = roomId.charCodeAt(roomId.length - 1) + dayIdx * 3 + slotIdx * 5;
    return seed % 7 === 0;
  }

  function bookRoom(room, slotIdx) {
    if (isPreBooked(room.id, selectedDay, slotIdx)) return;
    dispatch({ type: "bookRoom", key: bookingKey(room.id, slotIdx) });
    showToast(user.guest ? t("booked") : t("roomBooked"));
  }

  return (
    <div style={{ position: "absolute", inset: 0, background: theme.bg, color: theme.text, overflow: "auto", paddingBottom: 100 }}>
      <ScreenHeader theme={theme} onBack={() => goto("seatfinder")} title={t("libraryBooking")} subtitle={t("libraryBookingSub")}/>

      {/* Date picker */}
      <div style={{ padding: "0 16px 12px" }}>
        <div style={{ fontSize: 12, fontWeight: 700, color: theme.sub, textTransform: "uppercase", letterSpacing: 0.6, marginBottom: 8 }}>{t("selectDate")}</div>
        <div style={{ display: "flex", gap: 8, overflowX: "auto", scrollbarWidth: "none" }}>
          {days.map((d, i) => {
            const active = i === selectedDay;
            return (
              <button key={i} onClick={() => { setSelectedDay(i); setSelectedSlot(null); }} style={{
                flexShrink: 0, width: 56, padding: "8px 0", borderRadius: 12,
                border: `1.5px solid ${active ? theme.primary : theme.border}`,
                background: active ? theme.primary : theme.surface,
                color: active ? "#fff" : theme.text,
                cursor: "pointer", textAlign: "center",
              }}>
                <div style={{ fontSize: 10, fontWeight: 700, opacity: 0.8, textTransform: "uppercase" }}>
                  {i === 0 ? t("today") : d.toLocaleDateString(undefined, { weekday: "short" })}
                </div>
                <div style={{ fontSize: 16, fontWeight: 800, marginTop: 2 }}>{d.getDate()}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Time slot picker */}
      <div style={{ padding: "0 16px 12px" }}>
        <div style={{ fontSize: 12, fontWeight: 700, color: theme.sub, textTransform: "uppercase", letterSpacing: 0.6, marginBottom: 8 }}>{t("selectTime")}</div>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {timeSlots.map((slot, i) => {
            const active = i === selectedSlot;
            return (
              <button key={slot} onClick={() => setSelectedSlot(i)} style={{
                padding: "8px 12px", borderRadius: 10,
                border: `1.5px solid ${active ? theme.primary : theme.border}`,
                background: active ? theme.primary : theme.surface,
                color: active ? "#fff" : theme.text,
                fontSize: 12, fontWeight: 700, cursor: "pointer",
              }}>{slot}</button>
            );
          })}
        </div>
      </div>

      {/* Rooms */}
      <div style={{ padding: "0 16px" }}>
        <div style={{ fontSize: 12, fontWeight: 700, color: theme.sub, textTransform: "uppercase", letterSpacing: 0.6, marginBottom: 8 }}>{t("bookARoom")}</div>
        {selectedSlot === null ? (
          <Card theme={theme} style={{ textAlign: "center", padding: 28, color: theme.sub, fontSize: 13 }}>
            {t("selectDateTimeFirst")}
          </Card>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {rooms.map(r => {
              const taken = bookings[bookingKey(r.id, selectedSlot)] || isPreBooked(r.id, selectedDay, selectedSlot);
              return (
                <div key={r.id} style={{
                  display: "flex", alignItems: "center", gap: 12,
                  background: theme.surface, border: `1px solid ${theme.border}`,
                  borderRadius: 14, padding: 12, opacity: taken ? 0.6 : 1,
                }}>
                  <div style={{ width: 40, height: 40, borderRadius: 10, background: `${theme.primary}1F`, color: theme.primary, display: "grid", placeItems: "center", flexShrink: 0 }}>
                    <Icon name={r.icon} size={18}/>
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 14, fontWeight: 700 }}>{r.name}</div>
                    <div style={{ fontSize: 12, color: theme.sub, marginTop: 2 }}>{r.capacity} {t("capacity").toLowerCase()}</div>
                  </div>
                  <button disabled={taken} onClick={() => bookRoom(r, selectedSlot)} style={{
                    padding: "8px 14px", borderRadius: 10,
                    background: taken ? theme.elev : theme.primary,
                    color: taken ? theme.sub : "#fff",
                    border: taken ? `1px solid ${theme.border}` : "none",
                    fontSize: 12, fontWeight: 700, cursor: taken ? "not-allowed" : "pointer",
                  }}>{taken ? t("booked") : t("book")}</button>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {toast && (
        <div style={{
          position: "absolute", left: "50%", bottom: 110, transform: "translateX(-50%)",
          background: theme.good, color: "#fff",
          padding: "10px 18px", borderRadius: 999,
          fontSize: 13, fontWeight: 700, whiteSpace: "nowrap",
          boxShadow: "0 8px 24px rgba(0,0,0,0.2)",
          zIndex: 200, display: "flex", alignItems: "center", gap: 8,
        }}>
          <Icon name="check" size={16}/> {toast}
        </div>
      )}
    </div>
  );
}
