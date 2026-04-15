from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api import upload, analyze, suggest, compare, history
from app.database import engine, Base

Base.metadata.create_all(bind=engine)

app = FastAPI(title="Legal Contract Analyzer", version="1.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(upload.router, prefix="/api", tags=["upload"])
app.include_router(analyze.router, prefix="/api", tags=["analyze"])
app.include_router(suggest.router, prefix="/api", tags=["suggest"])
app.include_router(compare.router, prefix="/api", tags=["compare"])
app.include_router(history.router, prefix="/api", tags=["history"])

@app.get("/")
def root():
    return {"message": "Legal Contract Analyzer API is running"}