# Authentication & Access Guide

- Domain: `https://www.0xbagas.web.id`
- Contact: `agunggeallova@gmail.com` | Telegram: `https://t.me/bagasadys`

## 1. Public Read-Only Access (No API Key Required)

All portfolio pages (`/`, `/id`, `/cv`, `/work/*`, `/lab/*`), agent discovery files (`/llms.txt`, `/index.md`, `/openapi.json`), and read endpoints below are **publicly accessible without OAuth tokens or API keys**:

- `POST https://www.0xbagas.web.id/api/mcp` (or `/.well-known/mcp`) — Read-only MCP JSON-RPC 2.0 server (`initialize`, `tools/list`, `tools/call`)
- `GET https://www.0xbagas.web.id/api/scan?chain=ethereum&address=0x...` — EVM contract security lookup
- `GET https://www.0xbagas.web.id/api/dex?chain=ethereum&address=0x...` — DexScreener top liquidity pool lookup
- `GET https://www.0xbagas.web.id/api/market?limit=100` — Live top crypto market listings
- `GET https://www.0xbagas.web.id/api/medium` & `GET /api/youtube` — Live research & animation feeds

## 2. Rate Limits

Public endpoints enforce fair-use per-IP limits (typically `30` to `60` requests/minute) and return standard `RateLimit-*` headers (`RateLimit-Limit`, `RateLimit-Remaining`, `RateLimit-Reset`) and HTTP `429` with `Retry-After` if exceeded.

## 3. Inquiry Submission (`POST /api/contact`)

`POST /api/contact` accepts structured project collaboration briefs without login, protected by honeypot validation and strict per-IP rate limiting (`10` submissions per `5` minutes).
