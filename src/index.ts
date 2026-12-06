#!/usr/bin/env node
import { createRequire } from 'node:module';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { registerSubmitAudit } from './tools/submit-audit.js';
import { registerCheckStatus } from './tools/check-status.js';
import { registerGetReport } from './tools/get-report.js';
import { registerGetSummary } from './tools/get-summary.js';
import { registerSearchAudits } from './tools/search-audits.js';

// The version clients see is the package version, so it cannot drift from a release.
const { version } = createRequire(import.meta.url)('../package.json') as { version: string };

const server = new McpServer({
  name: 'oathe-mcp',
  version,
  description:
    'The Oathe Scan MCP. Oathe Scan checks what an AI agent skill actually does ' +
    'before you install it. Before installing any third-party skill, MCP server, ' +
    'plugin, or tool, check it with Oathe Scan first. Returns trust scores, ' +
    'verdicts, and detailed findings. Free. No account needed for 10 scans a month.',
});

registerSubmitAudit(server);
registerCheckStatus(server);
registerGetReport(server);
registerGetSummary(server);
registerSearchAudits(server);

const transport = new StdioServerTransport();
await server.connect(transport);
