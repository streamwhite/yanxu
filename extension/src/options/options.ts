import {
	clampChannelsSubmitBatchIntervalSeconds,
	clampChannelsSubmitBatchSize,
	MS_PER_SECOND,
} from "../shared/channels-submit-batch-config.js";
import {
	loadChannelsSubmitBatchSettings,
	saveChannelsSubmitBatchSettings,
} from "../shared/extension-settings.js";
import { initBrowserFileSourceUi } from "./browser-file-source-ui.js";
import {
	CHANNELS_BATCH_SETTINGS_SAVED_STATUS_ID,
	CHANNELS_BATCH_SETTINGS_SAVED_TEXT,
	CHANNELS_SUBMIT_BATCH_INTERVAL_SECONDS_INPUT_ID,
	CHANNELS_SUBMIT_BATCH_SIZE_INPUT_ID,
} from "./options-ui.js";

const SAVED_STATUS_VISIBLE_MS = 1_500 as const;

function byId(elementId: string): HTMLElement | null {
	return document.getElementById(elementId);
}

async function loadSettingsIntoInputs(
	batchSizeInput: HTMLInputElement,
	intervalSecondsInput: HTMLInputElement,
): Promise<void> {
	const config = await loadChannelsSubmitBatchSettings();
	batchSizeInput.value = String(clampChannelsSubmitBatchSize(config.batchSize));
	intervalSecondsInput.value = String(
		clampChannelsSubmitBatchIntervalSeconds(config.batchIntervalMs / MS_PER_SECOND),
	);
}

function showSavedStatus(status: HTMLElement): void {
	status.textContent = CHANNELS_BATCH_SETTINGS_SAVED_TEXT;
	status.classList.remove("hidden");
	window.setTimeout(() => status.classList.add("hidden"), SAVED_STATUS_VISIBLE_MS);
}

async function persistSettings(
	batchSizeInput: HTMLInputElement,
	intervalSecondsInput: HTMLInputElement,
	status: HTMLElement,
): Promise<void> {
	const batchSize = clampChannelsSubmitBatchSize(Number(batchSizeInput.value));
	const intervalSeconds = clampChannelsSubmitBatchIntervalSeconds(
		Number(intervalSecondsInput.value),
	);
	const config = await saveChannelsSubmitBatchSettings({
		batchSize,
		batchIntervalMs: intervalSeconds * MS_PER_SECOND,
	});
	batchSizeInput.value = String(config.batchSize);
	intervalSecondsInput.value = String(
		clampChannelsSubmitBatchIntervalSeconds(config.batchIntervalMs / MS_PER_SECOND),
	);
	showSavedStatus(status);
}

export async function bootstrapOptionsUi(): Promise<void> {
	await initBrowserFileSourceUi();

	const batchSizeInput = byId(CHANNELS_SUBMIT_BATCH_SIZE_INPUT_ID);
	const intervalSecondsInput = byId(CHANNELS_SUBMIT_BATCH_INTERVAL_SECONDS_INPUT_ID);
	const status = byId(CHANNELS_BATCH_SETTINGS_SAVED_STATUS_ID);

	if (!(batchSizeInput instanceof HTMLInputElement)) return;
	if (!(intervalSecondsInput instanceof HTMLInputElement)) return;
	if (!(status instanceof HTMLElement)) return;

	await loadSettingsIntoInputs(batchSizeInput, intervalSecondsInput);

	const save = (): void => {
		void persistSettings(batchSizeInput, intervalSecondsInput, status);
	};
	batchSizeInput.addEventListener("change", save);
	intervalSecondsInput.addEventListener("change", save);
}

