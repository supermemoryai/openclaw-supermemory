import { expect, test } from "bun:test"
import { formatCaptureText } from "../hooks/capture.ts"
import { DEFAULT_ENTITY_CONTEXT } from "../memory.ts"

test("role markers do not count towards the minimum capture length", () => {
	expect(formatCaptureText("user", ["Yes."], "all")).toBeNull()
	expect(formatCaptureText("assistant", ["Thank you "], "all")).toBeNull()
})

test("injected blocks cannot make a short message eligible", () => {
	const context = `<supermemory-context>\n${DEFAULT_ENTITY_CONTEXT}\n</supermemory-context>`
	const containers = "<supermemory-containers>\n</supermemory-containers>"
	expect(formatCaptureText("user", [context], "all")).toBeNull()
	expect(
		formatCaptureText("user", [context, containers, "No."], "all"),
	).toBeNull()
})

test("the minimum applies to the trimmed body across text blocks", () => {
	expect(formatCaptureText("assistant", ["Thank", "you!"], "all")).toBe(
		"[role: assistant]\nThank\nyou!\n[assistant:end]",
	)
})

test("everything retains short messages", () => {
	expect(formatCaptureText("user", ["Yes."], "everything")).toBe(
		"[role: user]\nYes.\n[user:end]",
	)
})
