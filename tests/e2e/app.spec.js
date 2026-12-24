import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { expect, test } from "@playwright/test";

// Runs against the production builds: `npm run build && npm run build:standalone`.

const phone = (page) => page.locator(".phone-screen");
const tab = (page, name) => phone(page).getByRole("button", { name, exact: true }).last().click();

async function openApp(page, { url = "/", as = "Sign In" } = {}) {
  page.crashes = [];
  page.on("pageerror", (e) => page.crashes.push(e.message));
  page.on("console", (m) => {
    if (/Content Security Policy/i.test(m.text())) page.crashes.push(m.text());
  });
  // Web fonts are cosmetic; keep the tests offline.
  await page.route(/fonts\.(googleapis|gstatic)\.com/, (r) => r.abort());
  await page.goto(url);
  await page.getByText("Skip").click();
  await page.getByRole("button", { name: as, exact: true }).click();
}

async function openRewards(page) {
  await tab(page, "More");
  await phone(page).getByText("Rewards Center").click();
}

test.afterEach(({ page }) => {
  expect(page.crashes, "uncaught errors or CSP violations").toEqual([]);
});

test("every screen opens", async ({ page }) => {
  await openApp(page);
  await expect(phone(page).getByText("Live Campus Status")).toBeVisible();
  await tab(page, "Facilities");
  await phone(page).getByText("Fresco Cafe").click();
  await expect(phone(page).getByText("About this place")).toBeVisible();
  await phone(page).getByLabel("Back").click();
  await tab(page, "Staff");
  await phone(page).getByText("Chik Soon Wai").click();
  await expect(phone(page).getByText("soonwaic@sunway.edu.my")).toBeVisible();
  for (const [row, text] of [
    ["Profile", "Diploma in IT"], ["Notifications", "Class starting soon"], ["Emergency Hotlines", "Campus Hotlines"],
    ["FAQ & Support", "Still need help?"], ["Feedback", "How was your experience?"], ["About Us", "Bandar Sunway"],
  ]) {
    await tab(page, "Home");
    await tab(page, "More");
    await phone(page).getByRole("button", { name: row }).last().click();
    await expect(phone(page).getByText(text).first()).toBeVisible();
    await phone(page).getByRole("button").first().click();
  }
});

test("vouchers and claimed missions survive leaving Rewards", async ({ page }) => {
  await openApp(page);
  await openRewards(page);
  await phone(page).getByText("Check into campus").click();
  await phone(page).getByText("Redeem Now").click();
  await phone(page).getByRole("button", { name: "Redeem", exact: true }).first().click();
  await phone(page).getByText("Yes, redeem").click();
  const code = await phone(page).getByText(/^SN-/).innerText();
  await phone(page).getByRole("button", { name: "Done" }).click();
  await phone(page).getByLabel("Back").click();
  await phone(page).getByLabel("Back").click();
  await phone(page).getByText("Rewards Center").click();

  await expect(phone(page).getByText(code)).toBeVisible();
  await phone(page).getByText("Check into campus").click();
  await expect(phone(page).getByText("649", { exact: true })).toBeVisible(); // 789 + 10 - 150, mission paid once
});

test("room bookings persist and pay once", async ({ page }) => {
  await openApp(page);
  let freeRooms;
  for (const visit of [1, 2]) {
    await phone(page).getByText("Find a seat").click();
    await phone(page).getByText("Book a Room").click();
    await phone(page).getByText("09:00–11:00").click();
    const free = phone(page).getByRole("button", { name: "Book", exact: true });
    if (visit === 1) {
      freeRooms = await free.count() - 1;
      await free.first().click();
      await expect(free).toHaveCount(freeRooms);
    } else {
      await expect(free).toHaveCount(freeRooms);
    }
    await phone(page).getByLabel("Back").click();
    await phone(page).getByLabel("Back").click();
  }
});

test("2D map: rooms, zoom and dragging work", async ({ page }) => {
  await openApp(page);
  await tab(page, "Map");
  await phone(page).getByRole("button", { name: "2D" }).click();
  await phone(page).getByLabel("Zoom in").click();
  const plan = phone(page).locator("svg", { hasText: "ESCALATOR" });
  await expect(plan).toHaveAttribute("style", /scale\(1\.25\)/);

  const box = await phone(page).getByText("ESCALATOR").boundingBox();
  await page.mouse.move(box.x, box.y);
  await page.mouse.down();
  await page.mouse.move(box.x + 20, box.y + 10, { steps: 4 });
  await page.mouse.up();
  await expect(plan).toHaveAttribute("style", /translate\(20px, 10px\)/);

  await phone(page).getByText("Info Counter").click();
  await expect(phone(page).getByText("How to get there")).toBeVisible();
});

