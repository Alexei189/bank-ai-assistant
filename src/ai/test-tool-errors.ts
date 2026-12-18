import { handleToolCall } from "./handleToolCall.js";

// Тест 1: некорректный JSON
const invalidJson = handleToolCall({
  type: "function_call",
  name: "getProductInfo",
  arguments: "{invalid-json}",
  call_id: "call_001"
});

// Тест 2: неизвестный инструмент
const unknownTool = handleToolCall({
  type: "function_call",
  name: "unknownTool",
  arguments: "{}",
  call_id: "call_002"
});

// Тест 3: отсутствует обязательный аргумент
const missingArgument = handleToolCall({
  type: "function_call",
  name: "getProductInfo",
  arguments: "{}",
  call_id: "call_003"
});

for (const [name, result] of [
  ["INVALID JSON", invalidJson],
  ["UNKNOWN TOOL", unknownTool],
  ["MISSING ARGUMENT", missingArgument]
] as const) {
  const output = JSON.parse(result.output);

  console.log(name, output);

  if (
    result.type !== "function_call_output" ||
    output.success !== false
  ) {
    throw new Error(`${name}: TEST FAILED`);
  }
}

console.log("ALL ERROR TESTS PASSED");
