import os
from pathlib import Path
from urllib.parse import parse_qsl, urlencode, urlsplit, urlunsplit
from uuid import uuid4

from dotenv import load_dotenv
from sqlalchemy.ext.asyncio import async_sessionmaker, create_async_engine
from sqlalchemy.orm import declarative_base
from sqlalchemy.pool import NullPool

BASE_DIR = Path(__file__).resolve().parent
PROJECT_DIR = BASE_DIR.parent

load_dotenv(PROJECT_DIR / ".env", override=False)

PLACEHOLDER_MARKERS = ("YOUR_DB_PASSWORD", "YOUR_REGION", "YOUR_PROJECT_REF")


def validate_database_url(raw_url: str | None) -> str:
    if not raw_url or not raw_url.strip():
        raise ValueError(
            "DATABASE_URL is missing. Set it in .env (local) or Render Environment Variables (production)."
        )

    url = raw_url.strip()
    found_placeholders = [m for m in PLACEHOLDER_MARKERS if m in url]
    if found_placeholders:
        joined = ", ".join(found_placeholders)
        raise ValueError(
            f"DATABASE_URL still contains placeholder values ({joined}). "
            "Replace DATABASE_URL with your real Supabase Session pooler URI "
            "from Supabase Dashboard -> Connect -> Connection string -> Session pooler."
        )
    return url


def normalize_async_database_url(raw_url: str) -> tuple[str, bool]:
    """Convert a Supabase/PostgreSQL URL for SQLAlchemy + asyncpg.

    Returns (normalized_url, is_transaction_pooler).
    """
    url = raw_url.strip()

    if url.startswith("postgres://"):
        url = url.replace("postgres://", "postgresql+asyncpg://", 1)
    elif url.startswith("postgresql://"):
        url = url.replace("postgresql://", "postgresql+asyncpg://", 1)

    parsed = urlsplit(url)
    if parsed.scheme != "postgresql+asyncpg":
        raise ValueError(
            f"Unsupported DATABASE_URL scheme '{parsed.scheme}'. "
            "Expected a postgresql:// URI (not https://)."
        )

    query_params = []
    has_ssl = False

    for key, value in parse_qsl(parsed.query, keep_blank_values=True):
        if key == "sslmode":
            key = "ssl"
        if key == "ssl":
            has_ssl = True
        query_params.append((key, value))

    hostname = (parsed.hostname or "").lower()
    is_supabase = hostname.endswith(".supabase.co") or hostname.endswith(".pooler.supabase.com")

    if is_supabase and not has_ssl:
        query_params.append(("ssl", "require"))

    try:
        port = parsed.port
    except ValueError:
        port = None

    # Supabase Supavisor transaction pooler uses port 6543 (PgBouncer transaction mode)
    is_transaction_pooler = is_supabase and port == 6543

    normalized_url = urlunsplit(
        (
            parsed.scheme,
            parsed.netloc,
            parsed.path,
            urlencode(query_params),
            parsed.fragment,
        )
    )
    return normalized_url, is_transaction_pooler


RAW_DATABASE_URL = validate_database_url(os.getenv("DATABASE_URL"))
DATABASE_URL, IS_TRANSACTION_POOLER = normalize_async_database_url(RAW_DATABASE_URL)

engine_kwargs = {
    "echo": False,
    "pool_pre_ping": True,
}

if IS_TRANSACTION_POOLER:
    engine_kwargs["poolclass"] = NullPool
    engine_kwargs["connect_args"] = {
        "statement_cache_size": 0,
        "prepared_statement_cache_size": 0,
        "prepared_statement_name_func": lambda: f"__asyncpg_{uuid4()}__",
    }

engine = create_async_engine(DATABASE_URL, **engine_kwargs)

AsyncSessionLocal = async_sessionmaker(
    bind=engine,
    expire_on_commit=False,
)

Base = declarative_base()


async def test_database_connection():
    from sqlalchemy import text

    async with engine.connect() as connection:
        result = await connection.execute(text("SELECT 1"))
        return result.scalar()
