import { resolve } from "node:path";
import { defineConfig } from "vite-plus";

export default defineConfig({
  base: "./",
  fmt: {},
  build: {
    rollupOptions: {
      input: {
        index: resolve(import.meta.dirname, "index.html"),
        work: resolve(import.meta.dirname, "work.html"),
        story: resolve(import.meta.dirname, "story.html"),
      },
    },
  },
  server: {
    allowedHosts: process.env.FREECODE_PREVIEW_HOST ? [process.env.FREECODE_PREVIEW_HOST] : [],
  },
});
