# Anar Kitchen: restaurant website with a RAG assistant

A Next.js + TypeScript website for a fictional business. Visitors ask the assistant questions and it answers from the site's own documents, in English or German.

![Screenshot](docs/preview.png)

## Features
- Filter the menu by allergen and book a table through the chat
- Answers grounded in the documents in `content/restaurant/` and the page data in `lib/`
- Gemini embeddings combined with BM25 keyword search

## Run it
    npm install
    cp .env.example .env.local   # paste your Gemini key
    npm run dev                  # http://localhost:3000
    npm test

Requires Node 22.6 or newer. Without a key the chat shows the closest matching text.

## Deploy
Import the repository in Vercel and add `GEMINI_API_KEY` as an environment variable. GitHub Pages will not work, because the chat needs a server.

## Limits
Demo project: bookings and the rate limit live in server memory and reset on restart.
