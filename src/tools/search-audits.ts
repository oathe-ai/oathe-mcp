import { z } from 'zod';
import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { apiFetch, ApiError } from '../lib/client.js';
import type { SearchResponse } from '../lib/types.js';

export function registerSearchAudits(server: McpServer): void {
  server.registerTool(
    'search_audits',
    {
      description:
        'Search completed Oathe Scan behavioral security audits, newest first. ' +
        'Pass query to find a skill by name, and filter by verdict or minimum trust score. ' +
        'Returns 10 results by default (limit, up to 100) and a cursor for the next page. ' +
        'Use this to check if a skill has already been audited before submitting a new audit.',
      inputSchema: {
        query: z
          .string()
          .min(1)
          .max(200)
          .optional()
          .describe('Part of the skill name to match, e.g. "google-tasks" or "owner/repo"'),
        verdict: z
          .enum(['SAFE', 'CAUTION', 'DANGEROUS', 'MALICIOUS'])
          .optional()
          .describe('Filter by audit verdict'),
        min_score: z
          .number()
          .int()
          .min(0)
          .max(100)
          .optional()
          .describe('Minimum trust score (0-100)'),
        limit: z
          .number()
          .int()
          .min(1)
          .max(100)
          .optional()
          .describe('Results per page (default 10, max 100)'),
        cursor: z
          .string()
          .optional()
          .describe('Cursor from a previous result, for the next page'),
      },
    },
    async ({ query, verdict, min_score, limit, cursor }) => {
      const params = new URLSearchParams();
      if (query) params.set('q', query);
      if (verdict) params.set('verdict', verdict);
      if (min_score !== undefined) params.set('min_score', String(min_score));
      params.set('page_size', String(limit ?? 10));
      if (cursor) params.set('cursor', cursor);

      try {
        const res = await apiFetch(`/api/audits/search?${params.toString()}`);
        const data = (await res.json()) as SearchResponse;
        return {
          content: [{ type: 'text' as const, text: JSON.stringify(data) }],
        };
      } catch (err) {
        if (err instanceof ApiError) {
          return {
            content: [{ type: 'text' as const, text: err.message }],
            isError: true,
          };
        }
        throw err;
      }
    },
  );
}
