from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def root():
    return {"status": "CareerOS backend running"}

@app.get("/demo-job")
def demo_job():
    return {
        "title": "Client Implementation Manager",
        "company": "TechCorp",
        "location": "Remote",
    }

@app.get("/analysis")
def analysis():
    return {
        "score": 0.72,
        "matched": ["operations", "client onboarding"],
        "missing": ["sql", "stakeholder management"]
    }

@app.get("/rewrite")
def rewrite():
    return {
        "text": "Tailored resume output goes here..."
    }
