// Diese Zeile sagt TypeScript, dass es den Block "test" für Vitest gibt
/// <reference types="vitest/config" />
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  // Das Plugin, mit dem Vite React-Code versteht
  plugins: [react()],
  server: {
    // Die Seite läuft auf Port 5173 (die GitHub-Callback-URL nutzt genau diesen Port)
    port: 5173,
    // Ist der Port belegt, bricht Vite ab, statt einen anderen zu nehmen
    strictPort: true,
    proxy: {
      // Alle Anfragen an /api leitet Vite ans Backend auf Port 3001 weiter
      "/api": "http://localhost:3001",
    },
  },
  test: {
    // Tests laufen in einem simulierten Browser
    environment: "jsdom",
    // Diese Datei läuft vor jedem Test
    setupFiles: "./src/setupTests.ts",
  },
});
