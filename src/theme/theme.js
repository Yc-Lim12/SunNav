// SunNav theme: warm sunrise default + palette variants + dark mode + colour-blind

export const PALETTES = {
  sunrise: {
    name: "Sunrise",
    primary: "#F97316",   // orange-500
    primaryDeep: "#EA580C",
    accent: "#FBBF24",    // amber-400
    rose: "#F43F5E",
    bg: "#FFF7ED",        // orange-50
    bgDark: "#0B0A09",
    surface: "#FFFFFF",
    surfaceDark: "#1C1917",
    elev: "#FFFBF5",
    elevDark: "#292524",
    text: "#1C1917",
    textDark: "#FAFAF9",
    sub: "#78716C",
    subDark: "#A8A29E",
    border: "#F5E6D3",
    borderDark: "#3F3A35",
    good: "#16A34A",
    bad: "#DC2626",
  },
  ocean: {
    name: "Ocean",
    primary: "#0EA5E9",
    primaryDeep: "#0284C7",
    accent: "#06B6D4",
    rose: "#EC4899",
    bg: "#F0F9FF",
    bgDark: "#0A0F1A",
    surface: "#FFFFFF",
    surfaceDark: "#0F172A",
    elev: "#F8FBFE",
    elevDark: "#1E293B",
    text: "#0F172A",
    textDark: "#F1F5F9",
    sub: "#64748B",
    subDark: "#94A3B8",
    border: "#E0F2FE",
    borderDark: "#1E293B",
    good: "#10B981",
    bad: "#EF4444",
  },
  forest: {
    name: "Forest",
    primary: "#16A34A",
    primaryDeep: "#15803D",
    accent: "#84CC16",
    rose: "#F43F5E",
    bg: "#F0FDF4",
    bgDark: "#0A1410",
    surface: "#FFFFFF",
    surfaceDark: "#14201A",
    elev: "#F7FEF9",
    elevDark: "#1F2E26",
    text: "#14532D",
    textDark: "#ECFDF5",
    sub: "#64748B",
    subDark: "#A7F3D0",
    border: "#DCFCE7",
    borderDark: "#1F2E26",
    good: "#10B981",
    bad: "#EF4444",
  },
  royal: {
    name: "Royal",
    primary: "#7C3AED",
    primaryDeep: "#6D28D9",
    accent: "#A78BFA",
    rose: "#F472B6",
    bg: "#F5F3FF",
    bgDark: "#0F0A1A",
    surface: "#FFFFFF",
    surfaceDark: "#1A1230",
    elev: "#FAF7FF",
    elevDark: "#241A3D",
    text: "#1E1B4B",
    textDark: "#EDE9FE",
    sub: "#6D28D9",
    subDark: "#C4B5FD",
    border: "#EDE9FE",
    borderDark: "#2D2150",
    good: "#10B981",
    bad: "#EF4444",
  },
  sunway: {
    name: "Sunway Red",
    primary: "#D72638",
    primaryDeep: "#A91D2A",
    accent: "#F59E0B",
    rose: "#EC4899",
    bg: "#FEF2F2",
    bgDark: "#0B0707",
    surface: "#FFFFFF",
    surfaceDark: "#1C0F11",
    elev: "#FFF7F7",
    elevDark: "#2A1518",
    text: "#1F0808",
    textDark: "#FEF2F2",
    sub: "#7C2D2D",
    subDark: "#FCA5A5",
    border: "#FEE2E2",
    borderDark: "#3F1A1D",
    good: "#16A34A",
    bad: "#DC2626",
  },
  classic: {
    name: "Classic Navy",
    primary: "#0F2849",         // deep navy — primary brand
    primaryDeep: "#091B33",
    accent: "#F97316",          // sun accent — pops cleanly on navy (gradients stay mono-navy)
    rose: "#5EAAD6",            // cool steel-blue instead of warm rose
    bg: "#FFFFFF",
    bgDark: "#070D17",
    surface: "#FFFFFF",
    surfaceDark: "#0F1A2C",
    elev: "#F6F8FB",
    elevDark: "#172238",
    text: "#0F2849",
    textDark: "#E8EEF7",
    sub: "#64748B",
    subDark: "#94A3B8",
    border: "#E4E9F0",
    borderDark: "#1E2A40",
    good: "#10B981",
    bad: "#EF4444",
  },
};

// Resolve theme tokens given palette key, dark mode, colourBlind flag
export function resolveTheme(paletteKey, dark, colourBlind) {
  const p = PALETTES[paletteKey] || PALETTES.sunrise;
  const t = {
    primary: p.primary,
    primaryDeep: p.primaryDeep,
    accent: p.accent,
    rose: p.rose,
    bg: dark ? p.bgDark : p.bg,
    surface: dark ? p.surfaceDark : p.surface,
    elev: dark ? p.elevDark : p.elev,
    text: dark ? p.textDark : p.text,
    sub: dark ? p.subDark : p.sub,
    border: dark ? p.borderDark : p.border,
    good: p.good,
    bad: p.bad,
    occupied: p.bad,
    available: p.good,
    paletteName: p.name,
    dark,
  };
  // Smooth single-hue hero gradient (no two-color "shine") for big surfaces + avatars
  t.heroGrad = `linear-gradient(155deg, ${p.primary} 0%, ${p.primaryDeep} 100%)`;
  // Link / inline-action color: brand primary on light, accent on dark (stays legible)
  t.link = dark ? p.accent : p.primary;
  if (colourBlind) {
    // Use blue/orange — colourblind-safe pair (Wong palette)
    t.available = "#0072B2";
    t.occupied = "#E69F00";
    t.good = "#0072B2";
    t.bad = "#E69F00";
  }
  return t;
}
