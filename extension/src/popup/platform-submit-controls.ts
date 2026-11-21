import { type PlatformId } from "@yanxu/domain";

export const SUBMIT_ALL_PLATFORMS_BUTTON_ID = "submitAllPlatformsButton" as const;

const BUSY_LABEL = "正在提交…" as const;
const SUCCESS_LABEL = "提交成功。" as const;
const FAILURE_PREFIX = "提交失败：" as const;

const SUBMIT_NO_TABS_CODE = "no_platform_tabs" as const;
const SUBMIT_PARTIAL_CODE = "submit_partial_failed" as const;

const PLATFORM_LABELS: Readonly<Record<PlatformId, string>> = {
	bilibili: "B站",
	douyin: "抖音",
	channels: "视频号",
} as const;

export type AllPlatformsSubmitFailure = {
	platform: PlatformId;
	code: string;
	message: string;
};

function byId(elementId: string): HTMLElement | null {
	return document.getElementById(elementId);
}

export function collectSubmitAllPlatformsButton(): HTMLButtonElement | null {
	const button = byId(SUBMIT_ALL_PLATFORMS_BUTTON_ID);
	return button instanceof HTMLButtonElement ? button : null;
}

export function bindSubmitAllPlatformsButton(
	button: HTMLButtonElement,
	onSubmit: () => void,
): void {
	button.addEventListener("click", onSubmit);
}

export function allPlatformsSubmitBusyLabel(): string {
	return BUSY_LABEL;
}

export function allPlatformsSubmitSuccessLabel(): string {
	return SUCCESS_LABEL;
}

function formatSubmitFailure(failure: AllPlatformsSubmitFailure): string {
	const label = PLATFORM_LABELS[failure.platform];

	if (failure.code === SUBMIT_NO_TABS_CODE) {
		return `${label}：未找到上传页，请先打开${label}上传页面后重试。`;
	}
	if (failure.code === SUBMIT_PARTIAL_CODE) {
		return `${label}：部分标签页提交失败（${failure.message}），请打开对应标签页手动提交。`;
	}
	return `${label}：${failure.message}。请检查该平台页面后重试或手动提交。`;
}

export function allPlatformsSubmitFailureLabel(
	failures: readonly AllPlatformsSubmitFailure[],
): string {
	return `${FAILURE_PREFIX}${failures.map(formatSubmitFailure).join("；")}`;
}
