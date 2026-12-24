import * as THREE from "three";
// StreetView360 — native Three.js 360° panorama viewer with hotspot navigation
// Uses procedurally-generated equirectangular textures (campus-themed) — drop in real 360 photos by replacing imageUrl in PANO_SCENES

// === PANORAMIC SCENES ===
// Each scene is a generated canvas (2048x1024 equirectangular). The user can replace
// these with real 360 photos captured by Sunway's IWN team — just set `imageUrl`.
export const PANO_SCENES = {
  foyer: {
    id: "foyer",
    name: "University Foyer",
    floor: "Ground Floor",
    sky: ["#87CEEB", "#B4D7E8"],
    ground: ["#E8DCC4", "#C9B98C"],
    accent: "#F97316",
    buildings: [
      { x: 0.05, w: 0.15, h: 0.35, color: "#4D7C0F", label: "STARBUCKS" },
      { x: 0.22, w: 0.13, h: 0.30, color: "#DC2626", label: "SUNWAY ORIGINALS" },
      { x: 0.38, w: 0.18, h: 0.40, color: "#F59E0B", label: "CAFETERIA" },
      { x: 0.59, w: 0.15, h: 0.38, color: "#60A5FA", label: "LIBRARY" },
      { x: 0.76, w: 0.13, h: 0.28, color: "#A78BFA", label: "INFO" },
      { x: 0.90, w: 0.10, h: 0.32, color: "#EC4899", label: "FRESCO" },
    ],
    hotspots: [
      { angle: -50, dist: 7, to: "starbucks", label: "Starbucks" },
      { angle: 30, dist: 7, to: "library", label: "Library" },
      { angle: 120, dist: 8, to: "cafeteria", label: "Cafeteria" },
    ],
  },
  starbucks: {
    id: "starbucks",
    name: "Starbucks",
    floor: "Foyer • GF",
    sky: ["#4D7C0F", "#84CC16"],
    ground: ["#3E2723", "#5D4037"],
    accent: "#10B981",
    buildings: [
      { x: 0.10, w: 0.30, h: 0.55, color: "#1B5E20", label: "STARBUCKS COFFEE" },
      { x: 0.45, w: 0.20, h: 0.40, color: "#33691E", label: "" },
      { x: 0.70, w: 0.20, h: 0.50, color: "#1B5E20", label: "" },
    ],
    hotspots: [
      { angle: 180, dist: 8, to: "foyer", label: "Back to Foyer" },
    ],
  },
  library: {
    id: "library",
    name: "Main Library",
    floor: "Ground Floor • Quiet Zone",
    sky: ["#1E3A8A", "#3B82F6"],
    ground: ["#1F2937", "#4B5563"],
    accent: "#60A5FA",
    buildings: [
      { x: 0.05, w: 0.40, h: 0.65, color: "#1E40AF", label: "MAIN LIBRARY" },
      { x: 0.55, w: 0.35, h: 0.55, color: "#1E3A8A", label: "READING HALL" },
    ],
    hotspots: [
      { angle: 180, dist: 8, to: "foyer", label: "Back to Foyer" },
      { angle: 60, dist: 6, to: "library_l2", label: "Level 2" },
    ],
  },
  library_l2: {
    id: "library_l2",
    name: "Library • Level 2",
    floor: "Quiet Study",
    sky: ["#0F2849", "#1E3A8A"],
    ground: ["#0F172A", "#1E293B"],
    accent: "#0EA5E9",
    buildings: [
      { x: 0.05, w: 0.90, h: 0.4, color: "#1E293B", label: "STUDY POD AREA" },
    ],
    hotspots: [
      { angle: 180, dist: 7, to: "library", label: "Down to L1" },
    ],
  },
  cafeteria: {
    id: "cafeteria",
    name: "Cafeteria",
    floor: "Ground Floor • Social Zone",
    sky: ["#FBBF24", "#F59E0B"],
    ground: ["#92400E", "#78350F"],
    accent: "#F97316",
    buildings: [
      { x: 0.05, w: 0.25, h: 0.45, color: "#B91C1C", label: "HAWKER STALLS" },
      { x: 0.35, w: 0.25, h: 0.40, color: "#C2410C", label: "" },
      { x: 0.65, w: 0.30, h: 0.50, color: "#B91C1C", label: "DINING HALL" },
    ],
    hotspots: [
      { angle: 180, dist: 8, to: "foyer", label: "Back to Foyer" },
    ],
  },
};

