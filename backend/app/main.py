from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.db.init_db import init_db

from app.routes.auth import router as auth_router
from app.routes.resume import router as resume_router
app = FastAPI(
    title="ResumeIQ API",
    version="1.0.0"
)

origins = [
    "http://localhost:5173"
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("startup")
def startup():
    init_db()


@app.get("/")
def root():
    return {
        "project": "ResumeIQ",
        "status": "Running"
    }


@app.get("/health")
def health():
    return {
        "status": "healthy"
    }



app.include_router(auth_router)
app.include_router(resume_router)