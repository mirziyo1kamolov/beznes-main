#!/usr/bin/env bash
set -euo pipefail

if ! command -v node >/dev/null 2>&1; then
  echo "Node.js 18.17+ is required." >&2
  exit 1
fi

NODE_MAJOR=$(node -p "process.versions.node.split('.')[0]")
if [ "$NODE_MAJOR" -lt 18 ]; then
  echo "Node.js 18.17+ is required. Detected $(node -v)." >&2
  exit 1
fi

echo "Installing dependencies..."
npm install

echo "Verifying TypeScript..."
npm run typecheck

echo "Running unit tests..."
npm run test

echo "Done. Start the dev server with: npm run dev"