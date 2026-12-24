import React from "react";

// Shared icon set — line icons drawn as SVG, currentColor

export function Icon({ name, size = 22, stroke = 1.8 }) {
  const s = { width: size, height: size, fill: "none", stroke: "currentColor", strokeWidth: stroke, strokeLinecap: "round", strokeLinejoin: "round" };
  switch (name) {
    case "home": return <svg viewBox="0 0 24 24" {...s}><path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/></svg>;
    case "map": return <svg viewBox="0 0 24 24" {...s}><path d="M9 3L3 5v16l6-2 6 2 6-2V3l-6 2-6-2z"/><path d="M9 3v16M15 5v16"/></svg>;
    case "facilities": return <svg viewBox="0 0 24 24" {...s}><path d="M3 21V9l9-6 9 6v12"/><path d="M3 21h18"/><path d="M9 21v-6h6v6"/><path d="M9.5 11h1.5v1.5H9.5z" strokeWidth="0" fill="currentColor"/><path d="M13 11h1.5v1.5H13z" strokeWidth="0" fill="currentColor"/></svg>;
    case "people": return <svg viewBox="0 0 24 24" {...s}><circle cx="9" cy="8" r="3.5"/><path d="M3 21c0-3.5 2.7-6 6-6s6 2.5 6 6"/><circle cx="17" cy="9" r="2.5"/><path d="M15 21c0-2.8 1.8-4.5 4-4.5"/></svg>;
    case "more": return <svg viewBox="0 0 24 24" {...s}><circle cx="6" cy="12" r="1.2" fill="currentColor"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/><circle cx="18" cy="12" r="1.2" fill="currentColor"/></svg>;
    case "seat": return <svg viewBox="0 0 24 24" {...s}><path d="M5 10V6a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v4"/><path d="M3 18a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v2"/><path d="M5 20v2M19 20v2"/></svg>;
    case "calendar": return <svg viewBox="0 0 24 24" {...s}><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>;
    case "radar": return <svg viewBox="0 0 24 24" {...s}><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/><path d="M12 3v9l6-3"/></svg>;
    case "qr": return <svg viewBox="0 0 24 24" {...s}><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3M20 14v3M14 20h3M17 17h4M20 20v1"/></svg>;
    case "filter": return <svg viewBox="0 0 24 24" {...s}><path d="M3 5h18M6 12h12M10 19h4"/></svg>;
    case "plug": return <svg viewBox="0 0 24 24" {...s}><path d="M9 2v5M15 2v5"/><path d="M6 7h12v4a6 6 0 0 1-12 0V7z"/><path d="M12 17v5"/></svg>;
    case "snow": return <svg viewBox="0 0 24 24" {...s}><path d="M12 2v20M3 7l18 10M3 17L21 7M8 4l4 2 4-2M8 20l4-2 4 2"/></svg>;
    case "wifi": return <svg viewBox="0 0 24 24" {...s}><path d="M5 12a10 10 0 0 1 14 0"/><path d="M8.5 15.5a5 5 0 0 1 7 0"/><circle cx="12" cy="19" r="1" fill="currentColor"/></svg>;
    case "volume": return <svg viewBox="0 0 24 24" {...s}><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16 8a5 5 0 0 1 0 8M19 5a9 9 0 0 1 0 14"/></svg>;
    case "quiet": return <svg viewBox="0 0 24 24" {...s}><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16 9l4 6M20 9l-4 6"/></svg>;
    case "search": return <svg viewBox="0 0 24 24" {...s}><circle cx="11" cy="11" r="7"/><path d="M21 21l-5-5"/></svg>;
    case "arrow-right": return <svg viewBox="0 0 24 24" {...s}><path d="M5 12h14M13 5l7 7-7 7"/></svg>;
    case "arrow-left": return <svg viewBox="0 0 24 24" {...s}><path d="M19 12H5M11 19l-7-7 7-7"/></svg>;
    case "chevron-right": return <svg viewBox="0 0 24 24" {...s}><path d="M9 6l6 6-6 6"/></svg>;
    case "chevron-down": return <svg viewBox="0 0 24 24" {...s}><path d="M6 9l6 6 6-6"/></svg>;
    case "check": return <svg viewBox="0 0 24 24" {...s}><path d="M4 12l5 5L20 6"/></svg>;
    case "close": return <svg viewBox="0 0 24 24" {...s}><path d="M6 6l12 12M6 18L18 6"/></svg>;
    case "star": return <svg viewBox="0 0 24 24" {...s}><path d="M12 3l2.7 6 6.3.6-4.8 4.3 1.4 6.4L12 16.9l-5.6 3.4 1.4-6.4L3 9.6 9.3 9z"/></svg>;
    case "flame": return <svg viewBox="0 0 24 24" {...s}><path d="M12 3s4 4 4 8a4 4 0 0 1-8 0c0-1 .5-2 1-2.5-.3 1 .5 2 1.5 2 .8 0 1.5-.7 1.5-1.5 0-2-1-3-1-6 0 0 1 0 1 0z"/></svg>;
    case "bell": return <svg viewBox="0 0 24 24" {...s}><path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4l2-2z"/><path d="M10 20a2 2 0 0 0 4 0"/></svg>;
    case "gift": return <svg viewBox="0 0 24 24" {...s}><rect x="3" y="9" width="18" height="12" rx="1"/><path d="M3 13h18M12 9v12"/><path d="M12 9c-2-3-5-2-5 0s2 1 5 0c3 1 5 2 5 0s-3-3-5 0z"/></svg>;
    case "settings": return <svg viewBox="0 0 24 24" {...s}><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .4 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.4 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.9.4l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .4-1.9 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.4-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.4H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.4l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.4 1.9V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>;
    case "phone": return <svg viewBox="0 0 24 24" {...s}><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c1 .3 1.9.6 2.9.7a2 2 0 0 1 1.7 2z"/></svg>;
    case "globe": return <svg viewBox="0 0 24 24" {...s}><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>;
    case "moon": return <svg viewBox="0 0 24 24" {...s}><path d="M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10z"/></svg>;
    case "sun": return <svg viewBox="0 0 24 24" {...s}><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>;
    case "logout": return <svg viewBox="0 0 24 24" {...s}><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/></svg>;
    case "shield": return <svg viewBox="0 0 24 24" {...s}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>;
    case "help": return <svg viewBox="0 0 24 24" {...s}><circle cx="12" cy="12" r="9"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01"/></svg>;
    case "info": return <svg viewBox="0 0 24 24" {...s}><circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/></svg>;
    case "message": return <svg viewBox="0 0 24 24" {...s}><path d="M21 11.5a8 8 0 0 1-11.7 7.1L3 21l2.4-6.3A8 8 0 1 1 21 11.5z"/></svg>;
    case "edit": return <svg viewBox="0 0 24 24" {...s}><path d="M17 3a2.8 2.8 0 0 1 4 4L7.5 20.5 2 22l1.5-5.5z"/></svg>;
    case "compass": return <svg viewBox="0 0 24 24" {...s}><circle cx="12" cy="12" r="9"/><path d="M16.2 7.8l-2.1 6.3-6.3 2.1 2.1-6.3z"/></svg>;
    case "layers": return <svg viewBox="0 0 24 24" {...s}><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5M2 12l10 5 10-5"/></svg>;
    case "locate": return <svg viewBox="0 0 24 24" {...s}><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/></svg>;
    case "coffee": return <svg viewBox="0 0 24 24" {...s}><path d="M17 8h1a3 3 0 1 1 0 6h-1"/><path d="M3 8h14v7a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V8z"/><path d="M6 3v3M10 3v3M14 3v3"/></svg>;
    case "book": return <svg viewBox="0 0 24 24" {...s}><path d="M4 4h7a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H4V4z"/><path d="M20 4h-7a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h8V4z"/></svg>;
    case "heart": return <svg viewBox="0 0 24 24" {...s}><path d="M20.8 5.2a5.5 5.5 0 0 0-7.8 0L12 6.2l-1-1a5.5 5.5 0 1 0-7.8 7.8l1 1L12 22l7.8-7.8 1-1a5.5 5.5 0 0 0 0-7.9z"/></svg>;
    case "lock": return <svg viewBox="0 0 24 24" {...s}><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>;
    case "eye": return <svg viewBox="0 0 24 24" {...s}><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>;
    case "logo": return (
      <svg viewBox="0 0 32 32" width={size} height={size}>
        <defs>
          <clipPath id="sn-lcp">
            <circle cx="16" cy="12.5" r="8"/>
          </clipPath>
        </defs>
        {/* Pin teardrop */}
        <path d="M16 2C10 2 5 7 5 13C5 21 16 30 16 30C16 30 27 21 27 13C27 7 22 2 16 2Z" fill="#0D2241"/>
        {/* White badge circle */}
        <circle cx="16" cy="12.5" r="8" fill="white"/>
        {/* 8-point compass star clipped to circle */}
        <g clipPath="url(#sn-lcp)">
          <path d="M16 5.5 L16.38 11.58 L18.83 9.67 L16.92 12.12 L23 12.5 L16.92 12.88 L18.83 15.33 L16.38 13.42 L16 19.5 L15.62 13.42 L13.17 15.33 L15.08 12.88 L9 12.5 L15.08 12.12 L13.17 9.67 L15.62 11.58 Z" fill="#0D2241"/>
        </g>
        {/* Center jewel */}
        <circle cx="16" cy="12.5" r="1.4" fill="#0D2241"/>
        <circle cx="16" cy="12.5" r="0.5" fill="white"/>
      </svg>
    );
    case "sparkle": return <svg viewBox="0 0 24 24" {...s}><path d="M12 3l1.5 5.5L19 10l-5.5 1.5L12 17l-1.5-5.5L5 10l5.5-1.5z"/><path d="M19 17l.7 2.3L22 20l-2.3.7L19 23l-.7-2.3L16 20l2.3-.7z"/></svg>;
    case "send": return <svg viewBox="0 0 24 24" {...s}><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg>;
    case "trophy": return <svg viewBox="0 0 24 24" {...s}><path d="M6 4h12v4a6 6 0 0 1-12 0V4z"/><path d="M6 6H3v2a3 3 0 0 0 3 3M18 6h3v2a3 3 0 0 1-3 3"/><path d="M9 20h6M10 14v6M14 14v6"/></svg>;
    case "warning": return <svg viewBox="0 0 24 24" {...s}><path d="M12 3l10 18H2L12 3z"/><path d="M12 10v5M12 18h.01"/></svg>;
    case "users": return <svg viewBox="0 0 24 24" {...s}><circle cx="9" cy="8" r="3.5"/><path d="M3 21c0-3.5 2.7-6 6-6s6 2.5 6 6"/><circle cx="17" cy="9" r="2.5"/><path d="M15 21c0-2.8 1.8-4.5 4-4.5"/></svg>;
    case "user": return <svg viewBox="0 0 24 24" {...s}><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8"/></svg>;
    case "mail": return <svg viewBox="0 0 24 24" {...s}><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>;
    case "door": return <svg viewBox="0 0 24 24" {...s}><path d="M5 21V3h14v18"/><path d="M3 21h18M15 12h.01"/></svg>;
    case "accessible": return <svg viewBox="0 0 24 24" {...s}><circle cx="12" cy="4" r="1.6" fill="currentColor"/><path d="M9 8h6M11 8v5h4l2 5"/><path d="M11 13a4.5 4.5 0 1 0 3.3 7.6"/></svg>;
    case "dollar": return <svg viewBox="0 0 24 24" {...s}><path d="M12 1v22"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>;
    case "camera": return <svg viewBox="0 0 24 24" {...s}><path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="3.5"/></svg>;
    default: return null;
  }
}
