# Project memory

## Product intent & audience

- **Bolo**: voice-first grocery ordering prototype for Indian users.
- Multilingual: English, Hindi, Kannada; supports mixed-language phrases (e.g. "Ek litre milk aur do bread packets chahiye").
- Core flow: speak product names → parser adds to cart → adjust quantities → checkout with spoken order confirmation (order ID + 20–30 min ETA).
- Mock product catalog with availability logic (e.g. rice out of stock → offers basmati alternative; accept/reject by voice "yes"/"no" in all three languages).

## Brand personality & voice

- Helpful, accessible, conversational — designed for voice interaction as primary input.
- Screen text and spoken responses fully localized per selected language.

## Visual design & UX direction

- Existing design is final and approved; do not redesign or rebuild.
- Built with React + Vite, Tailwind CSS, lucide-react icons, `@/` path alias.
- UI shows live transcript, cart list with +/− quantity buttons, language selector, and spoken-response text.
- Screens/components: ~5 screens plus parser, i18n, speech, product data modules (~1,590 lines across 9 source files).

## Decisions, constraints & rationale

- Web Speech API used for both recognition and synthesis; requires Chrome/Edge + internet + mic permission; Hindi/Kannada voices depend on device voice packs.
- Parser handles quantity words (English/Hindi/Kannada), digits, decimals (e.g. 1.5), units (litre, packets), removals, and clear/confirm commands.
- No secret API keys; app starts without environment configuration.
- Docker: `docker-compose.yml` maps port 3000:80, nginx serves production build via `docker compose up --build`.
- `.env.example` documents that no secrets are needed.
- Production build and typecheck verified passing.
- User instruction: preserve working features and existing design; make only changes necessary to meet requirements. Global `.bolt/prompt` instructions apply (beautiful non-cookie-cutter UI, Tailwind/lucide-react, `@/` alias).

## Open questions & assumptions

- Container runtime not tested in dev environment (Docker unavailable); user must run `docker compose up --build` locally.
- Microphone capture and regional voice availability require manual testing on real browser/device.