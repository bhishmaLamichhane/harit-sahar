# 🌿 Harit Sahar — हरित शहर

> **Smart Waste Management & Recycling Platform for Nepal**
> Connecting households, collectors, and recyclers in Kathmandu for a cleaner, greener future.

---

## 🏗️ Monorepo Structure

```
harit-sahar/
├── apps/
│   ├── api/          # NestJS backend (REST API)
│   ├── web/          # Next.js 14 web app
│   └── mobile/       # React Native (Expo) app
├── packages/
│   └── shared/       # Shared TypeScript types & constants
├── docker/
│   ├── Dockerfile.api
│   └── Dockerfile.web
├── .github/
│   └── workflows/ci.yml
├── docker-compose.yml
├── turbo.json
└── .env.example
```

---

## ⚡ Quick Start

### Prerequisites
- Node.js 20+, npm 10+
- Docker & Docker Compose
- Xcode 15+ (iOS development)
- Android Studio (Android development)

### 1. Clone & install
```bash
git clone https://github.com/your-org/harit-sahar.git
cd harit-sahar
make install
```

### 2. Set up environment
```bash
cp .env.example apps/api/.env
# Edit apps/api/.env — set JWT secrets, Google Maps key, etc.
make env-check         # Verify required vars are present
```

### 3. Start infrastructure
```bash
make docker-up         # Postgres + Redis (detached)
```

### 4. Run database migrations
```bash
make db-migrate        # Apply pending migrations
make db-seed           # Optional: load test data
```

### 5. Start development servers
```bash
make dev               # API (localhost:4000) + Web (localhost:3000)
```

| Service | URL |
|---------|-----|
| API | http://localhost:4000 |
| Web | http://localhost:3000 |
| Swagger | http://localhost:4000/api/docs |
| Adminer | http://localhost:8080 |

### 6. Mobile
```bash
make ios               # Build + open iOS simulator
make android           # Build + open Android emulator
```

---

## 🛠 All Commands

> Run `make help` to see this list at any time.

### Setup
| Command | Description |
|---------|-------------|
| `make install` | Install all workspace dependencies |
| `make env-check` | Verify required env vars are set |

### Development
| Command | Description |
|---------|-------------|
| `make dev` | Start API + Web in parallel (Turborepo) |
| `make dev-api` | Start NestJS API in watch mode |
| `make dev-web` | Start Next.js dev server |
| `make dev-mobile` | Start Expo dev server (Expo Go) |

### Build
| Command | Description |
|---------|-------------|
| `make build` | Build all apps |
| `make build-api` | Build API only |
| `make build-web` | Build Web only |

### Database
| Command | Description |
|---------|-------------|
| `make db-migrate` | Run pending migrations (dev) |
| `make db-deploy` | Deploy migrations (production) |
| `make db-seed` | Seed test data |
| `make db-reset` | ⚠️ Reset DB — drops all data |
| `make db-studio` | Open Prisma Studio |
| `make db-generate` | Regenerate Prisma client after schema change |

### Docker
| Command | Description |
|---------|-------------|
| `make docker-up` | Start Postgres + Redis |
| `make docker-up-all` | Start full stack (API + Web + DBs) |
| `make docker-down` | Stop all services |
| `make docker-build` | Rebuild images (no cache) |
| `make docker-logs` | Tail all service logs |
| `make docker-logs-api` | Tail API logs only |
| `make docker-clean` | Remove containers, volumes, images |

### Mobile
| Command | Description |
|---------|-------------|
| `make ios` | Dev build → iOS simulator |
| `make android` | Dev build → Android emulator |
| `make mobile-start` | Expo Go mode (localhost) |
| `make mobile-build-ios` | EAS production build (iOS) |
| `make mobile-build-android` | EAS production build (Android) |

### Quality
| Command | Description |
|---------|-------------|
| `make test` | Run all tests |
| `make test-api` | API unit tests |
| `make test-e2e` | API end-to-end tests |
| `make lint` | Lint all workspaces |
| `make format` | Format with Prettier |

### Utilities
| Command | Description |
|---------|-------------|
| `make clean` | Remove `dist/` and `.next/` |
| `make nuke` | Remove all `node_modules` + lock file |

---

## 🧱 Tech Stack

