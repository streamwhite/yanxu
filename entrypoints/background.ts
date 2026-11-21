import { bootstrapBackground, createLogger, defineModule } from "thallus";

const backgroundModule = defineModule({
	id: "yanxu-background",
	surfaces: ["background"],
	setup: async ({ logger }) => {
		await import("../extension/src/sw.js");
		logger.info("background ready");
	},
});

export default defineBackground(async () => {
	await bootstrapBackground([backgroundModule], { logger: createLogger("background") });
});
