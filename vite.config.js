import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { viteSingleFile } from "vite-plugin-singlefile";

// Content-Security-Policy, applied to production builds only (the dev server
// needs inline scripts and a websocket for hot reload).
function contentSecurityPolicy(standalone) {
  const policy = [
    "default-src 'none'",
    // The standalone file has no separate script files, so its bundle is inline.
    `script-src ${standalone ? "'unsafe-inline'" : "'self'"}`,
    // React inline styles and the per-screen <style> blocks need 'unsafe-inline'.
    `style-src ${standalone ? "" : "'self' "}'unsafe-inline' https://fonts.googleapis.com`,
    "font-src https://fonts.gstatic.com",
    `img-src ${standalone ? "" : "'self' "}data: blob:`,
    "base-uri 'none'",
    "form-action 'none'",
  ].join("; ");
  return {
    name: "sunnav-csp",
    apply: "build",
    transformIndexHtml: () => [{
      tag: "meta",
      attrs: { "http-equiv": "Content-Security-Policy", content: policy },
      injectTo: "head-prepend",
    }],
  };
}

export default defineConfig(({ mode }) => {
  const standalone = mode === "standalone";
  return {
    // Relative URLs so the build works from any sub-path (e.g. GitHub Pages).
    base: "./",
    plugins: [react(), contentSecurityPolicy(standalone), ...(standalone ? [viteSingleFile()] : [])],
    build: { outDir: standalone ? "dist-standalone" : "dist", chunkSizeWarningLimit: 800 },
    test: {
      environment: "jsdom",
      include: ["tests/unit/**/*.test.{js,jsx}"],
      setupFiles: ["tests/unit/setup.js"],
      restoreMocks: true,
    },
  };
});
