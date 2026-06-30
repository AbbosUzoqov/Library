from sqlalchemy.orm import DeclarativeBase, MappedAsDataclass
from sqlalchemy.ext.asyncio import create_async_engine, async_sessionmaker
from typing import Annotated
from fastapi import Depends
from sqlalchemy.ext.asyncio import AsyncSession
import os


DB_PATH = os.path.join(os.path.dirname(__file__), "data", "book.db")
os.makedirs(os.path.dirname(DB_PATH), exist_ok=True)

DATABASE_URL = f'sqlite+aiosqlite:///{DB_PATH}'
engine = create_async_engine(DATABASE_URL)
new_session = async_sessionmaker(engine, expire_on_commit=False)

class Model(DeclarativeBase, MappedAsDataclass):
  pass

async def get_db():
  async with new_session() as session:
    yield session

SessionDep = Annotated[AsyncSession, Depends(get_db)]

