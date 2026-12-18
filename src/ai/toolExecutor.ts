import { getProductInfo } from "../tools/getProductInfo.js";
import { searchDocuments } from "../tools/searchDocuments.js";

interface ToolArguments {
  productName?: string;
  query?: string;
}

export function executeTool(
  toolName: string,
  args: ToolArguments
) {
  switch (toolName) {
    case "getProductInfo": {
      if (!args.productName) {
        throw new Error("productName is required");
      }

      return getProductInfo(args.productName);
    }

    case "searchDocuments": {
      if (!args.query) {
        throw new Error("query is required");
      }

      return searchDocuments(args.query);
    }

    default:
      throw new Error(`Unknown tool: ${toolName}`);
  }
}