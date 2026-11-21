import {
	buildOutcomeAlertClass,
	inferOutcomeVariant,
	PopupOutcomeVariant,
} from "../../extension/src/popup/popup-outcome.js";

describe("popup outcome", () => {
	it("builds themed alert classes", () => {
		expect(buildOutcomeAlertClass(PopupOutcomeVariant.Success)).toContain("bg-primary/10");
		expect(buildOutcomeAlertClass(PopupOutcomeVariant.Danger)).toContain("bg-destructive/10");
	});

	it("infers danger for failures", () => {
		expect(inferOutcomeVariant("Failed (x): y")).toBe(PopupOutcomeVariant.Danger);
	});
});
