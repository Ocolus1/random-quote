from pydantic_settings import BaseSettings
from dotenv import load_dotenv

# Load .env file automatically
load_dotenv()

class Settings(BaseSettings):
    quotes_api_key: str
    quotes_api_url: str

    class Config:
        env_file = ".env"

settings = Settings()
