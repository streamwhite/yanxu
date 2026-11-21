import { readFileSync } from "node:fs";
import { Platform } from "@yanxu/domain";
import { resolveChannelsSubmitBatchConfig } from "../../extension/src/shared/channels-submit-batch-config";
import {
  allPlatformsSubmitBusyLabel,
  allPlatformsSubmitFailureLabel,
  allPlatformsSubmitSuccessLabel,
  SUBMIT_ALL_PLATFORMS_BUTTON_ID,
} from "../../extension/src/popup/platform-submit-controls";

const POPUP_HTML_PATH = "entrypoints/control/App.tsx";

describe("platform submit labels", () => {
  it("keeps the busy label short", () => {
    expect(allPlatformsSubmitBusyLabel()).toBe("正在提交…");
  });

  it("reports success without batch details", () => {
    expect(allPlatformsSubmitSuccessLabel()).toBe("提交成功。");
  });

  it("tells the user where submission failed and how to fix it", () => {
    const missingTabs = allPlatformsSubmitFailureLabel([
      { platform: Platform.Bilibili, code: "no_platform_tabs", message: "No B站 upload tabs found" },
    ]);
    expect(missingTabs).toContain("B站");
    expect(missingTabs).toContain("打开");
    expect(missingTabs).not.toContain("no_platform_tabs");

    const partial = allPlatformsSubmitFailureLabel([
      {
        platform: Platform.Channels,
        code: "submit_partial_failed",
        message: "tab 12: submit button not found",
      },
    ]);
    expect(partial).toContain("视频号");
    expect(partial).toContain("手动提交");
    expect(partial).not.toContain("submit_partial_failed");
  });

  it("keeps the batch settings available for the submit request", () => {
    expect(resolveChannelsSubmitBatchConfig({ batchSize: 4, batchIntervalSeconds: 3 })).toEqual({
      batchSize: 4,
      batchIntervalMs: 3_000,
    });
  });
});

describe("platform submit popup markup", () => {
  const popupHtml = readFileSync(POPUP_HTML_PATH, "utf8");

  it("declares the submit-all button id used by popup bootstrap", () => {
    expect(popupHtml).toContain(`id="${SUBMIT_ALL_PLATFORMS_BUTTON_ID}"`);
    expect(popupHtml).not.toContain('id="submitBilibiliButton"');
    expect(popupHtml).not.toContain('id="reviewedBilibiliCheckbox"');
  });
});
