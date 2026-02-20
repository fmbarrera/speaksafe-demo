# SpeakSafe Backend

FastAPI backend with SQLite database and NLP-based field extraction.

## Setup

1. Create a virtual environment:
```bash
python -m venv venv
source venv/bin/activate  # On Mac/Linux
```

2. Install dependencies:
```bash
pip install -r requirements.txt
```

3. Run the server:
```bash
uvicorn main:app --reload
```

The API will be available at `http://localhost:8000`

## API Documentation

Once running, visit:
- Swagger UI: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`

## Key Endpoints

- `POST /api/analyze-transcript` - Analyze speech transcript and extract fields
- `POST /api/incidents` - Create new incident
- `GET /api/incidents` - List incidents (with filters)
- `GET /api/incidents/{id}` - Get specific incident
- `GET /api/dashboard/stats` - Get dashboard statistics

## Testing the NLP Extractor

Try analyzing this sample transcript:
```json
{
  "transcript": "There was a major contamination issue on Line 3 at station 2. We had to scrap 150 units because someone entered the cleanroom without proper gowning. The line was down for about 45 minutes."
}
```

Expected extraction:
- Category: Contamination/Near-miss
- Severity: High
- Line: Line 3
- Downtime: 45 minutes
- Scrap: 150 units
- Suspected cause: "someone entered the cleanroom without proper gowning"
