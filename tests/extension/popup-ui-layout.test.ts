import { readFileSync } from "node:fs";

const POPUP_UI_PATH = "entrypoints/control/App.tsx";
const OPTIONS_UI_PATH = "entrypoints/options/App.tsx";
const POPUP_HTML_PATH = "entrypoints/control/index.html";
const OPTIONS_HTML_PATH = "entrypoints/options/index.html";

describe("popup UI layout", () => {
	const popupUi = readFileSync(POPUP_UI_PATH, "utf8");
	const optionsUi = readFileSync(OPTIONS_UI_PATH, "utf8");
	const popupHtml = readFileSync(POPUP_HTML_PATH, "utf8");
	const optionsHtml = readFileSync(OPTIONS_HTML_PATH, "utf8");

	it("hides the internal batch job tagline", () => {
		expect(popupUi).not.toContain("Batch job (v3)");
	});

	it("keeps platform scope in the preparation section", () => {
		const prepStart = popupUi.indexOf('step="01"');
		const prepEnd = popupUi.indexOf('step="02"');
		const scopeIndex = popupUi.indexOf('id="batchPlatformScopeSelect"');
		const uploadFillIndex = popupUi.indexOf('id="uploadAndFillAllTabsButton"');
		expect(scopeIndex).toBeGreaterThan(prepStart);
		expect(scopeIndex).toBeLessThan(prepEnd);
		expect(uploadFillIndex).toBeGreaterThan(prepEnd);
	});

	it("opens the upload tabs from the upload step instead of a separate step", () => {
		expect(popupUi).not.toContain('id="openAllTabsButton"');
		expect(popupUi).not.toContain("打开上传页面");
	});

	it("presents the three popup areas as numbered workflow steps", () => {
		expect(popupUi.match(/<StepTitle step=/g)).toHaveLength(3);
		expect(popupUi).toMatch(/step="01"[\s\S]*准备/);
		expect(popupUi).toMatch(/step="02"[\s\S]*上传和填写/);
		expect(popupUi).toMatch(/step="03"[\s\S]*发布（审核后）/);
	});

	it("keeps the video upload and horizontal cover controls together", () => {
		expect(popupUi).toMatch(
			/id="submitHorizontalCoverCheckbox"[\s\S]*id="uploadAndFillAllTabsButton"/,
		);
	});

	it("removes the long action explanations from static markup", () => {
		expect(popupUi).not.toContain(
			"Uploads videos on all tabs, waits for pages to settle, then fills fields and cover.",
		);
		expect(popupUi).not.toContain(
			"After reviewing tabs in the browser, submit all tabs on bilibili, douyin, and 视频号.",
		);
	});

	it("does not show the 视频号 batch settings label text", () => {
		expect(popupUi).not.toContain("视频号 batch settings");
		expect(popupUi).not.toContain('id="openOptionsButton"');
	});

	it("keeps the progress log hidden and exposes a copy button", () => {
		expect(popupUi).toContain('id="copyBatchProgressLogButton"');
		expect(popupUi).toMatch(/<pre id="batchProgressLog"[^>]*hidden/);
	});

	it("keeps the task source button and status in the popup", () => {
		expect(popupUi).toContain('id="openBrowserFileSourceButton"');
		expect(popupUi).not.toContain('id="jobFilePathInput"');
		expect(popupUi).toContain('id="browserFileSourceStatus"');
		expect(optionsUi).toContain('id="chooseBrowserJobFileButton"');
		expect(optionsUi).toContain('id="chooseBrowserAssetsDirButton"');
		expect(optionsUi).toContain('id="restoreBrowserSourcePermissionButton"');
	});

	it("renders the task source status in a smaller font", () => {
		expect(popupUi).toMatch(/id="browserFileSourceStatus"[\s\S]{0,200}size="xs"/);
	});

	it("loads the React surfaces from their HTML entrypoints", () => {
		expect(popupHtml).toContain('id="root"');
		expect(popupHtml).toContain('src="./main.tsx"');
		expect(optionsHtml).toContain('id="root"');
		expect(optionsHtml).toContain('src="./main.tsx"');
	});

	it("does not expose upload-to-fill delay settings", () => {
		expect(popupUi).not.toContain('id="fieldsSettleMsInput"');
		expect(optionsUi).not.toContain('id="fieldsSettleMsInput"');
		expect(optionsUi).not.toContain("上传与填充");
	});
});
