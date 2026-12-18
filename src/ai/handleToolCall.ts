import { executeTool } from "./toolExecutor.js";
import type { ToolCall, ToolResult } from "./toolTypes.js";

export function handleToolCall(
  toolCall: ToolCall
): ToolResult {
  try {
    const args = JSON.parse(toolCall.arguments);

    const result = executeTool(
      toolCall.name,
      args
    );

    return {
      type: "function_call_output",
      call_id: toolCall.call_id,
      output: JSON.stringify(result)
    };
  } catch (error) {
    console.error("Tool call failed:", error);

    return {
      type: "function_call_output",
      call_id: toolCall.call_id,
      output: JSON.stringify({
        success: false,
        error: "Tool execution failed"
      })
    };
  }
}