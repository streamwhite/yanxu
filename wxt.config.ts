import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "wxt";
import { createExtensionConfig } from "thallus";

const ROOT_DIR = path.dirname(fileURLToPath(import.meta.url));
const EXTENSION_PUBLIC_KEY =
	"MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAvfbDBmoMJ2M1RcwoJBn8eDo6T4j13yK8dSiMITAZwjVG2K58IIry0XBlbrcWjnw03eVJIZVuub09QWj8w5ghnWNBlHHzFeauRdo1Vy5NbzzhRJhor+znFyl87+A+aOg2/i3x30h1OX8X5ZxVHiTd6+OyC60BOGJ97U5ib4556Z+m4lhg9RSKZFrlyCqgRDf15UXLjx9SpYzKlwYulUoeGz3lpgOE08ujsgpQCJwNVXOBteln42bdFagE3Z3vNBnZ17uuVSgNDb/evc96Ot4qMHRfkO9yTA6UDPlMDdTRBTkJmuXdFO8e/YWhEyshpDszaNy98PLAerIOihFJbfglEwIDAQAB";

process.env.WXT_EXTENSION_PUBLIC_KEY ??= EXTENSION_PUBLIC_KEY;

const manifest = JSON.parse(
	readFileSync(path.join(ROOT_DIR, "extension/manifest.base.json"), "utf8"),
) as {
	name: string;
	description: string;
	version: string;
	permissions: string[];
	host_permissions: string[];
	icons: Record<string, string>;
	action: Record<string, unknown>;
	options_ui: Record<string, unknown>;
};

const base = createExtensionConfig({
	name: manifest.name,
	description: manifest.description,
	modules: ["@wxt-dev/module-react"],
	vitePlugins: [tailwindcss()],
	manifest: {
		version: manifest.version,
		permissions: manifest.permissions,
		host_permissions: manifest.host_permissions,
		icons: manifest.icons,
		action: manifest.action,
		options_ui: manifest.options_ui,
	},
});

export default defineConfig({
	...base,
	hooks: {
		...base.hooks,
		"build:manifestGenerated": (
			_wxt: unknown,
			generated: { options_ui?: { open_in_tab?: boolean } },
		) => {
			if (generated.options_ui) generated.options_ui.open_in_tab = true;
		},
	},
	vite: () => ({
		...base.vite(),
		resolve: {
			alias: {
				"@yanxu/domain": path.join(ROOT_DIR, "packages/domain/src/index.ts"),
			},
		},
	}),
} as never);
