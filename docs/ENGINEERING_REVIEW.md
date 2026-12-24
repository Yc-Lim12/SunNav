# SunNav engineering review

## Summary

The repository was one 15.6 MB HTML file: 8,227 lines, no build, tests or documentation. It compiled its own source code in the browser on every load. The interface was good; the structure around it made it slow, fragile and hard to change.

It is now a modular React project with a build, 39 unit and component tests, 12 browser tests and a CI workflow. Several real bugs are fixed. The 17 main screens show exactly the same text as before.

**Before real students use it, three things need decisions** (details under *Still open*):

1. The repository is public and contains real-looking staff names, work emails and a student ID.
2. There is no backend, so sign-in, points and bookings are not real.
3. Friend Radar shares location by default, but the app's own terms say it is opt-in.

## Results

| | Before | After |
| --- | --- | --- |
| Standalone file | 15.6 MB | 2.8 MB |
| Website build, first load (gzipped code) | not available | 120 KB, plus 134 KB when the map opens |
| Time to the onboarding screen* | 5.8 s | 2.5 s |
| Scripts loaded from other sites | 4 | 0 |
| Automated tests | 0 | 51 |

\* One run each on the same test machine with network excluded. Both include the intentional 2.2 s splash screen.

## How existing behaviour was protected

1. Text and screenshots of 17 screens were captured from the original file.
2. The file was split by a script that parsed the code and moved it unchanged. The result matched: identical text, and the only visible difference was the live countdown clock. This is its own commit.
3. Fixes were made on top, and the comparison was repeated. Text is still identical; pixels differ only in the countdown and the animated map pin.

## Bugs fixed

The first four were reproduced in the original file before being fixed. The rest were found by reading the code.

| Bug | Cause | Fix |
| --- | --- | --- |
| Vouchers disappeared after leaving Rewards, though points had been spent | Each screen held its own data and lost it on navigation | Data moved to one session store, `src/app/session.js` |
| Daily missions could be claimed repeatedly by reopening Rewards | Same | Same; missions reset by calendar date |
| 2D map: tapping rooms and the zoom buttons did nothing | The map captured the pointer on press, so taps never reached them | Capture only once a drag starts |
| Opening the map without WebGL blanked the entire app | Unhandled error | The map falls back to 2D; a crash in any screen now offers a way home |
| "Call 999" and all hotline buttons did nothing | No action attached | They are now phone links |
| Seat reservations, seat reports, room bookings and friends were also lost, so points could be earned again | Same cause as vouchers | Same fix |
| Rotating the 3D map could open a room; a room behind another could be chosen | Drags counted as taps; rooms checked in list order | Drags ignored; nearest room wins |
| 3D map ignored a switch to dark mode while open | Scene built once | Rebuilt when the mode changes |
| Registering ignored the name and programme, and accepted mismatched passwords | Values discarded | Details are used; a mismatch blocks submission |
| Browsing as a guest erased the student's points | Shared balance | Guest and student are separate |
| Guests were told they had earned points, and saw a student's ID as their friend code | Same | Corrected |
| Notification badge always showed 3 | Fixed number | Shows the real unread count |
| "Copied!" appeared even when copying failed | Result not checked | Shown only on success |

## Review by area

**Architecture.** One folder per feature, shared components, and one place for session data. Screens request a change (`redeem`, `bookRoom`) instead of editing state themselves.

**Code quality.** Explicit imports replace dozens of shared globals. Five unused pieces of code, including a complete second home screen, were removed. ESLint runs clean.

**SOLID.** This is functional React, so only parts apply. Single responsibility was the main failure and drove the split. Rules are now pure functions separate from the interface, so they can be tested alone. Some screens are still long: Map and Rewards are each around 450 lines, mostly layout.

**Database design.** There is no database, so there was nothing to improve, and adding one was out of scope. If a backend is built, the rules that matter most are:

- Record points as a ledger of entries, with the balance as their sum, not as one editable number.
- Make bookings unique on room, date and slot in the database itself, so two people cannot book the same room.
- Give each voucher a unique code and a `redeemed_at` time; redeem in one transaction with the points deduction.
- Store friendships with a status, and share location only when both sides have accepted.

**Security.**

- No third-party scripts load at runtime. One of the original four, Three.js, had no integrity check.
- Built pages carry a Content Security Policy that blocks unexpected scripts and connections. The standalone file must allow inline scripts, so its policy is weaker.
- Voucher codes use the browser's secure random generator.
- The design panel only accepts messages from the page embedding it.
- `npm audit` reports no known vulnerabilities.

None of this makes the points system trustworthy: anyone can edit what runs in their own browser. That needs a server.

**Performance.** The largest cost was a 360° photo stored as an 11.4 MB PNG and mislabelled as JPEG; it is now a 1.4 MB JPEG with no difference visible side by side. Production React replaces the development version, and code is compiled ahead of time. The 3D map now releases graphics memory when closed and pauses while covered.

**Error handling.** Crash containment, a WebGL fallback and an honest clipboard result, as above. Message timers are cancelled when a screen closes.

**Accessibility.** Clickable rows and cards work from the keyboard, switches announce their state, and the main icon-only buttons have names. This is not a full audit: dialogs do not yet trap focus or close with Escape.

**Testing.** Unit tests cover the points, voucher, booking, friend and account rules, translation completeness and data integrity. Browser tests cover the main journeys and the fixed bugs, against both builds.

## Still open

Needs your decision:

1. **Personal data in a public repository.** `staffData.js` lists named staff with work emails and some extensions, and the demo account and friends look like real people. If they are real and permission was not given, replace them with invented ones. Deleting them now would not remove them from Git history or the original HTML file.
2. **Backend.** Real sign-in (ideally the university's own), points, bookings and live seat data all need one. Until then, avoid inviting people to type their real university password: the sign-in screen currently asks for it, although nothing is sent or stored.
3. **Friend Radar default.** Sharing starts on, while the terms and privacy text say opt-in.
4. **Claims the app cannot support**, such as ">95% accuracy" from IoT sensors and offline maps in the FAQ.

Known limitations, left unchanged:

- The voucher QR image is decorative and will not scan; the written code works as the reference.
- The orange button on Home and "Earn 5 points now" still give points on every tap. They look like demo shortcuts.
- Library slots earlier today can still be booked.
- The sign-in screen has no link to Register. "Forgot password?" and "Change photo" do nothing, and feedback is not sent anywhere.
- The "Facilities" map layer has no effect.
- Some text is English-only, mainly on Home, Notifications and Seat Finder.
- The app is drawn inside a fixed-size phone frame, so it does not adapt to a real phone screen.
- Fonts still come from Google Fonts, with a system fallback offline.
- Design-panel changes are not saved into the built files. The editable defaults are in `src/app/App.jsx`.
