import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { viteSingleFile } from "vite-plugin-singlefile";

// Bundles everything into one dist/index.html (used for the shareable preview)
export default defineConfig({
  plugins: [react(), viteSingleFile()],
});
