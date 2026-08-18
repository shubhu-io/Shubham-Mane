#!/usr/bin/env sh
set -e

PORT="${PORT:-4173}"

echo "Installing dependencies..."
npm install

echo "Building site..."
npm run build

echo "Starting preview server on port ${PORT}..."
npm run preview -- --port "${PORT}" --strictPort
