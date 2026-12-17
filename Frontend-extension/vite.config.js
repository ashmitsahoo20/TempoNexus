import path from "path";
import { readFileSync, writeFileSync } from "fs";
import { fileURLToPath } from "url";
import { defineConfig } from "vite";
import { loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const extensionManifestPlugin = (mode) => {
  const env = loadEnv(mode, __dirname, "");
  const configuredBackendUrl = env.VITE_BACKEND_URL?.trim();
  let backendPermission = "https://*.onrender.com/*";
  let isLocalBackend = !configuredBackendUrl;

  if (configuredBackendUrl) {
    try {
      const backendUrl = new URL(configuredBackendUrl);
      if (!["http:", "https:"].includes(backendUrl.protocol)) {
        throw new Error("VITE_BACKEND_URL must use http or https");
      }
      backendPermission = `${backendUrl.origin}/*`;
      isLocalBackend = ["localhost", "127.0.0.1", "[::1]"].includes(
        backendUrl.hostname,
      );
    } catch (error) {
      throw new Error(`Invalid VITE_BACKEND_URL: ${error.message}`, {
        cause: error,
      });
    }
  }

  return {
    name: "temponexus-extension-manifest",
    writeBundle() {
      const manifestPath = path.resolve(__dirname, "dist/manifest.json");
      const manifestJson = JSON.parse(readFileSync(manifestPath, "utf8"));
      manifestJson.host_permissions = Array.from(
        new Set([
          backendPermission,
          ...(isLocalBackend ? ["http://localhost:3001/*"] : []),
        ]),
      );
      writeFileSync(
        manifestPath,
        `${JSON.stringify(manifestJson, null, 2)}\n`,
        "utf8",
      );
    },
  };
};

export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwindcss(), extensionManifestPlugin(mode)],

  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },

  build: {
    modulePreload: false,
    rollupOptions: {
      input: {
        main: path.resolve(__dirname, "index.html"),
        popup: path.resolve(__dirname, "popup.html"),
        blocked: path.resolve(__dirname, "blocked.html"),
        background: path.resolve(__dirname, "src/background/background.js"),
      },

      output: {
        entryFileNames: (chunkInfo) => {
          if (chunkInfo.name === "background") {
            return "background.js";
          }

          return "assets/[name]-[hash].js";
        },
      },
    },
  },
}));
