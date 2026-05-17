# ============================================================
#  Harit Sahar — हरित शहर
#  Smart Waste Management & Recycling Platform for Nepal
# ============================================================

.DEFAULT_GOAL := help
.PHONY: help install dev dev-api dev-web dev-mobile build test lint format \
        db-migrate db-deploy db-seed db-reset db-studio db-generate \
        docker-up docker-down docker-build docker-logs docker-clean \
        ios android mobile-build-ios mobile-build-android \
        clean nuke env-check

# ── Colours ──────────────────────────────────────────────────
GREEN  := \033[0;32m
YELLOW := \033[0;33m
CYAN   := \033[0;36m
RESET  := \033[0m

# ── Help ─────────────────────────────────────────────────────
help:
	@echo ""
	@echo "$(GREEN)🌿 Harit Sahar$(RESET) — development commands"
	@echo ""
	@echo "$(CYAN)Setup$(RESET)"
	@echo "  make install          Install all workspace dependencies"
	@echo "  make env-check        Verify required env vars are set"
	@echo ""
	@echo "$(CYAN)Development$(RESET)"
	@echo "  make dev              Start API + Web (parallel, via Turborepo)"
	@echo "  make dev-api          Start API only (NestJS watch mode)"
	@echo "  make dev-web          Start Web only (Next.js dev server)"
	@echo "  make dev-mobile       Start mobile Expo dev server"
	@echo ""
	@echo "$(CYAN)Build$(RESET)"
	@echo "  make build            Build all apps (API + Web)"
	@echo "  make build-api        Build API only"
	@echo "  make build-web        Build Web only"
	@echo ""
	@echo "$(CYAN)Database$(RESET)"
	@echo "  make db-migrate       Run pending Prisma migrations (dev)"
	@echo "  make db-deploy        Deploy migrations (production)"
	@echo "  make db-seed          Seed database with test data"
	@echo "  make db-reset         Reset database (⚠ drops all data)"
	@echo "  make db-studio        Open Prisma Studio (DB GUI)"
	@echo "  make db-generate      Regenerate Prisma client"
	@echo ""
	@echo "$(CYAN)Docker$(RESET)"
	@echo "  make docker-up        Start Postgres + Redis (detached)"
	@echo "  make docker-up-all    Start full stack (API + Web + DBs)"
	@echo "  make docker-down      Stop all Docker services"
	@echo "  make docker-build     Rebuild Docker images"
	@echo "  make docker-logs      Tail logs from all services"
	@echo "  make docker-logs-api  Tail API logs only"
	@echo "  make docker-clean     Remove containers, volumes, images"
	@echo ""
	@echo "$(CYAN)Mobile$(RESET)"
	@echo "  make ios              Run on iOS simulator (dev build)"
	@echo "  make android          Run on Android emulator (dev build)"
	@echo "  make mobile-start     Start Expo in Expo Go mode"
	@echo "  make mobile-build-ios     EAS production build for iOS"
	@echo "  make mobile-build-android EAS production build for Android"
	@echo ""
	@echo "$(CYAN)Quality$(RESET)"
	@echo "  make test             Run all tests"
	@echo "  make test-api         Run API unit tests"
	@echo "  make test-e2e         Run API end-to-end tests"
	@echo "  make lint             Lint all workspaces"
	@echo "  make format           Format all files with Prettier"
	@echo ""
	@echo "$(CYAN)Utilities$(RESET)"
	@echo "  make clean            Remove build artefacts and .next cache"
	@echo "  make nuke             Remove all node_modules + lock file (fresh install)"
	@echo ""

# ── Setup ─────────────────────────────────────────────────────
install:
	@echo "$(GREEN)▶ Installing dependencies...$(RESET)"
	npm install

env-check:
	@echo "$(GREEN)▶ Checking environment...$(RESET)"
	@test -f apps/api/.env || (echo "$(YELLOW)⚠ apps/api/.env missing — copy from .env.example$(RESET)" && exit 1)
	@grep -q "JWT_ACCESS_SECRET" apps/api/.env || echo "$(YELLOW)⚠ JWT_ACCESS_SECRET not set in apps/api/.env$(RESET)"
	@grep -q "DATABASE_URL" apps/api/.env     || echo "$(YELLOW)⚠ DATABASE_URL not set in apps/api/.env$(RESET)"
	@echo "$(GREEN)✔ Environment check done$(RESET)"

# ── Development ───────────────────────────────────────────────
dev:
	@echo "$(GREEN)▶ Starting API + Web...$(RESET)"
	npm run dev

dev-api:
	@echo "$(GREEN)▶ Starting API (watch mode)...$(RESET)"
	npm run dev --workspace=apps/api

dev-web:
	@echo "$(GREEN)▶ Starting Web...$(RESET)"
	npm run dev --workspace=apps/web

dev-mobile:
	@echo "$(GREEN)▶ Starting Expo dev server...$(RESET)"
	npm run dev --workspace=apps/mobile

# ── Build ─────────────────────────────────────────────────────
build:
	@echo "$(GREEN)▶ Building all apps...$(RESET)"
	npm run build

build-api:
	@echo "$(GREEN)▶ Building API...$(RESET)"
	npm run build --workspace=apps/api

build-web:
	@echo "$(GREEN)▶ Building Web...$(RESET)"
	npm run build --workspace=apps/web

# ── Database ──────────────────────────────────────────────────
db-migrate:
	@echo "$(GREEN)▶ Running Prisma migrations (dev)...$(RESET)"
	cd apps/api && npx prisma migrate dev

db-deploy:
	@echo "$(GREEN)▶ Deploying Prisma migrations (production)...$(RESET)"
	cd apps/api && npx prisma migrate deploy

db-seed:
	@echo "$(GREEN)▶ Seeding database...$(RESET)"
	npm run db:seed --workspace=apps/api

db-reset:
	@echo "$(YELLOW)⚠ Resetting database (all data will be lost)...$(RESET)"
	cd apps/api && npx prisma migrate reset

db-studio:
	@echo "$(GREEN)▶ Opening Prisma Studio...$(RESET)"
	cd apps/api && npx prisma studio

db-generate:
	@echo "$(GREEN)▶ Generating Prisma client...$(RESET)"
	cd apps/api && npx prisma generate

# ── Docker ────────────────────────────────────────────────────
docker-up:
	@echo "$(GREEN)▶ Starting Postgres + Redis...$(RESET)"
	docker-compose up -d postgres redis
	@echo "$(GREEN)✔ Postgres → localhost:5432 | Redis → localhost:6379$(RESET)"

docker-up-all:
	@echo "$(GREEN)▶ Starting full stack...$(RESET)"
	docker-compose up -d
	@echo "$(GREEN)✔ API → :4000 | Web → :3000 | Adminer → :8080$(RESET)"

docker-down:
	@echo "$(GREEN)▶ Stopping Docker services...$(RESET)"
	docker-compose down

docker-build:
	@echo "$(GREEN)▶ Rebuilding Docker images...$(RESET)"
	docker-compose build --no-cache

docker-logs:
	docker-compose logs -f

docker-logs-api:
	docker-compose logs -f api

docker-clean:
	@echo "$(YELLOW)⚠ Removing containers, volumes, and images...$(RESET)"
	docker-compose down -v --rmi local

# ── Mobile ────────────────────────────────────────────────────
ios:
	@echo "$(GREEN)▶ Building and launching on iOS simulator...$(RESET)"
	cd apps/mobile && npx expo run:ios

android:
	@echo "$(GREEN)▶ Building and launching on Android emulator...$(RESET)"
	cd apps/mobile && npx expo run:android

mobile-start:
	@echo "$(GREEN)▶ Starting Expo Go dev server...$(RESET)"
	cd apps/mobile && npx expo start --localhost

mobile-build-ios:
	@echo "$(GREEN)▶ EAS build — iOS production...$(RESET)"
	cd apps/mobile && npx eas build --platform ios

mobile-build-android:
	@echo "$(GREEN)▶ EAS build — Android production...$(RESET)"
	cd apps/mobile && npx eas build --platform android

# ── Quality ───────────────────────────────────────────────────
test:
	@echo "$(GREEN)▶ Running all tests...$(RESET)"
	npm run test

test-api:
	@echo "$(GREEN)▶ Running API unit tests...$(RESET)"
	npm run test --workspace=apps/api

test-e2e:
	@echo "$(GREEN)▶ Running API e2e tests...$(RESET)"
	cd apps/api && npm run test:e2e

lint:
	@echo "$(GREEN)▶ Linting all workspaces...$(RESET)"
	npm run lint

format:
	@echo "$(GREEN)▶ Formatting with Prettier...$(RESET)"
	npm run format

# ── Utilities ─────────────────────────────────────────────────
clean:
	@echo "$(GREEN)▶ Cleaning build artefacts...$(RESET)"
	rm -rf apps/api/dist
	rm -rf apps/web/.next
	@echo "$(GREEN)✔ Done$(RESET)"

nuke:
	@echo "$(YELLOW)⚠ Removing all node_modules and lock file...$(RESET)"
	find . -name "node_modules" -type d -prune -exec rm -rf {} \; 2>/dev/null || true
	rm -f package-lock.json
	@echo "$(GREEN)✔ Run 'make install' to reinstall$(RESET)"
