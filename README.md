# The Creator
 
A multi-page website for a fictional creative agency, built as a portfolio project. It has two apps: a Next.js frontend and an Express backend that handles email signup with confirmation. Everything else on the site uses local mock data.
 
## Tech Stack
 
| Part | Technologies |
| --- | --- |
| [Frontend](frontend/README.md) | Next.js 16, React 19, TypeScript, Tailwind CSS 4, Motion, next-translate |
| [Backend](backend/README.md) | Express 5, TypeScript, Prisma 8, PostgreSQL |
| Services | Neon (hosted PostgreSQL), Brevo (sends email), Rapid Email Verifier (checks addresses) |
| Tooling | Yarn 4.19, Docker Compose (database and backend) |
 
## Structure
 
```text
.
├── backend/     # API, database schema, Dockerfile, docker-compose.yml
└── frontend/    # Website (pages, components, translations)
```
 
How a signup works:
 
```mermaid
sequenceDiagram
    actor V as Visitor
    participant F as Frontend :3000
    participant B as Backend :4000
    participant D as PostgreSQL
    participant M as Brevo
    V->>F: Enter email
    F->>B: POST /api/subscribe
    B->>D: Save hashed token
    B->>M: Send confirmation link
    B-->>F: statusId
    F->>B: GET /api/events (waits)
    V->>F: Open link and press Confirm
    F->>B: POST /api/confirm
    B->>D: Mark email confirmed
    B-->>F: "confirmed" event
```
 
## Quick Start
 
You need Node.js (22.18+, 24.11+ or 26+), Docker (or your own PostgreSQL), and a Brevo API key with a verified sender.
 
Enable Yarn once. Node.js 25 and later need the first command too.
 
```bash
npm install -g corepack
corepack enable
```
 
**Terminal 1: backend**
 
```bash
cd backend
yarn install
cp .env.example .env        # then fill it in, see the backend README
docker compose up -d db
yarn db:init
yarn dev
```
 
**Terminal 2: frontend**
 
```bash
cd frontend
yarn install
cp .env.example .env
yarn dev
```
 
Open <http://localhost:3000>.
 
## Services
 
### Neon
 
[Neon](https://neon.com) hosts the PostgreSQL database for the deployed app. It holds two tables, `Subscriber` and `RateLimit`, described in the [backend README](backend/README.md#database).
 
To connect the backend:
 
1. Create a Neon project with the Postgres service.
2. Click **Connect**, turn connection pooling off and copy the connection string.
3. Set it as `DATABASE_URL`, with `sslmode=verify-full`.
4. Create the tables with `yarn db:init`.
 
![Subscriber and RateLimit tables in Neon](docs/neon.png)
 
### Brevo
 
[Brevo](https://www.brevo.com) sends the confirmation email with the signup link. The link expires after 24 hours.
 
To connect the backend:
 
1. Create a Brevo account and verify a sender address.
2. Create an API key.
3. Set `BREVO_API_KEY` to the key and `EMAIL_FROM` to the verified sender.
 
![Real-time email statistics in Brevo](docs/brevo.png)
 
## Documentation
 
- [Backend README](backend/README.md): setup, API and database
- [Frontend README](frontend/README.md): pages, design and credits
 
## Credits
 
The design is based on a Figma Community file. See [Design](frontend/README.md#design) and [Credits](frontend/README.md#credits).
 