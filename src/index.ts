#!/usr/bin/env node
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { createServer } from "./create-server.js";

const server = createServer();

const transport = new StdioServerTransport();

async function main() {
  try {
    await server.connect(transport);
    console.error("✅ MCP Server connected via stdio");
  } catch (err) {
    console.error("❌ Error connecting to stdio transport:", err);
    process.exit(1);
  }
}

main();