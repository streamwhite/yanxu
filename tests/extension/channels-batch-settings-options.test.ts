import { readFileSync } from "node:fs";
import {
	CHANNELS_BATCH_SETTINGS_SAVED_STATUS_ID,
	CHANNELS_SUBMIT_BATCH_INTERVAL_SECONDS_INPUT_ID,
	CHANNELS_SUBMIT_BATCH_SIZE_INPUT_ID,
} from "../../extension/src/options/options-ui";

const OPTIONS_UI_PATH = "entrypoints/options/App.tsx";
const OPTIONS_HTML_PATH = "entrypoints/options/index.html";
const POPUP_UI_PATH = "entrypoints/control/App.tsx";
const MANIFEST_PATH = "extension/manifest.base.json";
const OPEN_OPTIONS_BUTTON_ID = "openOptionsButton";

describe("channels batch settings options page", () => {
	const optionsUi = readFileSync(OPTIONS_UI_PATH, "utf8");
	const optionsHtml = readFileSync(OPTIONS_HTML_PATH, "utf8");
	const popupUi = readFileSync(POPUP_UI_PATH, "utf8");
	const manifest = JSON.parse(readFileSync(MANIFEST_PATH, "utf8")) as {
		options_ui?: { page?: string; open_in_tab?: boolean };
	};

	it("declares the 视频号 batch inputs on the options page", () => {
		expect(optionsUi).toContain(`id="${CHANNELS_SUBMIT_BATCH_SIZE_INPUT_ID}"`);
		expect(optionsUi).toContain(
			`id="${CHANNELS_SUBMIT_BATCH_INTERVAL_SECONDS_INPUT_ID}"`,
		);
		expect(optionsUi).toContain("素材文件夹");
		expect(optionsUi).toContain("任务文件");
		expect(optionsUi).not.toContain("本地任务文件");
		expect(optionsUi).toContain(`id="${CHANNELS_BATCH_SETTINGS_SAVED_STATUS_ID}"`);
		expect(optionsHtml).toContain('src="./main.tsx"');
	});

	it("keeps batch inputs and the settings link out of the popup", () => {
		expect(popupUi).not.toContain(CHANNELS_SUBMIT_BATCH_SIZE_INPUT_ID);
		expect(popupUi).not.toContain(CHANNELS_SUBMIT_BATCH_INTERVAL_SECONDS_INPUT_ID);
		expect(popupUi).not.toContain(`id="${OPEN_OPTIONS_BUTTON_ID}"`);
	});

	it("registers the options page in the manifest", () => {
		expect(manifest.options_ui?.page).toBe("options.html");
		expect(manifest.options_ui?.open_in_tab).toBe(true);
	});
});
