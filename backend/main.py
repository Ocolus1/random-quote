from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
import aiohttp

from .config import settings

app = FastAPI()

class Quote(BaseModel):
    quote: str
    author: str
    category: str

@app.get("/quotes", response_model=Quote)
async def get_quote():
    headers = {"X-Api-Key": settings.quotes_api_key.get_secret_value()}

    async with aiohttp.ClientSession() as session:
        try:
            async with session.get(settings.quotes_api_url, headers=headers, timeout=5) as resp:
                if resp.status != 200:
                    raise HTTPException(status_code=resp.status, detail="Failed to fetch quote")

                data = await resp.json()
                return Quote.model_validate(data)

        except aiohttp.ClientError:
            raise HTTPException(status_code=502, detail="Could not connect to quotes provider")