// === GENERATE EQUIRECTANGULAR TEXTURE ===
export function generatePanoTexture(scene) {
  const W = 2048, H = 1024;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");

  // Sky (top half) — radial gradient with sun
  const skyGrad = ctx.createLinearGradient(0, 0, 0, H / 2);
  skyGrad.addColorStop(0, scene.sky[0]);
  skyGrad.addColorStop(1, scene.sky[1]);
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, W, H / 2);

  // Sun glare
  const sunGrad = ctx.createRadialGradient(W * 0.7, H * 0.15, 0, W * 0.7, H * 0.15, 280);
  sunGrad.addColorStop(0, "rgba(255, 240, 200, 0.95)");
  sunGrad.addColorStop(0.3, "rgba(255, 220, 150, 0.5)");
  sunGrad.addColorStop(1, "rgba(255, 220, 150, 0)");
  ctx.fillStyle = sunGrad;
  ctx.fillRect(0, 0, W, H);

  // Distant haze band
  const hazeGrad = ctx.createLinearGradient(0, H * 0.42, 0, H * 0.52);
  hazeGrad.addColorStop(0, "rgba(255,255,255,0)");
  hazeGrad.addColorStop(0.5, "rgba(255,255,255,0.4)");
  hazeGrad.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = hazeGrad;
  ctx.fillRect(0, H * 0.42, W, H * 0.10);

  // Buildings (around the horizon)
  scene.buildings.forEach(b => {
    const bx = b.x * W;
    const bw = b.w * W;
    const bh = b.h * H;
    const by = H / 2 - bh * 0.5;
    // Main facade
    ctx.fillStyle = b.color;
    ctx.fillRect(bx, by, bw, bh);
    // Roof gradient
    const roofGrad = ctx.createLinearGradient(0, by, 0, by + 30);
    roofGrad.addColorStop(0, "rgba(0,0,0,0.4)");
    roofGrad.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = roofGrad;
    ctx.fillRect(bx, by, bw, 30);
    // Windows grid
    const winCols = Math.max(3, Math.floor(bw / 50));
    const winRows = Math.max(2, Math.floor(bh / 50));
    const winW = bw / (winCols + 1);
    const winH = bh / (winRows + 1.5);
    for (let r = 0; r < winRows; r++) {
      for (let c = 0; c < winCols; c++) {
        const wx = bx + winW * 0.5 + c * winW;
        const wy = by + winH * 0.7 + r * winH;
        const lit = Math.random() > 0.35;
        ctx.fillStyle = lit ? "rgba(255, 230, 150, 0.85)" : "rgba(20, 30, 50, 0.6)";
        ctx.fillRect(wx, wy, winW * 0.5, winH * 0.5);
      }
    }
    // Label
    if (b.label) {
      ctx.fillStyle = "rgba(255,255,255,0.95)";
      ctx.font = `bold ${Math.min(28, bw / 8)}px sans-serif`;
      ctx.textAlign = "center";
      ctx.fillText(b.label, bx + bw / 2, by + bh / 2 + 6);
    }
  });

  // Ground (bottom half) — gradient + tile pattern
  const groundGrad = ctx.createLinearGradient(0, H / 2, 0, H);
  groundGrad.addColorStop(0, scene.ground[0]);
  groundGrad.addColorStop(1, scene.ground[1]);
  ctx.fillStyle = groundGrad;
  ctx.fillRect(0, H / 2, W, H / 2);

  // Tile pattern radiating outward (perspective stripes)
  ctx.strokeStyle = "rgba(0,0,0,0.12)";
  ctx.lineWidth = 2;
  for (let i = 0; i < 80; i++) {
    const x = (i / 80) * W;
    ctx.beginPath();
    ctx.moveTo(x, H / 2 + 20);
    ctx.lineTo(W / 2 + (x - W / 2) * 6, H);
    ctx.stroke();
  }
  // Horizontal floor lines
  for (let i = 1; i < 12; i++) {
    const y = H / 2 + Math.pow(i / 12, 1.5) * (H / 2);
    ctx.strokeStyle = `rgba(0,0,0,${0.05 + (i / 12) * 0.15})`;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(W, y);
    ctx.stroke();
  }

  // Subtle vignette around bottom (your feet area)
  const vignGrad = ctx.createRadialGradient(W / 2, H, 0, W / 2, H, W * 0.6);
  vignGrad.addColorStop(0, "rgba(0,0,0,0.4)");
  vignGrad.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = vignGrad;
  ctx.fillRect(0, H / 2, W, H / 2);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace || tex.colorSpace;
  return tex;
}
