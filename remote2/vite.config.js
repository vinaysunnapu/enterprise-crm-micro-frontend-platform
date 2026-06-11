import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import federation from "@originjs/vite-plugin-federation";

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: "remote2",
      filename: "remoteEntry.js",
      exposes: {
        "./Remote2App": "./src/Remote2App.jsx",
      },
      shared: ["react", "react-dom", "react-router-dom", "@reduxjs/toolkit", "react-redux"],
    }),
  ],
  server: {
    port: 3002,
    strictPort: true,
  },
  preview: {
    port: 3002,
    strictPort: true,
  },
  build: {
    target: "esnext",
  },
});