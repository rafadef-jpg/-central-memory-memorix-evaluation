import { getModel } from "@memorix/ai";
import { describe, expect, test } from "vitest";
import { getSummaryMaxTokens } from "../src/core/compaction/utils.ts";

describe("getSummaryMaxTokens", () => {
	test("leaves room for thinking on Claude Opus 5.6", () => {
		const model = getModel("anthropic", "claude-opus-5-6");
		expect(getSummaryMaxTokens(model, 2048)).toBe(16000);
		expect(getSummaryMaxTokens(model, 13107.2, "high")).toBe(16000);
		expect(getSummaryMaxTokens(model, 13107.2, "xhigh")).toBe(64000);
	});

	test("keeps the requested limit for other models", () => {
		expect(getSummaryMaxTokens(getModel("anthropic", "claude-opus-4-8"), 2048, "xhigh")).toBe(2048);
	});
});
