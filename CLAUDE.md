# Fitness Coach Web App

A web app that connects to an n8n "Fitness Coach" workflow — users send chat messages, n8n's AI agent responds with evidence-based fitness advice, and the frontend displays the conversation.

## Tools Available
- **n8n MCP**: Read and edit the "Fitness Coach" workflow (nodes, system prompt, webhook config)
- **GitHub MCP**: Commit and push frontend code to the repo
- **n8n Skills**: Node configuration, expressions, AI agent patterns
- **Frontend Design Skill**: Build the Next.js/React chat UI

## n8n Workflow: Fitness Coach
- **Trigger**: "When chat message received" node (webhook — accepts `chatInput` from the frontend)
- **AI Agent**: Openrouter chat model with evidence-based fitness system prompt
- **Output**: Returns agent response to the frontend via webhook response

## Build Workflow

1. **Audit the workflow** — confirm webhook accepts `chatInput` and returns `output` field
2. **Build the frontend** — Next.js chat UI that POSTs to the n8n webhook and streams/displays response
3. **Test locally** — verify end-to-end: message sent → n8n → AI → response displayed
4. **Push to GitHub** — use GitHub MCP
5. **Deploy on Vercel** — auto-deploys on every GitHub push

## File Structure
```
N8NWebApp/
├── frontend/
│   ├── app/
│   │   ├── page.tsx          # Chat UI (main page)
│   │   └── api/chat/route.ts # Proxy route → n8n webhook
│   ├── components/
│   │   └── ChatWindow.tsx    # Message thread + input
│   └── lib/
│       └── n8n.ts            # fetch wrapper for n8n webhook
├── .env.local                # NEXT_PUBLIC_N8N_WEBHOOK_URL (gitignored)
├── .mcp.json
└── CLAUDE.md
```

## Rules
- Frontend only communicates with n8n via the webhook URL — no direct AI calls
- All secrets (webhook URL, API keys) go in `.env.local` — never committed
- Keep chat messages in `{ role, content }` format for easy extension
