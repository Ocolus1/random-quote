from fastapi import FastAPI, HTTPException, Depends
from pydantic import BaseModel
from typing import Optional
import aiohttp
from fastapi.middleware.cors import CORSMiddleware
from .database import SessionLocal
from .models import CustomQuote
from .config import settings
from sqlalchemy.orm import Session



app = FastAPI(title="Random Quotes API")

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Dependency for DB session
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()



# Pydantic model
class Quote(BaseModel):
    quote: str
    author: Optional[str] = None
    category: str



@app.get("/quotes", response_model=Quote)
async def get_quote():
    """Fetch a random quote from the external API."""
    headers = {"X-Api-Key": settings.quotes_api_key}

    async with aiohttp.ClientSession() as session:
        try:
            async with session.get(settings.quotes_api_url, headers=headers, timeout=5) as resp:
                if resp.status != 200:
                    raise HTTPException(
                        status_code=resp.status,
                        detail=f"Failed to fetch quote (status {resp.status})"
                    )

                data = await resp.json()

                # ✅ If API returns a list, take the first element
                if isinstance(data, list) and data:
                    data = data[0]

                # ✅ Validate against Quote model
                return Quote.model_validate(data)

        except aiohttp.ClientError as e:
            raise HTTPException(status_code=502, detail=f"Could not connect to quotes provider: {e}")
        except Exception as e:
            raise HTTPException(status_code=500, detail=f"Unexpected server error: {e}")



@app.post("/custom-quotes")
def create_custom_quote(quote_data: Quote, db: Session = Depends(get_db)):
    new_quote = CustomQuote(
        quote=quote_data.quote,
        author=quote_data.author,
        category=quote_data.category
    )
    db.add(new_quote)
    db.commit()
    db.refresh(new_quote)
    return new_quote


@app.get("/custom-quotes")
def get_custom_quotes(db: Session = Depends(get_db)):
    quotes = db.query(CustomQuote).order_by(CustomQuote.created_at.desc()).limit(10).all()
    return quotes


@app.delete("/custom-quotes/{quote_id}", status_code=204)
def delete_custom_quote(quote_id: int, db: Session = Depends(get_db)):
    q = db.query(CustomQuote).get(quote_id)
    if not q:
        raise HTTPException(status_code=404, detail="Quote not found")
    db.delete(q)
    db.commit()
    return None