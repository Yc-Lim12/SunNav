// In-memory session state: points, vouchers, bookings, friends and so on.
//
// This lives above the screens because screens unmount on navigation; when each
// screen owned its own state, leaving Rewards discarded paid-for vouchers and
// let the same daily mission be claimed again.
//
// Everything here is a pure function so the rules can be unit-tested. It is a
// prototype convenience, NOT a security boundary: a real deployment must
// enforce balances and bookings on a server.

export const POINTS = {
  seatReserved: 5,
  seatReport: 10,
  roomBooked: 15,
};

const DEMO_ACCOUNT = {
  name: "Yio Ly Ern",
  sid: "25064627",
  program: "Diploma in IT",
  year: "Y2 • S2",
  avatarColor: "#F97316",
};

const DEMO_FRIENDS = [
  { id: "wei-ling", name: "Liong Wei Ling", loc: "Library L2", dist: 60, angle: 30, color: "#60A5FA", online: true },
  { id: "danny", name: "Danny Lim", loc: "Fresco Cafe", dist: 150, angle: 130, color: "#EC4899", online: true },
  { id: "ming-en", name: "Ngan Ming En", loc: "Foyer", dist: 100, angle: 230, color: "#A78BFA", online: true },
  { id: "ly-ern", name: "Yio Ly Ern", loc: "Cafeteria", dist: 200, angle: 320, color: "#F59E0B", online: false },
];

function createProfile(account = {}) {
  return {
    account: { ...DEMO_ACCOUNT, ...account },
    points: 789, // showcases a higher tier
    reservedSeats: [],
    reportedSeats: [],
    bookings: {},       // { [bookingKey]: true }
    missions: {},       // { [missionKey]: day it was last completed }
    vouchers: [],       // newest first
    friends: DEMO_FRIENDS,
    readNotifications: [],
  };
}

// The guest and the signed-in student are separate, so browsing as a guest
// never touches the student's balance or activity.
export function createSession() {
  return { student: createProfile(), guest: { ...createProfile({ sid: null }), points: 0 } };
}

// Local calendar day, e.g. "2026-05-28". Daily missions reset when it changes.
export function dayKey(date = new Date()) {
  const pad = (n) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

function profileReducer(p, action) {
  const earn = (n) => (action.guest ? p.points : p.points + n);
  switch (action.type) {
    case "earn":
      return { ...p, points: earn(action.points) };
    case "reserveSeat":
      if (p.reservedSeats.includes(action.id)) return p;
      return { ...p, points: earn(POINTS.seatReserved), reservedSeats: [...p.reservedSeats, action.id] };
    case "reportSeat":
      if (p.reportedSeats.includes(action.id)) return p;
      return { ...p, points: earn(POINTS.seatReport), reportedSeats: [...p.reportedSeats, action.id] };
    case "bookRoom":
      if (p.bookings[action.key]) return p;
      return { ...p, points: earn(POINTS.roomBooked), bookings: { ...p.bookings, [action.key]: true } };
    case "completeMission":
      if (action.guest || p.missions[action.key] === action.day) return p;
      return { ...p, points: earn(action.points), missions: { ...p.missions, [action.key]: action.day } };
    case "redeem": {
      // Balance check, deduction and voucher are one step, so a double tap can
      // neither overdraw nor charge twice for the same code.
      const { reward, code } = action;
      if (action.guest || p.points < reward.pts || p.vouchers.some(v => v.code === code)) return p;
      return { ...p, points: p.points - reward.pts, vouchers: [{ code, reward }, ...p.vouchers] };
    }
    case "requestFriend": {
      const id = action.code.trim();
      if (!id || id === p.account.sid || p.friends.some(f => f.id === id)) return p;
      return { ...p, friends: [...p.friends, { id, name: id, pending: true }] };
    }
    case "removeFriend":
      return { ...p, friends: p.friends.filter(f => f.id !== action.id) };
    case "readNotifications":
      return { ...p, readNotifications: [...new Set([...p.readNotifications, ...action.ids])] };
    case "updateAvatar":
      return { ...p, account: { ...p.account, avatarColor: action.avatarColor } };
    default:
      throw new Error(`Unknown session action: ${action.type}`);
  }
}

export function sessionReducer(state, action) {
  switch (action.type) {
    case "signIn": {
      // Same student (or the blank demo sign-in) resumes; another ID starts fresh.
      const sid = action.sid?.trim();
      if (!sid || sid === state.student.account.sid) return state;
      return { ...state, student: createProfile({ sid }) };
    }
    case "register": {
      const entered = Object.entries(action.account)
        .map(([k, v]) => [k, v.trim()])
        .filter(([, v]) => v);
      return { ...state, student: createProfile(Object.fromEntries(entered)) };
    }
    default: {
      const who = action.guest ? "guest" : "student";
      return { ...state, [who]: profileReducer(state[who], action) };
    }
  }
}

// The `user` shape the screens render.
export function toUser(session, guest) {
  if (guest) return { name: "", sid: null, points: 0, guest: true };
  return { ...session.student.account, points: session.student.points, guest: false };
}
