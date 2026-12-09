from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import text
from sqlalchemy.orm import Session
from app.database import get_db, engine, Base
Base.metadata.create_all(bind=engine)
from app import models
from app.database import Base, engine
from app.schemas.application import(
    ProjectIdeaCreate,
    FeedbackCreate,
    AnalysisApplicationCreate,
    ImplementationApplicationCreate,
    ResearchApplicationCreate
)
Base.metadata.create_all(bind=engine)
app = FastAPI(
    title="STIC Club API",
    description="Application Portal for STIC Club",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "https://stic-club.onrender.com",
        "https://localhost:5173",
        "https://127.0.0.1:5173"
 ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {
        "message": "Welcome to STIC Club API!",
        "status": "running"
}

@app.get("/health")
def health_check():
    return {"status": "healthy"}

@app.get("/db-check")
def database_check(db=Depends(get_db)):
    db.execute(text("SELECT 1"))
    return {"database": "connected"}

#1. Project Ideas
@app.post("/applications/project-ideas")
def submit_project_idea(
application: ProjectIdeaCreate,
db: Session = Depends(get_db)
):
    new_application = models.ProjectIdea(**application.model_dump())

    db.add(new_application)
    db.commit()
    db.refresh(new_application)

    return {
"message": "Project idea submitted successfully",
"application_id": new_application.application_id
}

#2. Feedback
@app.post("/applications/feedback")
def submit_feedback(
application: FeedbackCreate,
db: Session = Depends(get_db)
):
    new_application = models.Feedback(**application.model_dump())

    db.add(new_application)
    db.commit()
    db.refresh(new_application)

    return {
"message": "Feedback submitted successfully",
"application_id": new_application.application_id
}

#3. Analysis Committee
@app.post("/applications/analysis")
def submit_analysis(
application: AnalysisApplicationCreate,
db: Session = Depends(get_db)
):
    new_application = models.AnalysisApplication(**application.model_dump())

    db.add(new_application)
    db.commit()
    db.refresh(new_application)

    return {
"message": "Analysis application submitted successfully",
"application_id": new_application.application_id
}

#4. Implementation Department
@app.post("/applications/implementation")
def submit_implementation(
application: ImplementationApplicationCreate,
db: Session = Depends(get_db)
):
    new_application = models.ImplementationApplication(**application.model_dump())

    db.add(new_application)
    db.commit()
    db.refresh(new_application)

    return {
"message": "Implementation application submitted successfully",
"application_id": new_application.application_id
}

#5. Research Department
@app.post("/applications/research")
def submit_research(
application: ResearchApplicationCreate,
db: Session = Depends(get_db)
):
    new_application = models.ResearchApplication(**application.model_dump())

    db.add(new_application)
    db.commit()
    db.refresh(new_application)

    return {
"message": "Research application submitted successfully",
"application_id": new_application.application_id
}