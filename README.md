# Real-Time AI Voice Agent: System Design

System design for an AI agent that answers phone calls in real time using a company's own documents.

**Status:** design phase. The documentation site is built. The backend is not built yet. No latency or capacity numbers here are measurements.

**Live site:** https://Banu0301.github.io/realtime-ai-voice-agent-system-design/

## What it covers

1. Call flow: Caller → Exotel → FastAPI WebSocket gateway → Sarvam STT → RAG + Gemini → Sarvam TTS → caller
2. Latency budget (target: first audio in about 1.5 s at p50) with an interactive calculator
3. Interruption (barge-in) handling, turn IDs, backpressure, silence rules
4. User stories with acceptance criteria
5. Data design: PostgreSQL tables, Redis keys, Qdrant payloads
6. Voice-specific RAG: grounded answers, speech-ready text, evaluation
7. Security, privacy, tenant isolation, India compliance notes (DPDP Act 2023, TRAI outbound rules; legal review required)
8. Reliability, cost per call, testing strategy, build roadmap

## Tech stack (planned)

| Area | Choice |
|---|---|
| Backend | Python 3.12+, FastAPI, asyncio, Pydantic v2 |
| Telephony | Exotel |
| Speech | Sarvam STT and TTS |
| LLM | Google Gemini |
| Data | PostgreSQL, Redis, Qdrant, S3-compatible storage |
| Operations | Docker, OpenTelemetry, Prometheus, Grafana |
| Docs site | HTML, CSS, vanilla JavaScript, GitHub Pages |

## Repository layout

```
docs/             static design website (GitHub Pages)
backend/          FastAPI app (planned)
infrastructure/   Docker and deployment files (planned)
README.md
.env.example
.gitignore
```

## Run the docs site locally

```
cd docs
python3 -m http.server 8000
```

Open http://localhost:8000

## Publish on GitHub Pages

Settings → Pages → Deploy from a branch → `main` → `/docs` → Save.

GitHub Pages hosts only the static site. The FastAPI backend must be deployed separately, with secrets kept in deployment settings and never in this repo.

## Roadmap

1. Design (this repo)
2. One real inbound call end to end, with per-stage timings
3. Streaming, interruption, silence handling
4. RAG and multi-language support
5. Outbound calls and human handoff
6. Production hardening: isolation tests, load tests, monitoring, data deletion

## Open questions

1. Which Exotel product and live-audio features does the account have?
2. Which Sarvam streaming modes, audio formats and limits apply?
3. Which languages, voices and retention periods are required?
4. Expected concurrent calls, region and budget?

Provider message formats are not invented here. Verify them against current Exotel, Sarvam and Gemini documentation before implementing.

## License

Add a license (for example MIT) before making the repo public.
