import os
from pathlib import Path
from dotenv import load_dotenv
from sqlalchemy import create_engine
from sqlalchemy.orm import declarative_base, sessionmaker

PROJECT_ROOT = Path(__file__).resolve().parent.parent #loads env variables from root .env file
load_dotenv(PROJECT_ROOT / ".env")


DATABASE_PATH = Path(__file__).resolve().parent / "football_xi.db" #use env variable if available or use the existing SQLite db

DATABASE_URL = os.getenv("DATABASE_URL", f"sqlite:///{DATABASE_PATH}")

DATABASE_URL = DATABASE_URL.replace("postgres://", "postgresql://", 1)


connect_args = (
    {"check_same_thread": False}
    if DATABASE_URL.startswith("sqlite")
    else{

    }
)

engine = create_engine(DATABASE_URL, connect_args= connect_args)

SessionLocal = sessionmaker(
    autocommit = False,
    autoflush = False,
    bind=engine
)

Base = declarative_base()