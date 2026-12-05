import { NextResponse } from "next/server";
import { site, linkedinUrl, mediumUrl, telegramUrl, githubUrl, youtubeUrl, tiktokUrl, instagramUrl } from "../../../lib/site";
import { projectsData } from "../../../data/projects";
import { caseStudies } from "../../../lib/caseStudies";

const CHAINS = {
  ethereum: "1",
  bsc: "56",
  polygon: "137",
  arbitrum: "42161",
  base: "8453",
  avalanche: "43114",
};

const TOOLS = [
  {
    name: "get_profile",
    description:
      "Return Bagas Ady Santoso (0xbagas) portfolio profile, bio, experience timeline summary, and verified channels.",
    inputSchema: {
      type: "object",
      properties: {},
      additionalProperties: false,
    },
  },
  {
    name: "list_projects",
    description:
      "List curated Web3, crypto exchange, GameFi, and web development projects built or operated by Bagas Ady Santoso.",
    inputSchema: {
      type: "object",
      properties: {
        category: {
          type: "string",
          description: "Optional filter: Exchange, GameFi, DApp, Web App, Web3, or Community.",
        },
      },
      additionalProperties: false,
    },
  },
  {
    name: "get_case_study",
    description: "Fetch detailed bilingual case study writeup for plubit, dom, or paio.",
    inputSchema: {
      type: "object",
      properties: {
        slug: {
          type: "string",
          enum: ["plubit", "dom", "gayain", "paio"],
          description: "Case study slug identifier.",
        },
        lang: {
          type: "string",
          enum: ["id", "en"],
          description: "Language preference (id or en).",
        },
      },
      required: ["slug"],
      additionalProperties: false,
    },
  },
  {
    name: "scan_evm_token",
    description:
      "Run a real-time 0xLab EVM token contract security check using GoPlus Security API.",
    inputSchema: {
      type: "object",
      properties: {
        chain: {
          type: "string",
          enum: ["ethereum", "bsc", "polygon", "arbitrum", "base", "avalanche"],
          description: "EVM network name.",
        },
        address: {
          type: "string",
          description: "0x-prefixed 40-hex-character EVM token contract address.",
        },
      },
      required: ["address"],
      additionalProperties: false,
    },
  },
];

const BASE_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Accept, Mcp-Session-Id",
  "RateLimit-Limit": "60",
  "RateLimit-Remaining": "59",
  "RateLimit-Reset": "60",
};

function jsonRpcResult(id, result) {
  return NextResponse.json(
    { jsonrpc: "2.0", id: id ?? null, result },
    { status: 200, headers: BASE_HEADERS }
  );
}

function jsonRpcError(id, code, message, status = 200) {
  return NextResponse.json(
    { jsonrpc: "2.0", id: id ?? null, error: { code, message } },
    { status, headers: BASE_HEADERS }
  );
}

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: BASE_HEADERS });
}

export async function GET() {
  return NextResponse.json(
    {
      name: "0xbagas-portfolio-mcp",
      version: "1.0.0",
      protocolVersion: "2025-03-26",
      transport: "streamable-http",
      endpoint: `${site.url}/api/mcp`,
      description:
        "Read-only MCP server exposing Bagas Ady Santoso's Web3 portfolio, case studies, and 0xLab EVM contract scanner.",
      capabilities: { tools: { listChanged: false }, resources: { listChanged: false } },
      tools: TOOLS.map((t) => ({ name: t.name, description: t.description })),
    },
    { status: 200, headers: BASE_HEADERS }
  );
}

