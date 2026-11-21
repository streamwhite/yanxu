import { createExtensionContext, createSettings, getBrowserApi } from "thallus";
import {
	clampChannelsSubmitBatchIntervalSeconds,
	clampChannelsSubmitBatchSize,
	DEFAULT_CHANNELS_SUBMIT_BATCH_INTERVAL_SECONDS,
	DEFAULT_CHANNELS_SUBMIT_BATCH_SIZE,
	MS_PER_SECOND,
	resolveChannelsSubmitBatchConfig,
	type ChannelsSubmitBatchConfig,
} from "./channels-submit-batch-config.js";

const SETTINGS_KEY = "extensionSettings" as const;

type ExtensionSettings = {
	channelsSubmitBatchSize: number;
	channelsSubmitBatchIntervalSeconds: number;
};

const DEFAULT_SETTINGS: ExtensionSettings = {
	channelsSubmitBatchSize: DEFAULT_CHANNELS_SUBMIT_BATCH_SIZE,
	channelsSubmitBatchIntervalSeconds: DEFAULT_CHANNELS_SUBMIT_BATCH_INTERVAL_SECONDS,
};

const context = createExtensionContext({ api: getBrowserApi() });

const settings = createSettings<ExtensionSettings>({
	defaults: DEFAULT_SETTINGS,
	storage: context.storage.local,
	key: SETTINGS_KEY,
	version: 1,
});

export async function loadChannelsSubmitBatchSettings(): Promise<ChannelsSubmitBatchConfig> {
	const value = await settings.get();
	return resolveChannelsSubmitBatchConfig({
		batchSize: value.channelsSubmitBatchSize,
		batchIntervalSeconds: value.channelsSubmitBatchIntervalSeconds,
	});
}

export async function saveChannelsSubmitBatchSettings(
	config: ChannelsSubmitBatchConfig,
): Promise<ChannelsSubmitBatchConfig> {
	const batchSize = clampChannelsSubmitBatchSize(config.batchSize);
	const intervalSeconds = clampChannelsSubmitBatchIntervalSeconds(
		config.batchIntervalMs / MS_PER_SECOND,
	);
	await settings.update({
		channelsSubmitBatchSize: batchSize,
		channelsSubmitBatchIntervalSeconds: intervalSeconds,
	});
	return resolveChannelsSubmitBatchConfig({ batchSize, batchIntervalSeconds: intervalSeconds });
}
