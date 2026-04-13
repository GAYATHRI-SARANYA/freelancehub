# FreelanceHub Backend API

Express and MongoDB backend for the FreelanceHub platform.

## Modules

- `auth`: register, login, profile
- `jobs`: marketplace listings and job posting
- `applications`: freelancer proposals
- `dashboard`: role-aware summary metrics
- `payments`: Razorpay order creation and verification
- `ai`: proxy layer to the Flask AI microservice

## Run locally

```bash
npm install
cp .env.example .env
npm run dev
```

## Seed demo data

```bash
npm run seed
```

## Notes

- If Razorpay keys are missing, the payments module creates mock orders for local development.
- The AI module expects the Flask service at `AI_SERVICE_URL`.

