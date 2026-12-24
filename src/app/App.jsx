import React from "react";
import { createTranslator } from "../i18n/index.js";
import { PhoneFrame } from "../components/PhoneFrame.jsx";
import { TabBar } from "../components/ui.jsx";
import { LoginScreen } from "../features/auth/LoginScreen.jsx";
import { OnboardingScreen } from "../features/auth/OnboardingScreen.jsx";
import { RegisterScreen } from "../features/auth/RegisterScreen.jsx";
import { SplashScreen } from "../features/auth/SplashScreen.jsx";
import { DirectoryScreen } from "../features/directory/DirectoryScreen.jsx";
import { FacilitiesScreen } from "../features/facilities/FacilitiesScreen.jsx";
import { FacilityDetailScreen } from "../features/facilities/FacilityDetailScreen.jsx";
import { FriendRadarScreen } from "../features/friends/FriendRadarScreen.jsx";
import { HomeScreenNavy } from "../features/home/HomeScreen.jsx";
import { MapScreen } from "../features/map/MapScreen.jsx";
import { AboutScreen } from "../features/more/AboutScreen.jsx";
import { EmergencyScreen } from "../features/more/EmergencyScreen.jsx";
import { FAQScreen } from "../features/more/FAQScreen.jsx";
import { FeedbackScreen } from "../features/more/FeedbackScreen.jsx";
import { LanguageScreen } from "../features/more/LanguageScreen.jsx";
import { MoreScreen } from "../features/more/MoreScreen.jsx";
import { NotificationsScreen } from "../features/notifications/NotificationsScreen.jsx";
import { ProfileScreen } from "../features/profile/ProfileScreen.jsx";
import { RewardsScreen } from "../features/rewards/RewardsScreen.jsx";
import { LibraryBookingScreen } from "../features/seats/LibraryBookingScreen.jsx";
import { SeatFinderScreen } from "../features/seats/SeatFinderScreen.jsx";
import { PALETTES, resolveTheme } from "../theme/theme.js";
import { TweakColor, TweakRadio, TweakSection, TweakToggle, TweaksPanel, useTweaks } from "../tweaks/TweaksPanel.jsx";
import { useSession } from "../hooks/useSession.js";
import { ErrorBoundary } from "../components/ErrorBoundary.jsx";
import { unreadIds } from "../features/notifications/notificationData.js";

// SunNav Navy variant — defaults to Classic Navy palette + navy Home screen

export const NAVY_TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "dark": false,
  "palette": "classic",
  "cbMode": false,
  "lang": "en",
  "density": "regular",
  "gamification": true,
  "userType": "student",
  "mapVariant": "3d",
  "seatVariant": "cards",
  "homeVariant": "navy",
  "profileVariant": "clean"
}/*EDITMODE-END*/;

const TABS = ["home", "map", "facilities", "directory", "more"];

const SUB_SCREENS = {
  profile: ProfileScreen, rewards: RewardsScreen, notifications: NotificationsScreen,
  seatfinder: SeatFinderScreen, librarybooking: LibraryBookingScreen, friends: FriendRadarScreen, about: AboutScreen,
  faq: FAQScreen, feedback: FeedbackScreen, emergency: EmergencyScreen,
  language: LanguageScreen, facilitydetail: FacilityDetailScreen,
};

