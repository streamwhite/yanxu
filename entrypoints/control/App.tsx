import { CopyIcon } from "lucide-react";
import { useEffect } from "react";
import { Button } from "thallus/ui/components/button";
import { Card, CardContent } from "thallus/ui/components/card";
import { Label } from "thallus/ui/components/label";
import { Inline, Stack } from "thallus/ui/components/layout";
import { Heading, Text } from "thallus/ui/components/typography";
import { bootstrapPopupUi } from "../../extension/src/popup/popup.js";

const SELECT_CLASS =
	"h-8 w-full rounded-lg border border-input bg-transparent px-2.5 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50";

function StepTitle({ step, children }: { step: string; children: string }) {
	return (
		<Inline gap="sm" align="center">
			<span className="grid size-5 place-items-center rounded-full bg-primary text-[0.65rem] font-medium text-primary-foreground">
				{step}
			</span>
			<Heading level={2} size="xs">
				{children}
			</Heading>
		</Inline>
	);
}

export function App() {
	useEffect(() => {
		void bootstrapPopupUi();
	}, []);

	return (
		<main className="mx-auto flex w-[380px] max-w-full flex-col gap-3 p-3">
			<header className="flex items-center justify-between">
				<Heading level={1} size="sm">
					雁序
				</Heading>
				<Button
					id="copyBatchProgressLogButton"
					type="button"
					variant="ghost"
					size="icon-sm"
					title="复制日志"
					aria-label="复制日志"
				>
					<CopyIcon />
				</Button>
			</header>

			<Card size="sm">
				<CardContent>
					<Stack gap="md">
						<StepTitle step="01">准备</StepTitle>
						<Button id="openBrowserFileSourceButton" type="button" variant="outline" size="sm">
							选择任务与素材
						</Button>
						<Text id="browserFileSourceStatus" role="status" aria-live="polite" size="xs" tone="muted" />
						<Stack gap="xs">
							<Label htmlFor="batchPlatformScopeSelect">平台范围</Label>
							<select id="batchPlatformScopeSelect" className={SELECT_CLASS}>
								<option value="all">全部平台</option>
								<option value="bilibili">仅 bilibili</option>
								<option value="douyin">仅抖音</option>
								<option value="channels">仅视频号</option>
							</select>
							<Text id="batchPlatformScopeHelp" size="xs" tone="muted" className="hidden" />
						</Stack>
						<div id="platformItemSelectionSection" className="hidden">
							<Stack gap="xs">
								<Label id="platformItemSelectionLabel">待上传条目</Label>
								<div
									id="platformItemSelectionList"
									className="max-h-40 overflow-y-auto rounded-lg border bg-background p-2"
								/>
								<Text size="xs" tone="muted">
									取消勾选已上传的条目。上传与填充只对勾选的条目执行。
								</Text>
							</Stack>
						</div>
					</Stack>
				</CardContent>
			</Card>

			<Card size="sm">
				<CardContent>
					<Stack gap="md">
						<StepTitle step="02">上传和填写</StepTitle>
						<Inline gap="sm" align="center">
							<input
								id="submitHorizontalCoverCheckbox"
								type="checkbox"
								className="size-4 accent-primary"
							/>
							<Label htmlFor="submitHorizontalCoverCheckbox">提交横向图片</Label>
						</Inline>
						<Button id="uploadAndFillAllTabsButton" type="button" className="w-full">
							开始
						</Button>
					</Stack>
				</CardContent>
			</Card>

			<Card size="sm">
				<CardContent>
					<Stack gap="md">
						<StepTitle step="03">发布（审核后）</StepTitle>
						<Button
							id="submitAllPlatformsButton"
							type="button"
							variant="outline"
							className="w-full"
						>
							提交
						</Button>
					</Stack>
				</CardContent>
			</Card>

			<pre id="batchProgressLog" className="hidden font-mono text-xs" hidden aria-hidden="true" />

			<div
				id="autoUploadOutcome"
				className="hidden rounded-lg border px-3 py-2 text-sm"
				role="status"
				aria-live="polite"
			/>
		</main>
	);
}
