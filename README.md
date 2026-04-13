# FreelanceHub

FreelanceHub is a modular full-stack freelancing platform with a React frontend, an Express and MongoDB backend, Razorpay payments, and a Flask AI microservice powered by Sentence Transformers.

## Folder structure

```text
freelancehub/
|-- frontend/              # React + Vite client
|-- backend/               # Express API + MongoDB models + Razorpay
|-- ai-service/            # Flask AI microservice
|-- sample-data/           # Seed and demo datasets
`-- docker-compose.yml     # Local container orchestration
```

### Expanded modules

```text
backend/src/
|-- config/                # Environment and database setup
|-- middleware/            # Auth, validation, and error handling
|-- modules/
|   |-- auth/              # Authentication and profile bootstrap
|   |-- jobs/              # Job marketplace APIs
|   |-- applications/      # Proposal and hiring pipeline
|   |-- dashboard/         # Role-aware analytics
|   |-- payments/          # Razorpay order + verification flow
|   `-- ai/                # Proxy routes to the Python service
|-- services/              # Shared backend services
|-- utils/                 # Tokens, API errors, profile helpers
`-- seed/                  # Demo seed scripts

frontend/src/
|-- app/                   # Route shell
|-- components/            # Shared UI building blocks
|-- features/
|   |-- auth/
|   |-- dashboard/
|   |-- jobs/
|   |-- payments/
|   `-- ai/
|-- lib/                   # API client
`-- styles/                # Global styling

ai-service/app/
|-- routes/                # Flask routes
`-- services/              # Recommendation, parsing, chatbot, fraud logic
```

## Core capabilities

- Role-based authentication for freelancers and clients
- Job posting, browsing, and freelancer applications
- Dashboard metrics for jobs, applications, profile health, and payments
- Razorpay order creation and payment verification
- Guardrails for duplicate applications, self-application, and invalid client payments
- AI-powered job recommendations with SBERT similarity
- Resume parsing and skill extraction
- Proposal generation
- Support chatbot
- Fraud scoring for suspicious jobs

## Architecture

1. The React frontend handles authentication, dashboards, job workflows, payments, and AI tools.
2. The Express API owns business logic, MongoDB persistence, validation, and Razorpay orchestration.
3. The Express AI module proxies NLP and ML requests to the Flask microservice.
4. The Flask service runs similarity matching with Sentence Transformers plus lightweight parsing, support, proposal, and fraud heuristics.
5. MongoDB stores users, jobs, applications, and payment records.

## Production-ready touches

- Centralized backend AI service wrapper with graceful fallbacks
- Role-based route protection and request validation with Zod
- Rate limiting, Helmet, HPP, sanitization, and structured error handling
- Cached Sentence Transformer loading with lexical fallback when models are unavailable
- Frontend search filters, AI recommendation UX, and Razorpay script bootstrapping
- Dockerized local stack for MongoDB, backend, frontend, and AI service

## Backend API surface

- `POST /api/v1/auth/register`
- `POST /api/v1/auth/login`
- `GET /api/v1/auth/me`
- `GET /api/v1/jobs`
- `GET /api/v1/jobs/:id`
- `POST /api/v1/jobs`
- `GET /api/v1/applications`
- `POST /api/v1/applications`
- `GET /api/v1/dashboard/summary`
- `GET /api/v1/payments`
- `POST /api/v1/payments/create-order`
- `POST /api/v1/payments/verify`
- `POST /api/v1/ai/recommend-jobs`
- `POST /api/v1/ai/resume-parse`
- `POST /api/v1/ai/generate-proposal`
- `POST /api/v1/ai/chatbot`
- `POST /api/v1/ai/fraud-detect`

## Sample data

- [sample-data/mongodb/users.json](/C:/Users/gayat/OneDrive/Documents/New%20project/sample-data/mongodb/users.json)
- [sample-data/mongodb/jobs.json](/C:/Users/gayat/OneDrive/Documents/New%20project/sample-data/mongodb/jobs.json)
- [sample-data/ai/resume_samples.json](/C:/Users/gayat/OneDrive/Documents/New%20project/sample-data/ai/resume_samples.json)

## Environment setup

### Backend

Copy [backend/.env.example](/C:/Users/gayat/OneDrive/Documents/New%20project/backend/.env.example) to `.env` and set:

- `MONGODB_URI`
- `JWT_SECRET`
- `AI_SERVICE_URL`
- `RAZORPAY_KEY_ID`
- `RAZORPAY_KEY_SECRET`

### Frontend

Copy [frontend/.env.example](/C:/Users/gayat/OneDrive/Documents/New%20project/frontend/.env.example) to `.env`.

### AI service

Optional Python environment variables:

- `FLASK_ENV=development`
- `PORT=5001`
- `FLASK_DEBUG=1`

## Local development

### 1. Install dependencies

```bash
cd backend && npm install
cd ../frontend && npm install
cd ../ai-service && pip install -r requirements.txt
```

### 2. Start MongoDB

Use local MongoDB or MongoDB Atlas.

### 3. Seed data

```bash
cd backend
npm run seed
```

Demo accounts after seeding:

- Client: `client@freelancehub.dev` / `password123`
- Freelancer: `freelancer@freelancehub.dev` / `password123`

### 4. Run services

```bash
cd backend && npm run dev
cd frontend && npm run dev
cd ai-service && python app.py
```

## Docker deployment

You can run the full stack with Docker:

```bash
docker compose up --build
```

Services:

- Frontend: `http://localhost:4173`
- Backend: `http://localhost:5000`
- AI service: `http://localhost:5001`
- MongoDB: `mongodb://localhost:27017/freelancehub`

## Production deployment steps

### Frontend

1. Build with `npm run build`.
2. Deploy `dist/` to Vercel, Netlify, or an Nginx host.
3. Set `VITE_API_URL` to the deployed backend URL.
4. If you self-host, ensure SPA route fallback is enabled.

### Backend

1. Deploy to Render, Railway, Fly.io, ECS, or a VPS.
2. Provision MongoDB Atlas or a managed MongoDB instance.
3. Add strong JWT and Razorpay secrets.
4. Point `AI_SERVICE_URL` to the deployed Flask microservice.
5. Restrict CORS to the real frontend origin.

### AI service

1. Deploy the Flask service to Render, Railway, Cloud Run, ECS, or a container host.
2. Install `sentence-transformers` and its model dependencies.
3. Prefer preloading the model and enabling process-level caching for faster cold starts.

## Production notes

- Replace local fallback secrets before deployment.
- Add Redis and a worker queue if AI tasks become long-running.
- Move resume upload parsing to object storage if you add file uploads.
- Add unit and integration tests for auth, payments, and AI fallback behavior before launch.
- Replace heuristic fraud detection with a trained model if you need stronger trust and safety coverage.
