# PACT

Freelance delivery escrow on GenLayer. Settle work, not arguments.

**Live dApp:** [https://abstrusimad.github.io/pact/](https://abstrusimad.github.io/pact/)

| | |
|---|---|
| Network | Bradbury Testnet |
| Contract | Not deployed (frontend-only mode) |
| Mode | Demo data |

## Overview

Pact is a two-party escrow protocol for freelancers and clients. A client defines a deliverable spec and funds the escrow with test GEN. A freelancer accepts the gig and delivers work. An AI arbitrator evaluates whether the delivery meets the spec under GenLayer validator consensus. When validators agree, the escrow settles: approved work releases funds to the freelancer, rejected work refunds the client.

### The Two Parties

- **Client:** Posts the gig spec, funds escrow. Loses the escrowed amount to the freelancer if the AI approves the delivery.
- **Freelancer:** Accepts the gig, delivers work. Loses unpaid effort if the AI rejects the delivery.

### How Consensus Works

The AI arbitrator uses `gl.nondet.exec_prompt` to evaluate the delivery against the published spec. A custom validator compares leader and validator outputs with exact decision matching and numeric score tolerance. Deterministic guards check balances, deadlines, and double-settlement before the LLM judgment. The verdict drives on-chain fund release.

## Architecture

```
                    GenLayer Bradbury Testnet
                    ┌──────────────────────┐
                    │  Intelligent Contract │
                    │                      │
 Client ──fund──>  │  - escrow storage     │
                    │  - spec + deadline    │
 Freelancer ──>    │  - delivery record    │
                    │  - AI judgment        │
                    │  - validator consensus│
                    │  - fund release       │
                    └──────────┬───────────┘
                               │
                    ┌──────────▼───────────┐
                    │   Next.js Frontend    │
                    │                      │
                    │  - static export      │
                    │  - genlayer-js reads  │
                    │  - wallet connection  │
                    │  - tx polling         │
                    │  - GitHub Pages host  │
                    └──────────────────────┘
```

## Frontend

**Stack:** Next.js 14, React 18, TypeScript, Tailwind CSS, Framer Motion, genlayer-js, lucide-react

### Art Direction: Abyssal Aurora

Deep ocean bioluminescent aesthetic with animated mesh gradient backgrounds, frosted glass panels, and a canvas of bioluminescent jellyfish-like particles that react to cursor movement.

- **Palette:** Deep abyss `#050816`, bioluminescent teal `#00d4aa`, violet `#7c5cfc`, cyan `#00e5ff`
- **Display font:** Space Grotesk
- **Body font:** Outfit
- **Mono font:** JetBrains Mono

### Routes

| Route | Description |
|-------|-------------|
| `/` | Hero with animated bioluminescent canvas, how-it-works section, escrow market grid with search and status filters |
| `/escrow/?id=` | Full escrow detail with description, spec, delivery, verdict, timeline, consensus lifecycle, and settlement animation |
| `/create/` | Escrow creation form with real-time validation, character counters, category selection, and confirmation dialog |
| `/archive/` | Complete record table with sortable columns, aggregate stats (volume, settled, disputed, average score) |

### Key Components

- **BioluminescentCanvas** - Full-viewport canvas with cursor-reactive jellyfish particles, bezier tentacles, devicePixelRatio-aware rendering, and visibility API pause
- **SettlementReveal** - Cinematic consensus animation with 5-node validator visualization, progressive vote casting, radial seal rings, and spring-physics verdict card
- **ConsensusStage** - 5-stage lifecycle visualization (Submitted, Proposing, Committing, Revealing, Settled) with live status updates and leader draft preview
- **Toast System** - Stacking notifications (success, error, info, loading) with auto-dismiss and persistent modes

## Quick Start

```bash
git clone https://github.com/AbstrusImad/pact.git
cd pact/frontend
npm install
npm run dev
```

Open http://localhost:3000/pact/

## Deploy to GitHub Pages

```bash
cd frontend
npm run deploy
```

## Project Status

This is a frontend-only build. The Intelligent Contract layer is structured for future deployment. All data is served from a curated demo dataset (`src/lib/demo.ts`) with 12 escrow records across all lifecycle states. The contract plumbing (`src/lib/contract.ts`) is ready for genlayer-js integration when a contract is deployed.

## License

MIT
