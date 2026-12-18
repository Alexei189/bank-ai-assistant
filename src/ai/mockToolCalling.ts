import { handleToolCall } from "./handleToolCall.js";
import type { ToolCall } from "./toolTypes.js";

export function mockToolCalling(toolCall: ToolCall) {
  console.log("1. LLM requested tool:", toolCall.name);

  const toolResult = handleToolCall(toolCall);

  console.log("2. Backend executed tool");

  console.log("3. Result returned to LLM:", toolResult);

  return toolResult;
}