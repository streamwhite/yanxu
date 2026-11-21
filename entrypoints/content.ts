import { bootstrapContentScript, createLogger, defineModule } from "thallus";

const contentModule = defineModule({
	id: "yanxu-content",
	surfaces: ["content"],
	setup: async ({ logger }) => {
		await import("../extension/src/content/platform-fill.js");
		logger.info("content ready");
	},
});

export default defineContentScript({
	matches: [
		"https://*.bilibili.com/*",
		"https://*.bilibili.cn/*",
		"https://creator.douyin.com/*",
		"https://*.douyin.com/*",
		"https://channels.weixin.qq.com/*",
	],
	runAt: "document_idle",
	main: async () => {
		await bootstrapContentScript([contentModule], { logger: createLogger("content") });
	},
});
