from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
from app.database import connect_to_mongo, close_mongo_connection
from app.config import get_settings
import os

# Import routers directly
import app.routers.auth as auth_router
import app.routers.templates as template_router
import app.routers.resume_parser as resume_parser_router
import app.routers.generator as generator_router
import app.routers.ai_editor as ai_editor_router

settings = get_settings()

# Create required directories
os.makedirs(settings.UPLOAD_DIR, exist_ok=True)
os.makedirs(settings.OUTPUT_DIR, exist_ok=True)

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup
    await connect_to_mongo()
    yield
    # Shutdown
    await close_mongo_connection()

app = FastAPI(
    title="AI Portfolio Generator API",
    description="API for generating AI-powered portfolios with Google OAuth",
    version="1.0.0",
    lifespan=lifespan
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=[settings.FRONTEND_URL, "http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(auth_router.router)
app.include_router(template_router.router)
app.include_router(resume_parser_router.router)
app.include_router(generator_router.router)
app.include_router(ai_editor_router.router)

@app.get("/")
def root():
    return {
        "message": "AI Portfolio Generator API",
        "version": "1.0.0",
        "docs": "/docs"
    }

@app.get("/health")
def health_check():
    return {"status": "healthy"}