export interface ToolCall {
    type: "function_call";
    name: string;
    arguments: string;
    call_id: string;
  }
  
  export interface ToolResult {
    type: "function_call_output";
    call_id: string;
    output: string;
  }