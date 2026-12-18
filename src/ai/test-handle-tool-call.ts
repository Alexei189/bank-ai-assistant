import { handleToolCall } from "./handleToolCall.js";

const mockToolCall = {
  type: "function_call" as const,
  name: "searchDocuments",
  arguments: JSON.stringify({
    query: "открытия"
  }),
  call_id: "call_456"
};

const result = handleToolCall(mockToolCall);

console.log("TOOL RESULT:", result);

const parsedOutput = JSON.parse(result.output);

if (
  result.type === "function_call_output" &&
  result.call_id === "call_456" &&
  parsedOutput.success === true &&
  parsedOutput.results.length > 0
) {
  console.log("TEST PASSED");
} else {
  throw new Error("TEST FAILED");
}