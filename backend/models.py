from sqlalchemy import create_engine, Column, Integer, String, DateTime, Enum
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
from datetime import datetime
import enum

DATABASE_URL = "sqlite:///./speaksafe.db"

engine = create_engine(DATABASE_URL, connect_args={"check_same_thread": False})
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

class IncidentCategory(str, enum.Enum):
    ASSEMBLY = "Assembly"
    CONTAMINATION = "Contamination/Near-miss"

class Severity(str, enum.Enum):
    LOW = "Low"
    MEDIUM = "Medium"
    HIGH = "High"

class Status(str, enum.Enum):
    DRAFT = "Draft"
    SUBMITTED = "Submitted"

class Incident(Base):
    __tablename__ = "incidents"
    
    id = Column(Integer, primary_key=True, index=True)
    timestamp = Column(DateTime, default=datetime.utcnow)
    reporter = Column(String, nullable=False)
    line = Column(String, nullable=False)
    station = Column(String, nullable=True)
    product_type = Column(String, nullable=False)
    batch_lot = Column(String, nullable=True)
    category = Column(Enum(IncidentCategory), nullable=False)
    severity = Column(Enum(Severity), nullable=False)
    description = Column(String, nullable=False)
    downtime_minutes = Column(Integer, nullable=True)
    scrap_quantity = Column(Integer, nullable=True)
    suspected_cause = Column(String, nullable=True)
    original_transcript = Column(String, nullable=False)
    status = Column(Enum(Status), default=Status.SUBMITTED)

Base.metadata.create_all(bind=engine)
