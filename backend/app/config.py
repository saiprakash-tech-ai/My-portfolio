"""Application settings loaded strictly from environment variables."""

from functools import lru_cache
from typing import List
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    app_name: str = "Ch. Sai Prakash Portfolio API"
    environment: str = "development"
    gemini_api_key: str = ""
    gemini_model: str = "gemini-4-hydrogen"
    database_url: str = "sqlite:///./portfolio.db"
    allowed_origins: str = "http://localhost:3000,http://127.0.0.1:3000"
    chat_rate_limit_per_minute: int = 15
    contact_rate_limit_per_minute: int = 5

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
    )

    @property
    def cors_origin_list(self) -> List[str]:
        return [o.strip() for o in self.allowed_origins.split(",") if o.strip()]


@lru_cache
def get_settings() -> Settings:
    return Settings()
