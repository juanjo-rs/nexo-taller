import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const raiz = fileURLToPath(new URL("../..", import.meta.url));

export default defineConfig({
  root: path.join(raiz, "labs/vite"),
  envDir: raiz,
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.join(raiz, "labs/vite/src"),
      zod: path.join(raiz, "node_modules/zod"),
    },
  },
  server: {
    fs: { allow: [raiz] },
  },
  optimizeDeps: {
    include: ["zod"],
  },
  build: {
    outDir: path.join(raiz, "dist"),
    emptyOutDir: true,
  },
});
