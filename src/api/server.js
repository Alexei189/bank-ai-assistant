import { createServer } from "node:http";
import { loadConfig } from "../config/index.js";

const config = loadConfig();

const server = createServer((req, res) => {
  if (req.url === "/health" && req.method === "GET") {
    res.writeHead(200, { "content-type": "application/json" });
    res.end(JSON.stringify({ ok: true }));
    return;
  }

  res.writeHead(404, { "content-type": "application/json" });
  res.end(JSON.stringify({ error: "not_found" }));
});

server.listen(config.port, () => {
  console.log(`api listening on ${config.port}`);
});
