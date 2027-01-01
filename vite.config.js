import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base "./" lets the app work from any folder, also on GitHub Pages
export default defineConfig({ plugins: [react()], base: "./" });
