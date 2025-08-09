from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import Optional
import aiohttp
from fastapi.middleware.cors import CORSMiddleware

from .config import settings

app = FastAPI(title="Random Quotes API")

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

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
