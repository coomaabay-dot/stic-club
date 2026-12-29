from app.security import get_current_admin
from fastapi import FastAPI, Depends, HTTPException
from pydantic import BaseModel
from app.security import authenticate_admin, create_access_token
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
        "https://stic_club-admin.onrender.com",
        "https://stic-club.onrender.com",
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "https://stic-portal.netlify.app"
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

class AdminLogin(BaseModel):
    username: str
    password: str

@app.post("/admin/login")
def admin_login(data: AdminLogin):
    if not authenticate_admin(data.username, data.password):
        raise HTTPException(
status_code=401,
detail="Incorrect username or password"
)

    token = create_access_token(data.username)

    return {
"access_token": token,
"token_type": "bearer"
}

#ADMIN: Retrieve Project Ideas
@app.get("/admin/applications/project-ideas")
def get_project_ideas(
db: Session = Depends(get_db),
admin: str = Depends(get_current_admin)
):
    return db.query(models.ProjectIdea).order_by(
models.ProjectIdea.submitted_at.desc()
).all()

#ADMIN: Retrieve Feedback
@app.get("/admin/applications/feedback")
def get_feedback(
db: Session = Depends(get_db),
admin: str = Depends(get_current_admin)
):
    return db.query(models.Feedback).order_by(
models.Feedback.submitted_at.desc()
).all()

#ADMIN: Retrieve Analysis Applications
@app.get("/admin/applications/analysis")
def get_analysis_applications(
db: Session = Depends(get_db),
admin: str = Depends(get_current_admin)
):
    return db.query(models.AnalysisApplication).order_by(
models.AnalysisApplication.submitted_at.desc()
).all()

#ADMIN: Retrieve Implementation Applications
@app.get("/admin/applications/implementation")
def get_implementation_applications(
db: Session = Depends(get_db),
admin: str = Depends(get_current_admin)
):
    return db.query(models.ImplementationApplication).order_by(
models.ImplementationApplication.submitted_at.desc()
).all()

#ADMIN: Retrieve Research Applications
@app.get("/admin/applications/research")
def get_research_applications(
db: Session = Depends(get_db),
admin: str = Depends(get_current_admin)
):
    return db.query(models.ResearchApplication).order_by(
models.ResearchApplication.submitted_at.desc()
).all()
