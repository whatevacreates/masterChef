# ---------- Base ----------
FROM node:20-alpine AS base
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1
# Fixes some native deps (e.g., sharp) on Alpine
RUN apk add --no-cache libc6-compat

# ---------- Deps ----------
FROM base AS deps
COPY package.json package-lock.json* ./
# If using npm: (for yarn/pnpm replace with `yarn install --frozen-lockfile` / `pnpm i --frozen-lockfile`)
RUN npm ci --no-audit --no-fund

# ---------- Build ----------
FROM base AS build
# copy node_modules first for faster layering
COPY --from=deps /app/node_modules ./node_modules
# copy the app
COPY . .
# Build Next.js (standalone output + minimal server)
RUN npm run build

# ---------- Runtime ----------
FROM node:20-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production
# Cloud Run provides $PORT; listen on 0.0.0.0
ENV PORT=8080
ENV HOSTNAME=0.0.0.0
ENV NEXT_TELEMETRY_DISABLED=1

# If you use Sharp or other native libs on Alpine, keep this:
RUN apk add --no-cache libc6-compat

# Copy the minimal standalone server emitted by Next
COPY --from=build /app/.next/standalone ./
# Public assets & Next static
COPY --from=build /app/public ./public
COPY --from=build /app/.next/static ./.next/static

# Expose app port
EXPOSE 8080

# Boot the server produced by Next (in .next/standalone/server.js)
CMD ["node", "server.js"]

