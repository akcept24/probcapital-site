import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite"
import path from "path";
import honoDevPlugin from "./vite/plugins/hono-dev-plugin";

const root = path.resolve(__dirname, "../..");

export default defineConfig(({ mode }) => {
	const env = loadEnv(mode, root, '');
	Object.assign(process.env, env);

	return {
		// NOTE: the Runable analytics plugin (OneDollarStats) is intentionally
		// NOT in this list anymore — it injected the tracker into every page
		// unconditionally. Analytics is now loaded by the CookieConsent
		// component only after the visitor accepts cookies.
		plugins: [honoDevPlugin(), react(), tailwind()],
		resolve: {
			alias: {
				"@": path.resolve(__dirname, "./src/web"),
			},
		},
		server: {
			allowedHosts: true,
			hmr: { overlay: false, }
		}
	};
});
