import {
	allPlatformsSubmitBusyLabel,
	allPlatformsSubmitSuccessLabel,
} from "../../extension/src/popup/platform-submit-controls";
import {
	batchPlatformScopeOpeningLabel,
	batchPlatformScopeUploadFillButtonLabel,
} from "../../extension/src/popup/batch-platform-scope-ui";

const CJK_UNIFIED_IDEOGRAPHS = /[\u4e00-\u9fff]/;

describe("popup user-facing text is Chinese", () => {
	it("localizes the submit labels", () => {
		expect(allPlatformsSubmitBusyLabel()).toMatch(CJK_UNIFIED_IDEOGRAPHS);
		expect(allPlatformsSubmitSuccessLabel()).toMatch(CJK_UNIFIED_IDEOGRAPHS);
	});

	it("localizes the scope labels", () => {
		expect(batchPlatformScopeOpeningLabel("all")).toMatch(CJK_UNIFIED_IDEOGRAPHS);
		expect(batchPlatformScopeUploadFillButtonLabel("bilibili")).toMatch(CJK_UNIFIED_IDEOGRAPHS);
	});
});
