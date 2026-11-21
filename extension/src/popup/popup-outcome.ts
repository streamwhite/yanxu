export const PopupOutcomeVariant = {
	Info: "info",
	Success: "success",
	Danger: "danger",
	Secondary: "secondary",
} as const;

export type PopupOutcomeVariant = (typeof PopupOutcomeVariant)[keyof typeof PopupOutcomeVariant];

const ALERT_BASE_CLASS = "rounded-lg border px-3 py-2 text-sm" as const;

const ALERT_VARIANT_CLASS: Record<PopupOutcomeVariant, string> = {
	[PopupOutcomeVariant.Info]: "border-border bg-muted text-foreground",
	[PopupOutcomeVariant.Success]: "border-primary/20 bg-primary/10 text-foreground",
	[PopupOutcomeVariant.Danger]: "border-destructive/20 bg-destructive/10 text-destructive",
	[PopupOutcomeVariant.Secondary]: "border-border bg-background text-muted-foreground",
};

export function buildOutcomeAlertClass(variant: PopupOutcomeVariant): string {
	return `${ALERT_BASE_CLASS} ${ALERT_VARIANT_CLASS[variant]}`;
}

export function inferOutcomeVariant(message: string): PopupOutcomeVariant {
	if (message.startsWith("Failed") || message.startsWith("失败")) {
		return PopupOutcomeVariant.Danger;
	}
	if (
		message.includes("filled") ||
		message.includes("attached") ||
		message.includes("Opened") ||
		message.includes("finished") ||
		message.includes("已完成") ||
		message.includes("已打开") ||
		message.includes("已填写")
	) {
		return PopupOutcomeVariant.Success;
	}
	if (message.startsWith("请输入") || message.startsWith("请先") || message.startsWith("请至少")) {
		return PopupOutcomeVariant.Secondary;
	}
	return PopupOutcomeVariant.Info;
}
