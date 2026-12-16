#!/bin/bash
cd "$(dirname "$0")" || exit 1
printf 'Paste your Gemini API key and press Enter (it stays hidden): '
read -rs key; echo
key="$(printf '%s' "$key" | tr -d '[:space:]')"
if [ -z "$key" ]; then echo "Nothing entered, nothing changed."; read -r -p "Press Enter to close."; exit 1; fi
repeats="$(printf '%s' "$key" | grep -oE 'AQ\.|AIza' | wc -l)"
if [ "$repeats" -gt 1 ]; then echo "The key was pasted more than once. Nothing changed. Run this again and paste only once."; read -r -p "Press Enter to close."; exit 1; fi
umask 077
touch .env.local
{ grep -v '^GEMINI_API_KEY=' .env.local; printf 'GEMINI_API_KEY=%s\n' "$key"; } > .env.local.tmp && mv .env.local.tmp .env.local
echo "Saved. Now restart the website: press Control+C in its window, then double-click Start website.command."
read -r -p "Press Enter to close."
