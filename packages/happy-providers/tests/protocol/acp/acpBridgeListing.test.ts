import { describe, expect, it } from "vitest";

import {
    bridgeListing,
    DEFAULT_ACP_TOOL_DECLARATION_BUDGET,
} from "@/protocol/acp/impl/AcpToolBridgeServer.js";

const tool = (name: string, bytes: number) => ({
    name,
    description: "x".repeat(bytes),
    inputSchema: { type: "object" as const },
});

describe("bridgeListing", () => {
    const tools = [tool("large", 3_000), tool("small", 100), tool("medium", 600)];

    it("declares the smallest tools that fit and names the rest in call_tool", () => {
        const listing = bridgeListing(tools, 1_500);
        expect(listing.declared.map((declaration) => declaration.name)).toEqual([
            "small",
            "medium",
            "call_tool",
        ]);
        expect(listing.behindCallTool).toEqual(["large"]);
        expect(listing.declared.at(-1)?.description).toContain(": large.");
        expect(JSON.stringify(listing.declared).length).toBeLessThanOrEqual(1_500);
        expect([...listing.all.keys()]).toEqual(["large", "small", "medium"]);
    });

    it("uses the default budget when the profile names none", () => {
        const many = Array.from({ length: 200 }, (_, index) => tool(`tool${index}`, 1_000));
        const listing = bridgeListing(many, undefined);

        expect(listing.callTool).toBe(true);
        expect(JSON.stringify(listing.declared).length).toBeLessThanOrEqual(
            DEFAULT_ACP_TOOL_DECLARATION_BUDGET,
        );
        expect(listing.behindCallTool.length).toBeGreaterThan(0);
    });
});
