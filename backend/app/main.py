from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .routers import auth, report
from .database import engine, Base

app = FastAPI(title="Medical Report Simplifier API")

# CORS
origins = [
    "http://localhost",
    "http://localhost:5173", # Vite default
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Create Tables
@app.on_event("startup")
async def startup():
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)

app.include_router(auth.router)
app.include_router(report.router)

@app.get("/")
def read_root():
    return {"message": "Medical Report Simplifier API is running"}
