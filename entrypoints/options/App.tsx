import { useEffect } from "react";
import { Button } from "thallus/ui/components/button";
import { Card, CardContent } from "thallus/ui/components/card";
import { Input } from "thallus/ui/components/input";
import { Label } from "thallus/ui/components/label";
import { Grid, Inline, Stack } from "thallus/ui/components/layout";
import { Heading, Text } from "thallus/ui/components/typography";
import { bootstrapOptionsUi } from "../../extension/src/options/options.js";

export function App() {
	useEffect(() => {
		void bootstrapOptionsUi();
	}, []);

	return (
		<main className="mx-auto flex w-full max-w-3xl flex-col gap-4 p-6">
			<header>
				<Heading level={1} size="md">
					雁序设置
				</Heading>
			</header>

			<Card>
				<CardContent>
					<Stack gap="md">
						<Inline gap="sm">
							<Button id="chooseBrowserJobFileButton" type="button" variant="outline" size="sm">
								任务文件
							</Button>
							<Button id="chooseBrowserAssetsDirButton" type="button" variant="outline" size="sm">
								素材文件夹
							</Button>
							<Button
								id="restoreBrowserSourcePermissionButton"
								type="button"
								variant="secondary"
								size="sm"
								className="hidden"
							>
								恢复访问
							</Button>
							<Button
								id="clearBrowserFileSourceButton"
								type="button"
								variant="ghost"
								size="sm"
								title="清除"
								aria-label="清除"
								className="hidden"
							>
								清除
							</Button>
						</Inline>
						<Text id="browserFileSourceStatus" role="status" aria-live="polite" size="xs" tone="muted" />
					</Stack>
				</CardContent>
			</Card>

			<Card>
				<CardContent>
					<Stack gap="md">
						<Heading level={2} size="sm">
							视频号设置
						</Heading>
						<Grid columns={2} gap="md">
							<Stack gap="xs">
								<Label htmlFor="channelsSubmitBatchSizeInput">每批数量</Label>
								<Input
									id="channelsSubmitBatchSizeInput"
									type="number"
									min={1}
									max={20}
									step={1}
								/>
								<Text size="xs" tone="muted">
									每批提交的标签页数量。
								</Text>
							</Stack>
							<Stack gap="xs">
								<Label htmlFor="channelsSubmitBatchIntervalSecondsInput">批次间隔（秒）</Label>
								<Input
									id="channelsSubmitBatchIntervalSecondsInput"
									type="number"
									min={1}
									max={60}
									step={1}
								/>
								<Text size="xs" tone="muted">
									每批之间的暂停时间。
								</Text>
							</Stack>
						</Grid>
						<Text
							id="channelsBatchSettingsSavedStatus"
							size="xs"
							className="hidden text-primary"
							role="status"
							aria-live="polite"
						/>
					</Stack>
				</CardContent>
			</Card>
		</main>
	);
}
