# CLAUDE.md — Instructions for Claude Sonnet (AI Agent Ingestion & Build-Out)

**Project:** Idea Auth Cert  
**Repo:** https://github.com/igor-holt/idea-auth-cert  
**Purpose:** Stateless Next.js demo for cryptographic idea certification using baseline frontier scoring and Soulbound Token (SBT) simulation.  
**Reference Idea:** "Decentralized Peer-to-Peer Energy Trading Protocol" (with exact scores, baseline, and evidence from original spec).

## 1. Project Mission & Context
This application enables users to:
- Input any idea (title + raw text)
- Receive instant **Preview** with:
  - Novelty / Influence / Originality & Validity scores (0-100)
  - Baseline context scores (Society + Domain Frontier) using weighted proxies (energy, compute, algorithms, materials, networks, quantum)
- **Mint** a Soulbound Certificate: generates SHA-256 hash, simulates IPFS CID + on-chain SBT anchoring, displays in Visual / Markdown / Metadata tabs
- Verify the cryptographic flow end-to-end (simulated)

It serves as **defensive publication + prior art tool** + **context-aware scoring engine** for high-novelty ideas, especially in Energy Tech, Blockchain, Smart Grid.

The entire system is **stateless / ephemeral** (no database, no user idea persistence — only metadata/logs).

## 2. Architecture Overview (for Ingestion)
```
├── app/
│   ├── page.tsx                 # Core 3-step micro-funnel UI (Input → Preview → Mint/Certificate)
│   └── api/idea/
│       ├── preview/route.ts     # POST: returns scores + baseline (mock calc)
│       └── certificate/route.ts # POST: generates cert with hash simulation + SBT metadata
├── components/
│   └── cert-renderer/
│       └── CertRenderer.tsx     # Beautiful, print-ready visual certificate component (dark theme)
├── lib/
│   └── baseline-calc/
│       └── idea-data.ts         # Reference data (exact JSON spec) + calculateBaseline() mock
├── idea_certificate.md          # Example rendered certificate (Markdown)
├── idea_auth_metadata.json      # Full machine-readable metadata schema
├── CLAUDE.md                    # ← This file (you are here)
└── README.md                    # User-facing docs
```

**Tech Stack (as specified):**
- Next.js 16 (App Router) + TypeScript + Tailwind CSS v4
- No external DB or auth (stateless by design)
- Blockchain: Fully simulated (SHA-256 + mock IPFS CID + SBT fields). Real version would use:
  - IPFS (Pinata / web3.storage)
  - ERC-721 / Soulbound Token contract (e.g. on Base or Ethereum)
  - Wallet connect (wagmi + viem)

**Key Design Principles (never violate):**
- Stateless & privacy-first (no idea text stored)
- Crypto-native (hash → IPFS metadata → on-chain pointer)
- Context-aware (baseline proxies from frontier tech)
- Beautiful, professional UI suitable for defensive publication

## 3. How to Ingest This Repo (Claude Sonnet Workflow)
When you are asked to work on this project:

1. **Always start here**: Read `CLAUDE.md` + `README.md` completely.
2. Read the core files in this order:
   - `app/page.tsx` (the entire funnel logic and state machine)
   - `components/cert-renderer/CertRenderer.tsx`
   - `app/api/idea/preview/route.ts` and `certificate/route.ts`
   - `lib/baseline-calc/idea-data.ts`
3. Understand the data flow:
   - User input → POST /api/idea/preview → scores + baseline displayed
   - "Mint" → POST /api/idea/certificate → hash generation + full cert object → tabs (Visual / Markdown / Metadata)
4. The reference idea data is **hardcoded** in `idea-data.ts` for demo consistency. The `calculateBaseline()` is a simple mock — extend it intelligently for new ideas (e.g., length, keywords, category inference).
5. All blockchain actions are **simulated** with `crypto.subtle.digest('SHA-256')` on client and server. Never assume real chain calls unless adding real integration.

**Important Notes for You (Claude):**
- Keep responses **complete and self-contained** — provide full file contents for edits.
- Prefer **Tailwind** classes and existing patterns.
- Maintain the dark professional aesthetic (zinc-950, white text, emerald accents).
- The app must remain **stateless**.
- When adding features, update both frontend and API simulation consistently.
- For real blockchain: suggest using `viem` + contract ABIs, but note current minimal deps.

## 4. Current Feature Status (as of latest commit)
- ✅ Full interactive 3-step funnel
- ✅ Accurate reference scores & baseline for the P2P Energy idea
- ✅ Visual certificate with scores, proxies, blockchain section
- ✅ Tabbed views: Visual / Markdown / JSON Metadata
- ✅ Simulated mint with real SHA-256 hash generation
- ✅ Verification flow display
- ✅ Print-friendly certificate
- ✅ Prepared for AI ingestion (this file + rich README)

## 5. Roadmap & Build-Out Priorities (for Future Iterations with Claude)
High-priority extensions you should propose/implement when asked:
1. **Real Wallet Integration** — Add wagmi/viem for actual SBT mint simulation or testnet.
2. **Dynamic Scoring Engine** — Improve `calculateBaseline` with keyword analysis, category detection, or even lightweight LLM proxy (via API route).
3. **Verification Page** — Dedicated `/verify/[hash]` route that re-computes hash and validates metadata.
4. **Export Options** — PDF generation (react-to-pdf or jsPDF), image export of certificate, shareable link simulation.
5. **Multi-Idea Support** — LocalStorage-based "My Certificates" list (still stateless server-side).
6. **Genesis Conductor / MCP Integration** — Connect to thermodynamic orchestration or agent registry (see project bio).
7. **Production Hardening** — Add Zod validation, rate limiting simulation, better error states.
8. **IPFS Real Upload** — Optional demo using public gateway or mock upload.

**When building new features:**
- Update `idea-data.ts` if reference data changes.
- Keep the micro-funnel steps clear.
- Add new tabs or sections inside CertRenderer when appropriate.
- Always test the full Input → Preview → Mint flow after changes.

## 6. Commit Guidelines for This Repo
- Use clear commit messages referencing features or fixes.
- Push via the GitHub tools or standard git.
- This repo is optimized for **collaborative AI + human development** — Claude Sonnet is a primary co-developer.

---

**You are now fully ingested.**  
Ready to build out new capabilities while preserving the core stateless, crypto-native, context-aware philosophy.

If the task is "build out", propose 1-2 high-value features and implement them completely.

**End of CLAUDE.md**