import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({

  plugins: [
    react(),
    tailwindcss(),
  ],

  base: "/treeman-service/",

  build: {

    assetsInlineLimit: 4096,

    chunkSizeWarningLimit: 1000,

  },

});