import { Router } from "express";
import { z } from "zod";

import { getProductInfo } from "../tools/getProductInfo.ts";
import { searchDocuments } from "../tools/searchDocuments.ts";

export const toolsRouter = Router();

const toolSchema = z.discriminatedUnion("tool", [
  z.object({
    tool: z.literal("getProductInfo"),
    arguments: z.object({
      productName: z.string().trim().min(1).max(100)
    })
  }),

  z.object({
    tool: z.literal("searchDocuments"),
    arguments: z.object({
      query: z.string().trim().min(1).max(500)
    })
  })
]);

toolsRouter.post("/execute", (req, res) => {
  const parsed = toolSchema.safeParse(req.body);

  if (!parsed.success) {
    return res.status(400).json({
      error: "Invalid tool request",
      details: parsed.error.flatten()
    });
  }

  try {
    switch (parsed.data.tool) {
      case "getProductInfo": {
        const result = getProductInfo(
          parsed.data.arguments.productName
        );

        return res.json(result);
      }

      case "searchDocuments": {
        const result = searchDocuments(
          parsed.data.arguments.query
        );

        return res.json(result);
      }
    }
  } catch (error) {
    console.error("Tool execution failed:", error);

    return res.status(500).json({
      error: "Tool execution failed"
    });
  }
});