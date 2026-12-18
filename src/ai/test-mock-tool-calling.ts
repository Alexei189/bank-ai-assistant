import { mockToolCalling } from "./mockToolCalling.js";

const mockToolCall = {
  type: "function_call" as const,
  name: "searchDocuments",
  arguments: JSON.stringify({
    query: "открытия"
  }),
  call_id: "call_789"
};

const result = mockToolCalling(mockToolCall);

const output = JSON.parse(result.output);

if (
  result.call_id === "call_789" &&
  output.success === true &&
  output.results.length > 0
) {
  console.log("MOCK TOOL CALLING PASSED");
} else {
  throw new Error("MOCK TOOL CALLING FAILED");
}