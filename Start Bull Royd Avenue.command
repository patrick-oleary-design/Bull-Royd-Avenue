#!/bin/bash
# Double-click in Finder to walk round the house on this Mac.
# Starts the local server and opens it in your browser. Close this window to stop it.
cd "$(dirname "$0")" || exit 1
echo ""
echo "  BULL ROYD AVENUE: starting up..."
echo "  (Keep this window open while you walk round. Close it, or press Ctrl+C, to stop.)"
echo ""
command -v npm >/dev/null || { echo "  This needs Node.js. Install it from https://nodejs.org, then double-click this again."; exit 1; }
[ -d node_modules ] || npm install || { echo "  That didn't work. Copy what's above and send it to Claude."; exit 1; }
npm run dev -- --open