export function NavyApp() {
  const [tweaks, setTweak] = useTweaks(NAVY_TWEAK_DEFAULTS);
  const theme = resolveTheme(tweaks.palette, tweaks.dark, tweaks.cbMode);
  const t = createTranslator(tweaks.lang);
  const setLang = (l) => setTweak("lang", l);

  const [route, setRoute] = React.useState("splash");
  const [seatFocus, setSeatFocus] = React.useState(null);
  const [mapTarget, setMapTarget] = React.useState(null);
  const [facilityFocus, setFacilityFocus] = React.useState(null);
  const [tab, setTab] = React.useState("home");
  const { user, session, dispatch } = useSession(tweaks.userType === "guest");
  const unreadCount = unreadIds(session.readNotifications).length;

  React.useEffect(() => {
    if (route === "splash") {
      const id = setTimeout(() => setRoute("onboarding"), 2200);
      return () => clearTimeout(id);
    }
  }, [route]);

  React.useEffect(() => { document.documentElement.lang = tweaks.lang; }, [tweaks.lang]);

  const addPoints = (points) => dispatch({ type: "earn", points });
  function goto(r) {
    if (r !== "seatfinder") setSeatFocus(null); // the building filter applies to one visit
    if (TABS.includes(r)) { setTab(r); setRoute("app"); }
    else setRoute(r);
  }
  function enterApp(userType) { setTweak("userType", userType); goto("home"); }
  function onSignOut() { setTab("home"); goto("login"); }

  const densityScale = tweaks.density === "compact" ? 0.92 : tweaks.density === "comfy" ? 1.08 : 1;

  let content;
  if (route === "splash") content = <SplashScreen theme={theme} t={t}/>;
  else if (route === "onboarding") content = <OnboardingScreen theme={theme} t={t} onDone={() => setRoute("login")}/>;
  else if (route === "login") content = <LoginScreen theme={theme} t={t} lang={tweaks.lang} setLang={setLang}
    onLogin={(sid) => { dispatch({ type: "signIn", sid }); enterApp("student"); }}
    onGuest={() => enterApp("guest")}/>;
  else if (route === "register") content = <RegisterScreen theme={theme} t={t}
    onDone={(account) => { dispatch({ type: "register", account }); enterApp("student"); }}
    goLogin={() => setRoute("login")}/>;
  else if (route === "app") {
    content = (
      <>
        {tab === "home" && <HomeScreenNavy theme={theme} t={t} user={user} tweaks={tweaks} goto={goto} addPoints={addPoints} hasUnread={unreadCount > 0}/>}
        {tab === "map" && <MapScreen theme={theme} t={t} user={user} tweaks={{...tweaks, setTweak}} goto={goto} addPoints={addPoints} setSeatFocus={(loc) => setSeatFocus(loc)} navTarget={mapTarget} onClearNavTarget={() => setMapTarget(null)}/>}
        {tab === "facilities" && <FacilitiesScreen theme={theme} t={t} onOpenFacility={(f) => { setFacilityFocus(f); goto("facilitydetail"); }}/>}
        {tab === "directory" && <DirectoryScreen theme={theme} t={t} lang={tweaks.lang}/>}
        {tab === "more" && <MoreScreen theme={theme} t={t} user={user} tweaks={{...tweaks, setTweak}} setTweak={setTweak} lang={tweaks.lang} goto={goto} onSignOut={onSignOut} unreadCount={unreadCount}/>}
        <TabBar theme={theme} active={tab} onChange={setTab} t={t}/>
      </>
    );
  } else {
    const Sub = SUB_SCREENS[route];
    content = Sub ? <Sub theme={theme} t={t} user={user} session={session} dispatch={dispatch} tweaks={{...tweaks, setTweak}} setTweak={setTweak} lang={tweaks.lang} setLang={setLang} goto={goto} addPoints={addPoints} focusLocation={seatFocus} onClearFocus={() => setSeatFocus(null)} facility={facilityFocus} onNavigate={(zone) => { setMapTarget(zone); goto("map"); }}/> : null;
  }

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "30px 20px", background: "#E8EEF7", fontSize: `${densityScale}em` }}>
      <PhoneFrame theme={theme}>
        <div style={{ position: "absolute", inset: 0, fontFamily: "'Inter', -apple-system, system-ui, sans-serif" }}>
          <ErrorBoundary key={`${route}/${tab}`} theme={theme} t={t} onHome={() => goto("home")}>{content}</ErrorBoundary>
        </div>
      </PhoneFrame>

      <TweaksPanel title="SunNav Navy">
        <TweakSection label="Appearance"/>
        <TweakToggle label="Dark mode" value={tweaks.dark} onChange={(v) => setTweak("dark", v)}/>
        <TweakColor label="Brand palette" value={tweaks.palette}
          options={["classic","sunrise","ocean","forest","royal","sunway"].map(k => PALETTES[k].primary)}
          onChange={(v) => {
            const key = Object.keys(PALETTES).find(k => PALETTES[k].primary === v) || "classic";
            setTweak("palette", key);
          }}/>
        <TweakToggle label="Colour-blind mode" value={tweaks.cbMode} onChange={(v) => setTweak("cbMode", v)}/>
        <TweakRadio label="Density" value={tweaks.density} options={["compact","regular","comfy"]} onChange={(v) => setTweak("density", v)}/>

        <TweakSection label="Locale"/>
        <TweakRadio label="Language" value={tweaks.lang} options={["en","ms","zh"]} onChange={(v) => setTweak("lang", v)}/>

        <TweakSection label="Account"/>
        <TweakRadio label="User type" value={tweaks.userType} options={["student","guest"]} onChange={(v) => setTweak("userType", v)}/>
        <TweakToggle label="Gamification" value={tweaks.gamification} onChange={(v) => setTweak("gamification", v)}/>

        <TweakSection label="Variations"/>
        <TweakRadio label="Map" value={tweaks.mapVariant} options={["3d","topdown"]} onChange={(v) => setTweak("mapVariant", v)}/>
        <TweakRadio label="Profile" value={tweaks.profileVariant} options={["gamified","clean"]} onChange={(v) => setTweak("profileVariant", v)}/>

        <TweakSection label="Quick Nav"/>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6, padding: "0 12px 8px" }}>
          {[
            ["splash","Splash"], ["onboarding","Onboarding"],
            ["login","Login"], ["register","Register"],
            ["app","Home"], ["seatfinder","Seat Finder"],
            ["friends","Friends"], ["rewards","Rewards"],
            ["profile","Profile"], ["notifications","Notifications"],
            ["about","About"], ["faq","FAQ"],
            ["feedback","Feedback"], ["emergency","Emergency"],
          ].map(([k,l]) => (
            <button key={k} onClick={() => goto(k === "app" ? "home" : k)} style={{
              padding: "7px 8px", borderRadius: 8, border: "1px solid #d4d4d8", background: "#fff",
              fontSize: 11, fontWeight: 600, color: "#222", cursor: "pointer",
            }}>{l}</button>
          ))}
        </div>
      </TweaksPanel>
    </div>
  );
}
