# Bolo — Voice-First Grocery Ordering

**Just Say It. We'll Deliver It.**

Bolo is a multilingual, voice-first grocery ordering prototype for India. Speak your grocery list naturally in English, Hindi or Kannada (including mixed phrases like *"Ek litre milk aur do bread packets chahiye"* or *"Ondu litre milk beku"*), and Bolo fills your cart, reads back what it added, and confirms your order — all in under a minute.

## Features

- **Voice ordering** — tap the microphone and speak your grocery list. Quantities, products and units are extracted automatically.
- **Multilingual** — English (India), Hindi and Kannada speech recognition and spoken responses, plus mixed Hindi/Kannada-English phrases.
- **Smart cart** — add items, remove items, clear the cart or change quantities entirely by voice, or with on-screen buttons.
- **Availability & alternatives** — a mock inventory flags out-of-stock items (try asking for rice) and suggests an alternative you can accept or reject by voice.
- **Checkout by voice** — Bolo reads out your total and asks for confirmation before placing the order.
- **Order confirmation** — generated order ID, simulated 20–30 minute delivery estimate and a live order status.
- **Graceful fallback** — if the browser does not support speech recognition (e.g. Firefox) or the microphone is blocked, a text input appears so the prototype stays fully usable. Bolo never pretends voice is working when it is not.

## Sample data

All products, prices (in INR) and inventory are local sample data — there are no external APIs, databases or secret API keys. Speech recognition and speech synthesis use the browser's built-in Web Speech API.

## Run with Docker (recommended)

```bash
docker compose up --build
```

Then open **http://localhost:3000** in your browser.

## Run locally (no Docker)

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173).

## Environment variables

None required. The app works with no `.env` file at all — see `.env.example` for the optional `PORT` override used by Docker.

## Try these phrases

| What you say | What Bolo does |
| --- | --- |
| "I need one litre milk, two bread packets and six eggs" | Adds all three items to the cart and reads them back |
| "Add four apples" | Adds 4 kg apples |
| "Remove the eggs" | Removes eggs from the cart |
| "Ek litre milk aur do bread packets chahiye" | Mixed Hindi-English order |
| "Ondu litre milk beku and two packets bread" | Mixed Kannada-English order |
| "Rice kilo ek" | Rice is out of stock — Bolo offers basmati rice instead |
| "Confirm" (at checkout) | Places the order |

## Notes on browser support

- **Speech recognition** works best in Chrome, Edge and other Chromium browsers. It requires microphone permission.
- **Speech synthesis** works in all modern browsers; voice quality depends on the voices installed on your device.
- For speech recognition in Hindi or Kannada, your device/browser must have those language packs available.

## Tech stack

React + Vite, Tailwind CSS, Web Speech API (recognition + synthesis), Docker + nginx for serving.
