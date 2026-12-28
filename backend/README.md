# The Creator: Backend

API for email signup with double opt-in: a visitor is confirmed only after using the link sent to their address.

## Tech Stack

- **Runtime:** Node.js `^22.18.0 || ^24.11.0 || >=26.0.0`
- **Framework:** Express 5
- **Language:** TypeScript 7
- **Database:** PostgreSQL (18 in Docker Compose)
- **ORM:** Prisma 8
- **Email:** Brevo API
- **Email checks:** Rapid Email Verifier
- **Monitoring:** Prometheus and Grafana
- **Package manager:** Yarn 4.19

## Structure

Requests flow: routes → controllers → services → entity.

```text
.
├── src/
│   ├── app.ts               # Server entry point
│   ├── config/              # Environment variables and database client
│   ├── routes/              # URL definitions
│   ├── controllers/         # Request and response handling
│   ├── services/            # Signup, email, verification, rate limit, status
│   ├── entity/              # Prisma contract and database queries
│   ├── middlewares/         # Rate limit and error handling
│   ├── types/               # Shared types
│   └── utils/               # Token creation and hashing
├── .env.example
├── monitoring/              # Prometheus and Grafana settings
├── docker-compose.yml       # PostgreSQL, backend, Prometheus, Grafana
├── Dockerfile
└── prisma.config.ts
```

## Quick Start

1. Enable Yarn (Node.js 25 and later need the first command too) and install:

   ```bash
   npm install -g corepack
   corepack enable
   yarn install
   ```

2. Create `.env` and fill it in (see the table below):

   ```bash
   cp .env.example .env
   ```

3. Start a database. With Docker Compose, use this `DATABASE_URL`: `postgresql://postgres:postgres@localhost:5433/creator`

   ```bash
   docker compose up -d db
   ```

4. Create the tables and start the server on port 4000:

   ```bash
   yarn db:init
   yarn dev
   ```

To run the database and backend together in Docker instead, fill in `.env` and run `docker compose up --build`.

### Environment variables

| Name | Required | Default | Description |
| --- | --- | --- | --- |
| `DATABASE_URL` | Yes | | PostgreSQL connection string |
| `BREVO_API_KEY` | Yes | | Brevo API key |
| `EMAIL_FROM` | Yes | | Verified sender address |
| `APP_URL` | Yes | | Public address of the frontend, used in the email link |
| `PORT` | No | `4000` | Server port |
| `METRICS_PORT` | No | `9464` | Port for `/metrics` |
| `GRAFANA_ADMIN_PASSWORD` | No | `admin` | Grafana password on first start (Docker Compose only) |
| `TRUST_PROXY` | No | `1` | Number of proxies in front of the server |
| `BREVO_API_URL` | No | Brevo's send endpoint | Override for the email API |
| `EMAIL_VERIFIER_URL` | No | Rapid Email Verifier | Override for the address check |

### Scripts

| Command | Description |
| --- | --- |
| `yarn dev` | Run with auto-reload |
| `yarn check` | Type-check only |
| `yarn build` | Generate the Prisma contract and compile to `dist/` |
| `yarn start` | Run the compiled server (build first) |
| `yarn db:init` | Create the tables in an empty database |
| `yarn db:update` | Apply schema changes to an existing database |

After changing `src/entity/contract.prisma`, run `yarn build`, then `yarn db:update`.

## API

| Method | Path | Description |
| --- | --- | --- |
| `POST` | `/api/subscribe` | Body `{ "email": "..." }`. Returns `{ "error": null, "statusId": "..." }` |
| `GET` | `/api/events?ids=a,b` | Server-Sent Events stream for up to 5 status IDs; sends `confirmed` |
| `GET` | `/api/confirm?token=...` | Page with a confirm button |
| `POST` | `/api/confirm` | Confirms the email (form field `token`) |

Errors from `/api/subscribe`: `invalidFormat`, `invalidDomain`, `disposable` (400), `tooMany` (429), `server` (500).

## Database

### Tables

**`Subscriber`**: one row per email address.

| Column | Type | Null | Default | Key | Description |
| --- | --- | --- | --- | --- | --- |
| `email` | `text` | No | | PK | Email address, stored in lowercase |
| `tokenHash` | `text` | Yes | | | SHA-256 of the confirmation token |
| `tokenExpiresAt` | `timestamptz(3)` | Yes | | | Link expiry (24 hours) |
| `statusHash` | `text` | Yes | | | SHA-256 of the browser's status ID |
| `lastSentAt` | `timestamptz(3)` | Yes | | | Last email sent, for the 2-minute cooldown |
| `confirmedAt` | `timestamptz(3)` | Yes | | | When the email was confirmed |
| `createdAt` | `timestamptz(3)` | No | `now()` | | When the row was created |

**`RateLimit`**: signup attempts per visitor.

| Column | Type | Null | Default | Key | Description |
| --- | --- | --- | --- | --- | --- |
| `key` | `text` | No | | PK | SHA-256 of the visitor's IP address |
| `windowStart` | `timestamptz(3)` | No | `now()` | | Start of the one-hour window |
| `hits` | `integer` | No | `1` | | Attempts in this window (limit: 5) |

### Diagram

The two tables are independent: there are no foreign keys between them.

```mermaid
erDiagram
    Subscriber {
        text email PK
        text tokenHash "nullable"
        timestamptz tokenExpiresAt "nullable"
        text statusHash "nullable"
        timestamptz lastSentAt "nullable"
        timestamptz confirmedAt "nullable"
        timestamptz createdAt
    }
    RateLimit {
        text key PK
        timestamptz windowStart
        integer hits
    }
```

## Monitoring

The backend counts its requests and publishes the numbers at `/metrics` on a separate port. Prometheus collects them every 15 seconds, and Grafana shows them as a dashboard.

```text
backend :9464/metrics  ←  Prometheus  ←  Grafana
```

1. Set `GRAFANA_ADMIN_PASSWORD` in `.env`.
2. Run `docker compose up --build`.
3. Open <http://localhost:3001>, sign in as `admin`, then open **Dashboards → Backend**.

| Panel | Shows |
| --- | --- |
| Backend health | Whether Prometheus can reach the backend |
| Uptime | Time since the last restart |
| Memory | Memory used by the backend |
| Requests per second | Traffic by route and status code |
| Server errors (5xx) per second | Failed requests |
| Response time (95th percentile) | 95% of requests are faster than this (events stream excluded) |

Limits:

- Only the backend is monitored, not the frontend or the database.
- Logs are not shown in Grafana. Read them with `docker compose logs backend`.
- No alerts are sent.

## Deployment Notes

- **Run one server.** Browsers waiting for confirmation are kept in memory.
- **Allow long-running responses.** The events stream stays open for up to 10 minutes.
- **Protect the rate limit.** It relies on `X-Forwarded-For`, so put the frontend behind a host or proxy that overwrites that header.
- **Third-party data.** Email addresses are sent to Rapid Email Verifier and Brevo. If the verifier is unavailable, signup continues without that check.