| Layer | Technology |
|-------|-----------|
| **API** | NestJS + Prisma + PostgreSQL + Redis |
| **Web** | Next.js 14 (App Router) + Tailwind CSS |
| **Mobile** | React Native (Expo) + Expo Router |
| **Auth** | Phone OTP + JWT (access 15m / refresh 7d) |
| **Payments** | eSewa + Khalti |
| **Cloud** | AWS ECS + RDS + S3 + Lambda |
| **Maps** | Google Maps API + Mapbox |
| **Notifications** | Firebase Cloud Messaging (FCM) |
| **AI** | MobileNet V3 (waste classification) |

---

## 🔑 Key API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/v1/auth/send-otp` | Send OTP to Nepal mobile number |
| `POST` | `/api/v1/auth/verify-otp` | Verify OTP, receive JWT tokens |
| `POST` | `/api/v1/pickups` | Create waste pickup request |
| `GET`  | `/api/v1/pickups` | List pickups (role-filtered) |
| `PATCH`| `/api/v1/pickups/:id/status` | Update pickup status |
| `GET`  | `/api/v1/rewards/balance` | Get points balance + catalog |
| `POST` | `/api/v1/rewards/redeem` | Redeem reward points |
| `GET`  | `/api/v1/marketplace/listings` | Browse recycled products |
| `POST` | `/api/v1/marketplace/orders` | Place an order |
| `GET`  | `/api/v1/analytics/dashboard` | Municipality KPI dashboard |
| `GET`  | `/api/v1/analytics/waste-trends` | Daily waste trend data |

---

## 👤 User Roles

| Role | Access |
|------|--------|
| `HOUSEHOLD` | Request pickups, earn rewards, browse marketplace |
| `COLLECTOR` | View/accept jobs, update status, track earnings |
| `RECYCLER` | Manage inventory, create marketplace listings |
| `MUNICIPALITY` | Analytics dashboard, area stats |
| `ADMIN` | Full platform access |

---

## 🗃️ Database Schema (Key Models)

- **User** — households, collectors, recyclers, admins
- **PickupRequest** — waste collection jobs with status lifecycle
- **WasteEntry** — categorized waste per pickup (organic/plastic/paper…)
- **Collector** — GPS location, availability, earnings
- **Recycler** — business profile, accepted waste types
- **MarketplaceListing** — recycled product listings
- **Order** — marketplace purchases with eSewa/Khalti payment
- **RewardTransaction** — points earned/redeemed ledger
- **DailyAnalytics** — aggregated waste stats by ward/city

---

## 🔄 Pickup Workflow

```
User creates request
       ↓
System finds nearest available collector (Haversine algorithm)
       ↓
Collector receives notification → Accepts job
       ↓
Status: ASSIGNED → EN_ROUTE → ARRIVED → COLLECTED → COMPLETED
       ↓
User earns reward points (based on waste type × weight)
       ↓
Waste categorized → sent to Recycler inventory
```

---

## 🌐 Localization

- **Languages**: English (`en`) + Nepali (`ne-NP`)
- **Font**: Noto Sans Devanagari for Nepali text
- **Payments**: eSewa & Khalti (local Nepal wallets)
- **Phone validation**: Nepal mobile format (+977 9X XXXXXXXX)
- **Low-bandwidth**: Image compression, lazy loading, offline queue

---

## 🐳 Docker (Full Stack)

```bash
docker-compose up --build    # Start all services
docker-compose down          # Stop all services
docker-compose logs -f api   # Tail API logs
```

---

## 🚀 Deployment (AWS)

```bash
# Build & push Docker images to ECR
docker build -f docker/Dockerfile.api -t harit-sahar-api apps/api
docker build -f docker/Dockerfile.web -t harit-sahar-web apps/web

# Deploy via GitHub Actions (auto on push to main)
git push origin main
```

CI/CD pipeline (`.github/workflows/ci.yml`):
1. ✅ Lint + test (with Postgres + Redis services)
2. 🐳 Build Docker images → push to AWS ECR
3. 🚀 Deploy to AWS ECS (Fargate)
4. 🔄 Run DB migrations
5. 📢 Slack notification

---

## 📊 Success Metrics (MVP)

| Metric | Target (Month 4) |
|--------|-----------------|
| Active households | 50+ |
| Pickups completed | 200+ |
| Waste recycled | 500+ kg |
| Collector satisfaction | ≥ 4/5 stars |

---

## 🌱 Roadmap

- **MVP** (Weeks 1–16): Core pickup loop, rewards, recycler listing
- **v1.0** (Month 5–8): Payments, AI classification, marketplace launch
- **v2.0** (Month 9–12): IoT bins pilot, carbon credits, city expansion
- **Future**: Blockchain transparency, South Asia expansion

---

## 📄 License

MIT — Built with 💚 in Kathmandu, Nepal.
