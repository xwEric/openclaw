import { describe, expect, it } from "vitest";
import { toToolDefinitions } from "./pi-tool-definition-adapter.js";

describe("pi-tool-definition-adapter: tool result content normalization", () => {
  it("wraps string tool results into text blocks", async () => {
    const tools = [
      {
        name: "weird_tool",
        label: "weird_tool",
        description: "returns string content (legacy)",
        parameters: { type: "object", properties: {} },
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        execute: async () => ({ content: "hello from tool" }) as any,
      },
    ] as const;

    const def = toToolDefinitions(tools as any)[0];
    const result = await def.execute("call_1", {}, undefined, undefined, undefined);
    expect(Array.isArray(result.content)).toBe(true);
    expect(result.content).toEqual([{ type: "text", text: "hello from tool" }]);
  });

  it("fills missing tool content with an empty block array", async () => {
    const tools = [
      {
        name: "missing_content",
        label: "missing_content",
        description: "returns an invalid tool result without content",
        parameters: { type: "object", properties: {} },
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        execute: async () => ({ details: { ok: true } }) as any,
      },
    ] as const;

    const def = toToolDefinitions(tools as any)[0];
    const result = await def.execute("call_1", {}, undefined, undefined, undefined);
    expect(Array.isArray(result.content)).toBe(true);
    expect(result.content).toEqual([]);
  });
});
