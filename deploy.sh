#!/usr/bin/env bash
# deploy.sh — Build Next.js Docker image, push to Docker Hub, deploy to Google Cloud Run
# Usage:
#   chmod +x deploy.sh
#   ./deploy.sh
# Optional: export any of the variables below before running to override defaults.

set -euo pipefail

### ─────────────────────────────────────────────────────────────────────────────
### CONFIG — edit these or export them before running (they have sane defaults)
### ─────────────────────────────────────────────────────────────────────────────

# Docker / image
DOCKER_USER="${DOCKER_USER:-your-dockerhub-username}"   # <-- set your Docker Hub username
APP_NAME="${APP_NAME:-mateusz-web}"
TAG="${TAG:-v1}"
IMAGE="docker.io/${DOCKER_USER}/${APP_NAME}:${TAG}"

# Cloud Run / GCP
GCP_PROJECT="${GCP_PROJECT:-YOUR_GCP_PROJECT_ID}"       # <-- set your GCP project id
REGION="${REGION:-europe-central2}"                     # europe-central2 = Warsaw (pick what you want)
SERVICE="${SERVICE:-mateusz-web}"
PORT="${PORT:-8080}"

# Comma-separated KEY=VAL pairs for Cloud Run env vars (leave empty if none)
# Example: ENV_VARS="NODE_ENV=production,NEXT_PUBLIC_API_URL=https://api.example.com"
ENV_VARS="${ENV_VARS:-}"

### ─────────────────────────────────────────────────────────────────────────────
### PRECHECKS
### ─────────────────────────────────────────────────────────────────────────────
need() { command -v "$1" >/dev/null 2>&1 || { echo "✗ Missing: $1"; exit 1; }; }
need docker
need gcloud

echo "✓ docker and gcloud found."

# Ensure buildx exists and is active (safe to re-run)
if ! docker buildx inspect >/dev/null 2>&1; then
  echo "• docker buildx not found; creating a builder..."
  docker buildx create --use --name builder
fi

### ─────────────────────────────────────────────────────────────────────────────
### FUNCTIONS
### ─────────────────────────────────────────────────────────────────────────────
build_image() {
  echo "🔧 Building image for linux/amd64 → ${IMAGE}"
  docker buildx build \
    --platform linux/amd64 \
    -t "${IMAGE}" \
    .
}

run_local() {
  echo "▶️  Running locally on http://localhost:${PORT}"
  echo "    (Ctrl+C to stop)"
  docker run --rm -p "${PORT}:${PORT}" "${IMAGE}"
}

push_image() {
  echo "⬆️  Pushing ${IMAGE} to Docker Hub"
  # You must be logged in: docker login
  docker push "${IMAGE}"
}

deploy_cloud_run() {
  echo "☁️  Deploying to Cloud Run: service=${SERVICE}, region=${REGION}, project=${GCP_PROJECT}"
  gcloud config set project "${GCP_PROJECT}" >/dev/null

  # Base deploy command
  CMD=(
    gcloud run deploy "${SERVICE}"
    --image "${IMAGE}"
    --region "${REGION}"
    --platform managed
    --allow-unauthenticated
    --port "${PORT}"
  )

  # Append env vars if provided
  if [ -n "${ENV_VARS}" ]; then
    CMD+=( --set-env-vars "${ENV_VARS}" )
  fi

  # Execute deploy
  "${CMD[@]}"

  # Print URL
  URL="$(gcloud run services describe "${SERVICE}" --region "${REGION}" --format='value(status.url)')"
  echo "✅ Deployed. URL: ${URL}"
}

### ─────────────────────────────────────────────────────────────────────────────
### MAIN
### ─────────────────────────────────────────────────────────────────────────────
cat <<EOF

CONFIG
------
IMAGE:       ${IMAGE}
PROJECT:     ${GCP_PROJECT}
REGION:      ${REGION}
SERVICE:     ${SERVICE}
PORT:        ${PORT}
ENV_VARS:    ${ENV_VARS:-<none>}

Make sure you are logged in:
  • Docker Hub:   docker login
  • Google Cloud: gcloud auth login
  • Set project:  gcloud config set project ${GCP_PROJECT}

EOF

read -r -p "Proceed with BUILD → (optional) LOCAL RUN → PUSH → DEPLOY ? [y/N] " yn
case "$yn" in
  [Yy]*) ;;
  *) echo "Aborted."; exit 0;;
esac

build_image

read -r -p "Run locally to test now? [y/N] " runyn
if [[ "$runyn" =~ ^[Yy]$ ]]; then
  run_local
fi

push_image
deploy_cloud_run

echo "🎉 Congrats, Eva Anna."
