# Idea Auth Cert

**Decentralized Idea Authenticity Certificate Service**

A modern, stateless Next.js application that lets you **prove you had an idea first** — with cryptographic timestamping, baseline frontier scoring, and Soulbound Token (SBT) certificates.

> "Prove You Had It First."  
> Defensive publication + context-aware scoring for high-impact ideas.

---

## 🚀 Live Demo

The app is fully interactive:
1. **Input** any idea (title + description)
2. **Preview** novelty, influence, originality scores + baseline societal/domain frontier positioning
3. **Mint** a beautiful Soulbound Certificate (simulated blockchain + IPFS)

**Reference Demo Idea:** *Decentralized Peer-to-Peer Energy Trading Protocol* (IoT smart meters + blockchain + ZKPs for grid stability)

---

## ✨ Features

- **3-Step Micro-Funnel**: Input → Preview Context & Scores → Mint Cert
- **Advanced Baseline Scoring**: Uses weighted proxies across Energy, Compute, AI/Algorithms, Materials, Networks, Quantum
- **Professional Certificate Renderer**: Visual, Markdown, and full JSON Metadata tabs
- **Cryptographic Simulation**: Real SHA-256 hashing, mock IPFS CID, SBT metadata
- **Verification Flow Display**: Text → Hash → Chain Lookup → IPFS → Integrity Check
- **Print-Ready & Shareable**: Beautiful dark-themed certificate suitable for defensive publication
- **Fully Stateless**: No database — ideas are never persisted server-side
- **Optimized for AI Collaboration**: Includes `CLAUDE.md` for seamless ingestion by Claude Sonnet and other models

---

## 🛠 Tech Stack

- **Next.js 16** (App Router) + **TypeScript**
- **Tailwind CSS v4**
- Stateless API routes
- Client-side crypto (`crypto.subtle`)
- No external dependencies beyond core Next.js (easy to extend)

---

## 📦 Getting Started

```bash
# Clone the repo
git clone https://github.com/igor-holt/idea-auth-cert.git
cd idea-auth-cert

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## 🧠 For AI Agents & Claude Sonnet

This repository is specially prepared for **Claude Sonnet ingestion and iterative build-out**.

**Start here:**
1. Read `CLAUDE.md` (detailed architecture, ingestion workflow, and build priorities)
2. Read `README.md`
3. Explore core files in order:
   - `app/page.tsx`
   - `components/cert-renderer/CertRenderer.tsx`
   - `app/api/idea/preview/route.ts`
   - `app/api/idea/certificate/route.ts`
   - `lib/baseline-calc/idea-data.ts`

The project follows strict principles:
- Keep it **stateless and privacy-first**
- Maintain **crypto-native** simulation (easy to upgrade to real chain)
- Use **Tailwind** and existing patterns
- Provide **complete, working code** in responses

See `CLAUDE.md` for full roadmap, current status, and guidelines.

---

## 📁 Project Structure

```
idea-auth-cert/
├── app/
│   ├── page.tsx                 # Main funnel UI
│   └── api/idea/                # Preview & Certificate endpoints
├── components/cert-renderer/    # Visual certificate component
├── lib/baseline-calc/           # Scoring data & logic
├── CLAUDE.md                    # AI agent instructions
├── idea_certificate.md          # Example certificate
├── idea_auth_metadata.json      # Metadata schema
└── README.md
```

---

## 🔗 Blockchain & Verification

- **Anchoring Strategy**: IPFS Metadata + ERC-721/SBT Mint (simulated)
- **Token Standard**: Soulbound (non-transferable authorship proof)
- **Verification Flow**: `Text → Hash → On-Chain Lookup → IPFS Metadata → Hash Compare`

In production this would integrate with real IPFS pinning and a deployed SBT smart contract.

---

## 🛡️ Privacy & Design Philosophy

- No user ideas are stored
- Only cryptographic hashes and metadata are "anchored"
- Perfect for defensive publication, prior art claims, and collaboration provenance

---

## 🗺️ Roadmap (Build-Out Opportunities)

See `CLAUDE.md` for detailed priorities including:
- Real wallet connection & on-chain minting
- Dynamic / LLM-enhanced scoring
- Dedicated verification routes
- PDF / image export
- Local certificate history
- Integration with Genesis Conductor / MCP systems

---

## 🤝 Contributing

This project is designed for **human + AI collaborative development**.

Pull requests and Claude-assisted iterations are welcome!

---

## 📄 License

MIT — Build freely, prove your ideas.

---

**Built as part of the Genesis Conductor ecosystem**  
Principal Investigator: Igor Holt

Ready to certify your next big idea? → Start the demo now.