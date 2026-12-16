#!/bin/bash
# Double-click to install and start the website, then open it in your browser.
cd "$(dirname "$0")" || exit 1
if ! command -v npm >/dev/null; then
  echo "Node.js is not installed. Get version 22 or newer from https://nodejs.org, then open this file again."
  read -r -p "Press Enter to close."; exit 1
fi
[ -d node_modules ] || npm install || { read -r -p "Install failed. Press Enter to close."; exit 1; }
(until curl -s http://localhost:3000 >/dev/null; do sleep 1; done; open http://localhost:3000) &
echo "Starting the website. Keep this window open. Press Control+C to stop."
npm run dev -- --port 3000
