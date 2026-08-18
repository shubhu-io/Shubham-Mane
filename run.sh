#!/usr/bin/env sh
set -e

IMAGE_NAME="portfolio"
PORT="${PORT:-8080}"

echo "Building Docker image: ${IMAGE_NAME}"
docker build -t "${IMAGE_NAME}" .

echo "Stopping existing container (if any)..."
docker rm -f "${IMAGE_NAME}" 2>/dev/null || true

echo "Starting container on port ${PORT}:${PORT}"
docker run -d --name "${IMAGE_NAME}" -p "${PORT}:80" "${IMAGE_NAME}"

echo "Portfolio running at http://localhost:${PORT}"
