import React from "react";

export function QRCodeBox({ data, theme, size = 160 }) {
  const grid = 14;
  let seed = 0;
  for (let i = 0; i < data.length; i++) seed = (seed * 31 + data.charCodeAt(i)) >>> 0;
  function rand() {
    seed = (seed * 1103515245 + 12345) >>> 0;
    return (seed >>> 8) / 16777216;
  }
  const cell = size / grid;
  const cells = [];
  for (let y = 0; y < grid; y++) {
    for (let x = 0; x < grid; x++) {
      const inFinder = (x < 3 && y < 3) || (x < 3 && y >= grid - 3) || (x >= grid - 3 && y < 3);
      if (inFinder) continue;
      if (rand() > 0.55) cells.push([x, y]);
    }
  }
  const finders = [[0, 0], [0, grid - 3], [grid - 3, 0]];
  return (
    <div style={{
      width: size, height: size, background: "#fff", borderRadius: 12,
      padding: 8, margin: "0 auto", boxShadow: `0 2px 10px rgba(0,0,0,0.08)`,
    }}>
      <svg viewBox={`0 0 ${size} ${size}`} width="100%" height="100%">
        <rect x="0" y="0" width={size} height={size} fill="#fff"/>
        {cells.map(([x, y], i) => (
          <rect key={i} x={x * cell} y={y * cell} width={cell} height={cell} fill="#0B1220"/>
        ))}
        {finders.map(([fx, fy], i) => (
          <g key={"f" + i}>
            <rect x={fx * cell} y={fy * cell} width={cell * 3} height={cell * 3} fill="#0B1220"/>
            <rect x={(fx + 0.6) * cell} y={(fy + 0.6) * cell} width={cell * 1.8} height={cell * 1.8} fill="#fff"/>
            <rect x={(fx + 1.1) * cell} y={(fy + 1.1) * cell} width={cell * 0.8} height={cell * 0.8} fill="#0B1220"/>
          </g>
        ))}
      </svg>
    </div>
  );
}
