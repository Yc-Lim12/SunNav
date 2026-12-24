import { describe, expect, it } from "vitest";
import { createSession, dayKey, sessionReducer, toUser } from "../../src/app/session.js";

const run = (actions, state = createSession()) => actions.reduce(sessionReducer, state);
const latte = { name: "Latte", pts: 150 };

describe("earning points", () => {
  it.each([
    ["reserveSeat", { id: "L2-A12" }, 5],
    ["reportSeat", { id: "L2-A12" }, 10],
    ["bookRoom", { key: "2026-05-28/0/GDR-A" }, 15],
    ["completeMission", { key: "nav", points: 15, day: "2026-05-28" }, 15],
  ])("%s pays out once, however often it is repeated", (type, payload, gain) => {
    const action = { type, ...payload };
    expect(run([action, action, action]).student.points).toBe(789 + gain);
  });

  it("lets a daily mission be claimed again the next day", () => {
    const claim = (day) => ({ type: "completeMission", key: "nav", points: 15, day });
    expect(run([claim("2026-05-28"), claim("2026-05-29")]).student.points).toBe(789 + 30);
  });

  it("never pays guests, and guest activity leaves the student untouched", () => {
    const state = run([
      { type: "earn", points: 5, guest: true },
      { type: "reserveSeat", id: "L2-A12", guest: true },
      { type: "completeMission", key: "nav", points: 15, day: "d", guest: true },
    ]);
    expect(state.guest.points).toBe(0);
    expect(state.guest.reservedSeats).toEqual(["L2-A12"]);
    expect(state.student).toEqual(createSession().student);
  });
});

describe("redeeming", () => {
  it("deducts the price and issues the voucher together", () => {
    const { student } = run([{ type: "redeem", reward: latte, code: "SN-A" }]);
    expect(student.points).toBe(639);
    expect(student.vouchers).toEqual([{ code: "SN-A", reward: latte }]);
  });

  it("refuses to overdraw", () => {
    const before = createSession();
    const after = run([{ type: "redeem", reward: { name: "Yacht", pts: 790 }, code: "SN-A" }], before);
    expect(after.student).toBe(before.student);
  });

  it("allows spending the exact balance", () => {
    expect(run([{ type: "redeem", reward: { name: "x", pts: 789 }, code: "SN-A" }]).student.points).toBe(0);
  });

  it("does not charge twice for one code", () => {
    const action = { type: "redeem", reward: latte, code: "SN-A" };
    expect(run([action, action]).student.points).toBe(639);
  });
});

describe("friends", () => {
  it("ignores blank, duplicate and own-ID requests", () => {
    const add = (code) => ({ type: "requestFriend", code });
    const { friends } = run([add(" 25000001 "), add("25000001"), add("  "), add("25064627")]).student;
    expect(friends.filter(f => f.pending)).toEqual([{ id: "25000001", name: "25000001", pending: true }]);
  });

  it("removes only the chosen friend", () => {
    const { friends } = run([{ type: "removeFriend", id: "danny" }]).student;
    expect(friends.map(f => f.id)).toEqual(["wei-ling", "ming-en", "ly-ern"]);
  });
});

describe("accounts", () => {
  const spent = run([{ type: "redeem", reward: latte, code: "SN-A" }]);

  it.each([undefined, "", " 25064627 "])("resumes the same student when signing in with %j", (sid) => {
    expect(sessionReducer(spent, { type: "signIn", sid }).student).toBe(spent.student);
  });

  it("does not show one student's vouchers to another", () => {
    const { student } = sessionReducer(spent, { type: "signIn", sid: "25000001" });
    expect(student.account.sid).toBe("25000001");
    expect(student.vouchers).toEqual([]);
  });

  it("uses the details entered at registration and demo values for blanks", () => {
    const { student } = sessionReducer(spent, { type: "register", account: { name: " Aisyah ", sid: "", program: "Law" } });
    expect(student.account).toMatchObject({ name: "Aisyah", sid: "25064627", program: "Law" });
  });

  it("gives guests no identity or balance", () => {
    expect(toUser(createSession(), true)).toEqual({ name: "", sid: null, points: 0, guest: true });
  });
});

it("dayKey uses the local calendar day", () => {
  expect(dayKey(new Date(2026, 0, 5, 23, 59))).toBe("2026-01-05");
});

it("rejects unknown actions instead of ignoring a typo", () => {
  expect(() => run([{ type: "redeeem" }])).toThrow(/Unknown session action/);
});
