from sqlalchemy import Column, Integer, String, DateTime
from sqlalchemy.ext.declarative import declarative_base
from datetime import datetime

Base = declarative_base()

class CustomQuote(Base):
    __tablename__ = "custom_quotes"

    id = Column(Integer, primary_key=True, index=True)
    quote = Column(String, nullable=False)
    author = Column(String, nullable=True)
    category = Column(String, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)
