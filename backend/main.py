from fastapi import FastAPI, Depends, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime, date
from models import SessionLocal, Incident, IncidentCategory, Severity, Status
from nlp_extractor import NLPExtractor

app = FastAPI(title="SpeakSafe API", version="1.0.0")

# CORS middleware for React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Dependency
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# Pydantic models for API
class TranscriptAnalysisRequest(BaseModel):
    transcript: str

class TranscriptAnalysisResponse(BaseModel):
    category: IncidentCategory
    severity: Severity
    downtime_minutes: Optional[int]
    scrap_quantity: Optional[int]
    suspected_cause: Optional[str]
    line: Optional[str]
    reporter: Optional[str]

class IncidentCreate(BaseModel):
    reporter: str
    line: str
    station: Optional[str] = None
    product_type: str
    batch_lot: Optional[str] = None
    category: IncidentCategory
    severity: Severity
    description: str
    downtime_minutes: Optional[int] = None
    scrap_quantity: Optional[int] = None
    suspected_cause: Optional[str] = None
    original_transcript: str

class IncidentResponse(BaseModel):
    id: int
    timestamp: datetime
    reporter: str
    line: str
    station: Optional[str]
    product_type: str
    batch_lot: Optional[str]
    category: IncidentCategory
    severity: Severity
    description: str
    downtime_minutes: Optional[int]
    scrap_quantity: Optional[int]
    suspected_cause: Optional[str]
    original_transcript: str
    status: Status

    class Config:
        from_attributes = True

class DashboardStats(BaseModel):
    total_incidents: int
    by_category: dict
    by_severity: dict
    by_line: dict

# Routes

@app.get("/")
def read_root():
    return {"message": "SpeakSafe API v1.0", "status": "running"}

@app.post("/api/analyze-transcript", response_model=TranscriptAnalysisResponse)
def analyze_transcript(request: TranscriptAnalysisRequest):
    """Analyze transcript and extract structured fields using NLP"""
    extracted = NLPExtractor.extract_all_fields(request.transcript)
    return TranscriptAnalysisResponse(**extracted)

@app.post("/api/incidents", response_model=IncidentResponse)
def create_incident(incident: IncidentCreate, db: Session = Depends(get_db)):
    """Create a new incident"""
    db_incident = Incident(**incident.dict())
    db.add(db_incident)
    db.commit()
    db.refresh(db_incident)
    return db_incident

@app.get("/api/incidents", response_model=List[IncidentResponse])
def list_incidents(
    skip: int = 0,
    limit: int = 100,
    category: Optional[IncidentCategory] = None,
    severity: Optional[Severity] = None,
    line: Optional[str] = None,
    start_date: Optional[date] = None,
    end_date: Optional[date] = None,
    db: Session = Depends(get_db)
):
    """List incidents with optional filters"""
    query = db.query(Incident)
    
    if category:
        query = query.filter(Incident.category == category)
    if severity:
        query = query.filter(Incident.severity == severity)
    if line:
        query = query.filter(Incident.line == line)
    if start_date:
        query = query.filter(Incident.timestamp >= datetime.combine(start_date, datetime.min.time()))
    if end_date:
        query = query.filter(Incident.timestamp <= datetime.combine(end_date, datetime.max.time()))
    
    incidents = query.order_by(Incident.timestamp.desc()).offset(skip).limit(limit).all()
    return incidents

@app.get("/api/incidents/{incident_id}", response_model=IncidentResponse)
def get_incident(incident_id: int, db: Session = Depends(get_db)):
    """Get a specific incident by ID"""
    incident = db.query(Incident).filter(Incident.id == incident_id).first()
    if not incident:
        raise HTTPException(status_code=404, detail="Incident not found")
    return incident

@app.get("/api/dashboard/stats", response_model=DashboardStats)
def get_dashboard_stats(
    start_date: Optional[date] = None,
    end_date: Optional[date] = None,
    db: Session = Depends(get_db)
):
    """Get dashboard statistics"""
    query = db.query(Incident)
    
    if start_date:
        query = query.filter(Incident.timestamp >= datetime.combine(start_date, datetime.min.time()))
    if end_date:
        query = query.filter(Incident.timestamp <= datetime.combine(end_date, datetime.max.time()))
    
    incidents = query.all()
    
    by_category = {}
    for cat in IncidentCategory:
        by_category[cat.value] = sum(1 for i in incidents if i.category == cat)
    
    by_severity = {}
    for sev in Severity:
        by_severity[sev.value] = sum(1 for i in incidents if i.severity == sev)
    
    by_line = {}
    for incident in incidents:
        by_line[incident.line] = by_line.get(incident.line, 0) + 1
    
    return DashboardStats(
        total_incidents=len(incidents),
        by_category=by_category,
        by_severity=by_severity,
        by_line=by_line
    )