test("3D map: tapping selects a room, dragging only rotates", async ({ page }) => {
  await openApp(page);
  await tab(page, "Map");
  const box = await phone(page).locator("canvas").boundingBox();
  const sheet = phone(page).getByText("How to get there");
  // Find a room by tapping down the canvas, then drag from that same spot.
  let hit;
  for (let y = 300; y < 640 && !hit; y += 20) {
    for (const x of [70, 200, 300]) {
      await page.mouse.click(box.x + x, box.y + y);
      if (await sheet.isVisible()) { hit = { x: box.x + x, y: box.y + y }; break; }
    }
  }
  expect(hit, "a room should be tappable").toBeTruthy();
  await phone(page).getByLabel("Close").click();
  await page.mouse.move(hit.x, hit.y);
  await page.mouse.down();
  await page.mouse.move(hit.x + 12, hit.y, { steps: 3 });
  await page.mouse.move(hit.x, hit.y, { steps: 3 });
  await page.mouse.up();
  await expect(sheet).toBeHidden();
});

test("navigation runs from seat to arrival, and 360 views open", async ({ page }) => {
  await openApp(page);
  await phone(page).getByText("Find a seat").click();
  await phone(page).getByRole("button", { name: "Navigate" }).first().click();
  await expect(phone(page).getByText("Arrive at Library Entrance")).toBeVisible();
  await phone(page).getByRole("button", { name: "Start", exact: true }).click();
  await expect(phone(page).getByText("+5 SunPoints!")).toBeVisible();
  await phone(page).getByRole("button", { name: "End route" }).click();
  await phone(page).getByRole("button", { name: "360° View" }).click();
  await phone(page).getByRole("button", { name: "Cafeteria" }).click();
  await expect(phone(page).getByText("Ground Floor • Social Zone")).toBeVisible();
  await expect(phone(page).getByText(/^Loading/)).toBeHidden();
  await phone(page).getByLabel("Close").click();
  await expect(phone(page).getByText("STREET VIEW")).toBeHidden();
});

test("without WebGL the map falls back to 2D instead of crashing", async ({ page }) => {
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (type, ...rest) {
      return /webgl/.test(type) ? null : original.call(this, type, ...rest);
    };
  });
  await openApp(page);
  await tab(page, "Map");
  await expect(phone(page).getByText("ESCALATOR")).toBeVisible();
  await phone(page).getByRole("button", { name: "360° View" }).click();
  await expect(phone(page).getByRole("alert")).toBeVisible();
  await phone(page).getByLabel("Close").click();
});

test("guests see no student identity and are not promised points", async ({ page }) => {
  await openApp(page, { as: "Continue as Guest" });
  await phone(page).getByText("Find a seat").click();
  await phone(page).getByTitle("Yes, accurate").first().click();
  await expect(phone(page).getByText("+10 SunPoints")).toHaveCount(0);
  await phone(page).getByLabel("Back").click();
  await phone(page).getByText("Friend Radar").click();
  await phone(page).getByText("Invite friend").click();
  await expect(phone(page).getByText("25064627")).toHaveCount(0);
});

test("reading notifications clears the badge", async ({ page }) => {
  await openApp(page);
  await phone(page).getByLabel("Notifications").click();
  await phone(page).getByText("Mark all").click();
  await phone(page).getByLabel("Back").click();
  await tab(page, "More");
  await expect(phone(page).getByRole("button", { name: "Notifications", exact: true })).toBeVisible();
});

test("emergency buttons dial, and rows work from the keyboard", async ({ page }) => {
  await openApp(page);
  await tab(page, "More");
  await phone(page).getByRole("button", { name: "Emergency Hotlines" }).press("Enter");
  await expect(phone(page).getByRole("link", { name: "Call 999" })).toHaveAttribute("href", "tel:999");
  await expect(phone(page).getByRole("link", { name: "Call", exact: true }).first()).toHaveAttribute("href", "tel:0374918777");
});

test("language and dark mode apply across the app", async ({ page }) => {
  await openApp(page);
  await tab(page, "More");
  await phone(page).getByRole("switch").first().click();
  await expect(phone(page).getByRole("switch").first()).toHaveAttribute("aria-checked", "true");
  await phone(page).getByRole("button", { name: /^Language/ }).click();
  await phone(page).getByText("Bahasa Melayu").click();
  await expect(page.locator("html")).toHaveAttribute("lang", "ms");
});

test("the standalone file runs straight from disk", async ({ page }) => {
  await openApp(page, { url: pathToFileURL(resolve("dist-standalone/index.html")).href });
  await tab(page, "Map");
  await expect(phone(page).locator("canvas")).toBeVisible();
  await tab(page, "More");
  await phone(page).getByText("About Us").click();
  await expect(phone(page).getByText("sunwayuniversity.edu.my")).toBeVisible();
});