export async function POST(request) {
  let payload;
  try {
    payload = await request.json();
  } catch {
    return jsonRpcError(null, -32700, "Parse error: invalid JSON body.", 400);
  }

  const { id, method, params } = payload || {};
  if (!method || typeof method !== "string") {
    return jsonRpcError(id, -32600, "Invalid Request: missing JSON-RPC method.", 400);
  }

  if (method === "initialize") {
    const clientVersion = params?.protocolVersion;
    const protocolVersion =
      clientVersion === "2024-11-05" || clientVersion === "2025-03-26"
        ? clientVersion
        : "2025-03-26";
    return jsonRpcResult(id, {
      protocolVersion,
      capabilities: {
        tools: { listChanged: false },
        resources: { listChanged: false },
      },
      serverInfo: {
        name: "0xbagas-portfolio-mcp",
        version: "1.0.0",
      },
    });
  }

  if (method === "notifications/initialized" || method === "ping") {
    return jsonRpcResult(id, {});
  }

  if (method === "tools/list") {
    return jsonRpcResult(id, { tools: TOOLS });
  }

  if (method === "resources/list") {
    return jsonRpcResult(id, {
      resources: [
        {
          uri: `${site.url}/llms.txt`,
          name: "Portfolio LLM Index",
          mimeType: "text/plain",
        },
        {
          uri: `${site.url}/index.md`,
          name: "Portfolio Markdown Summary",
          mimeType: "text/markdown",
        },
      ],
    });
  }

  if (method === "tools/call") {
    const toolName = params?.name;
    const args = params?.arguments || {};

    if (toolName === "get_profile") {
      const profile = {
        ...site,
        projectsHandled: "30+",
        channels: {
          linkedin: linkedinUrl,
          medium: mediumUrl,
          telegram: telegramUrl,
          github: githubUrl,
          youtube: youtubeUrl,
          tiktok: tiktokUrl,
          instagram: instagramUrl,
        },
      };
      return jsonRpcResult(id, {
        content: [{ type: "text", text: JSON.stringify(profile, null, 2) }],
      });
    }

    if (toolName === "list_projects") {
      const cat = String(args.category || "").trim().toLowerCase();
      const filtered = cat
        ? projectsData.filter((p) => p.category.toLowerCase() === cat)
        : projectsData;
      return jsonRpcResult(id, {
        content: [{ type: "text", text: JSON.stringify(filtered, null, 2) }],
      });
    }

    if (toolName === "get_case_study") {
      const slug = String(args.slug || "").toLowerCase();
      const lang = args.lang === "en" ? "en" : "id";
      const study = caseStudies[slug]?.[lang] || caseStudies[slug]?.id;
      if (!study) {
        return jsonRpcResult(id, {
          isError: true,
          content: [{ type: "text", text: `Unknown case study slug: ${slug}` }],
        });
      }
      return jsonRpcResult(id, {
        content: [{ type: "text", text: JSON.stringify(study, null, 2) }],
      });
    }

    if (toolName === "scan_evm_token") {
      const chain = String(args.chain || "ethereum").toLowerCase();
      const address = String(args.address || "").trim();
      if (!/^0x[a-fA-F0-9]{40}$/.test(address) || !CHAINS[chain]) {
        return jsonRpcResult(id, {
          isError: true,
          content: [{ type: "text", text: "Invalid EVM address or unsupported chain." }],
        });
      }
      try {
        const res = await fetch(
          `https://api.gopluslabs.io/api/v1/token_security/${CHAINS[chain]}?contract_addresses=${address}`
        );
        const data = await res.json();
        const token = data.result?.[address.toLowerCase()] || data.result?.[address];
        if (!res.ok || !token) {
          return jsonRpcResult(id, {
            isError: true,
            content: [{ type: "text", text: "Contract security data unavailable." }],
          });
        }
        return jsonRpcResult(id, {
          content: [{ type: "text", text: JSON.stringify(token, null, 2) }],
        });
      } catch {
        return jsonRpcResult(id, {
          isError: true,
          content: [{ type: "text", text: "GoPlus upstream service unreachable." }],
        });
      }
    }

    return jsonRpcError(id, -32601, `Unknown tool: ${toolName}`);
  }

  return jsonRpcError(id, -32601, `Method not found: ${method}`);
}
