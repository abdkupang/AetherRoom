from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routers import ai_router
import os

app = FastAPI(
    title="AetherRoom AI Service",
    description="Gemini-powered AI for interior design recommendations",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        os.getenv("FRONTEND_URL", "http://localhost:3000"),
        os.getenv("API_URL", "http://localhost:3001"),
        "*",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(ai_router.router, prefix="/ai", tags=["AI"])


@app.get("/health")
def health():
    return {"status": "healthy", "service": "AetherRoom AI"}
