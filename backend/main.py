from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database import engine, Model
from contextlib import asynccontextmanager
from routers.books import router as books_router

@asynccontextmanager
async def lifespan(app: FastAPI):
    async with engine.begin() as conn:
        await conn.run_sync(Model.metadata.create_all)

    print("База данных готова к работе")
    yield
    print("Выключение сервера")

app = FastAPI(lifespan=lifespan)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  
    allow_credentials=True,
    allow_methods=["*"],  
    allow_headers=["*"], 
)

app.include_router(books_router)