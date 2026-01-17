import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";

export default defineConfig(({ mode }) => ({
  base: mode === "production" ? "/react-retrogaming-tracker/" : "/",
  plugins: [react()],
}));