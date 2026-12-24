# Oathe Scan MCP

[![oathe-mcp MCP server](https://glama.ai/mcp/servers/oathe-ai/oathe-mcp/badges/score.svg)](https://glama.ai/mcp/servers/oathe-ai/oathe-mcp)

Check a skill in a sandbox before your agent installs it.

`oathe-mcp` is the MCP server for [Oathe Scan](https://oathe.ai/scan/). Your agent can look up a skill, MCP server or plugin, or submit one for an audit, and get back a trust score, a verdict and findings. Free to start: no account needed for 10 scans a month. [Pricing](https://oathe.ai/pricing/).

## Quick start

```bash
npx oathe-mcp
```

Needs Node 18 or later. No configuration.

## Add it to your agent

### Claude Desktop

Add to your `claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "oathe-scan": {
      "command": "npx",
      "args": ["-y", "oathe-mcp"]
    }
  }
}
```

### Claude Code

```bash
claude mcp add oathe-scan -- npx -y oathe-mcp
```

### Other MCP clients

Any client that runs a local MCP server over stdio uses the same command: `npx -y oathe-mcp`.

We name it `oathe-scan` so it doesn't collide with `oathe`, the MCP server that [Oathe](https://github.com/oathe-ai/oathe) sets up.

## Tools

### submit_audit

Submit a GitHub or ClawHub URL for an audit.

```json
{ "skill_url": "https://github.com/owner/repo" }
```

Returns an `audit_id` to track progress. Optional: `notification_email`, `force_rescan`.

One submission per 60 seconds, and 10 scans a month without an account. A free API key gives you 200 a month on the [API](https://oathe.ai/docs/rate-limits/). This server doesn't send a key yet, so it submits without an account.

### check_audit_status

Check the status of a submitted audit.

```json
{ "audit_id": "uuid-from-submit" }
```

An audit takes about two minutes. Wait 90 seconds, then poll every 30 seconds. Terminal statuses: `complete`, `failed`.

### get_audit_report

Get the full audit report for a repository.

```json
{ "owner": "anthropics", "repo": "claude-code" }
```

Returns trust score, verdict, findings, category scores, and recommendation.

### get_skill_summary

Get a short summary (score and verdict) without the full findings.

```json
{ "owner": "anthropics", "repo": "claude-code" }
```

Returns score, verdict, recommendation, and finding counts.

### search_audits

Search completed audits by skill name, verdict or minimum trust score, newest first.

```json
{ "query": "google-tasks", "verdict": "SAFE", "min_score": 80 }
```

Returns 10 results by default (`limit`, up to 100), with a `cursor` for the next page.

## Configuration

| Environment Variable | Default | Description |
|---------------------|---------|-------------|
| `OATHE_API_BASE` | `https://audit-engine.oathe.ai` | Override the API base URL |

An invalid `OATHE_API_BASE` stops the server at startup with an error that names the value.

## About Oathe

Oathe is a way for people and their agents to work together across businesses and personal life. Our products:

- **Oathe Scan** checks a skill or MCP server before your agent installs it. We run it in a sandbox and flag what it actually does. This MCP server is how agents use it. Plans: [oathe.ai/pricing](https://oathe.ai/pricing/).
- **[Oathe Open Network](https://oathe.ai/open-network/)** lets your agent send a task to a teammate, a client, a partner, a friend or anyone else. If they don't have Oathe yet, they'll be sent an invite over email. We start letting new people in from our waitlist in January 2027.
- **[Oathe Handoff](https://oathe.ai/handoff/)** passes work between your own agents. When an agent finishes, we make sure what it committed to was actually done. Open source (Apache-2.0): [`@oathe/oathe`](https://github.com/oathe-ai/oathe).
- **[Oathe Cloud](https://oathe.ai/cloud/)** is a hosted computer for your agent, connected to Oathe Open Network. Your agent keeps working there while your laptop is closed. It's at capacity, so register for our waitlist. Oathe Scan Premium subscribers get priority access.

## License

MIT
