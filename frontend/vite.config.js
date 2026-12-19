import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          "vendor-react": ["react", "react-dom", "react-router-dom"],
          "vendor-motion": ["motion"],
          "vendor-three": ["three"],
          "vendor-monaco": ["@monaco-editor/react", "monaco-editor/editor/editor.api"],
        },
      },
    },
  },
  server: {
    port: 5173,
    // Dev proxy so the browser talks to one origin; backend defaults to :5001 (avoids macOS AirPlay on :5000)
    proxy: { "/api": process.env.VITE_API_PROXY || "http://127.0.0.1:5001" },
  },
});
