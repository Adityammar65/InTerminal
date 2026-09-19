import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    chunkSizeWarningLimit: 600,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("node_modules/react-router")) return "router";
          if (id.includes("node_modules/react-icons")) return "icons";
          if (id.includes("node_modules/framer-motion")) return "motion";
          if (id.includes("node_modules/react")) return "vendor";
          if (id.includes("react-syntax-highlighter")) return "syntax";
        },
      },
    },
  },
});
