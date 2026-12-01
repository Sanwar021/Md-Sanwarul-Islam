import { defineConfig } from "astro/config";
import react from "@astrojs/react";

export default defineConfig({
  site: "https://md-sanwarul-islam-one.vercel.app",
  srcDir: "./astro",
  build: {
    format: "file",
  },
  integrations: [react()],
});
