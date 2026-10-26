# 应用配置（第 3 章）—— 全部从环境变量读取，本地开发可从 backend/.env 加载
import json
from functools import lru_cache
from pathlib import Path
from typing import Annotated

from pydantic import Field, ValidationError, field_validator
from pydantic_settings import BaseSettings, NoDecode, SettingsConfigDict

BASE_DIR = Path(__file__).resolve().parent.parent


class Settings(BaseSettings):
    """配置项：优先读环境变量，其次读 .env，最后使用代码里的默认值"""

    model_config = SettingsConfigDict(
        env_file=BASE_DIR / ".env",
        env_file_encoding="utf-8",
        extra="ignore",
    )

    # 必填：不允许硬编码密钥，用 python -c "import secrets; print(secrets.token_urlsafe(48))" 生成
    secret_key: str = Field(min_length=32)
    algorithm: str = "HS256"                                  # JWT 签名算法（第 8 章）
    access_token_expire_minutes: int = 60 * 24 * 7            # token 有效期 7 天（第 8 章）
    # 必填：生产环境用 PostgreSQL（postgresql+psycopg://...），本地开发可继续用 SQLite
    database_url: str = Field(min_length=1)
    sql_echo: bool = False                                     # 是否打印 SQL 语句，生产保持 False
    # NoDecode：阻止 pydantic-settings 先按 JSON 解析，交给下面的校验器处理逗号分隔写法
    cors_origins: Annotated[list[str], NoDecode] = [             # 允许跨域的前端地址（第 12 章）
        "http://localhost:5173",
        "http://localhost:4173",
    ]

    @field_validator("database_url", mode="before")
    @classmethod
    def _normalize_database_url(cls, value):
        """Render/Railway/Heroku 给的连接串是 postgres://，SQLAlchemy 需要显式驱动名"""
        if not isinstance(value, str):
            return value
        for prefix in ("postgres://", "postgresql://"):
            if value.startswith(prefix):
                return "postgresql+psycopg://" + value[len(prefix):]
        return value

    @field_validator("cors_origins", mode="before")
    @classmethod
    def _split_origins(cls, value):
        """支持 CORS_ORIGINS=http://a.com,http://b.com 的逗号分隔写法"""
        if not isinstance(value, str):
            return value
        value = value.strip()
        if value.startswith("["):
            return json.loads(value)
        return [item.strip() for item in value.split(",") if item.strip()]


@lru_cache
def get_settings() -> Settings:
    """读取并缓存配置，缺项时给出可读的报错"""
    try:
        return Settings()
    except ValidationError as exc:
        fields = ", ".join(str(err["loc"][0]).upper() for err in exc.errors())
        raise RuntimeError(
            f"配置缺失或非法：{fields}。请设置环境变量，或在 {BASE_DIR / '.env'} "
            f"中填写（可参考 .env.example）"
        ) from exc


settings = get_settings()
