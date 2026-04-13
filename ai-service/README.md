# FreelanceHub AI Service

Flask AI microservice that powers recommendation, resume parsing, proposal generation, chatbot support, and fraud detection.

## Endpoints

- `POST /api/recommend-jobs`
- `POST /api/resume-parse`
- `POST /api/chatbot`
- `POST /api/generate-proposal`
- `POST /api/fraud-detect`

## Run locally

```bash
python -m venv .venv
. .venv/bin/activate
pip install -r requirements.txt
python app.py
```

## Model choice

The service attempts to load `all-MiniLM-L6-v2` through Sentence Transformers. If the model cannot be loaded, it falls back to a deterministic lexical embedding so local development still works.
