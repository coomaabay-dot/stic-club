from pydantic import BaseModel, EmailStr, Field

class ApplicationBaseSchema(BaseModel):
    full_name: str = Field(min_length=2, max_length=150)
    email: EmailStr 
    phone:str = Field(min_length=5, max_length=30)
    section: str = Field(min_length=1, max_length=30)

class ProjectIdeaCreate(ApplicationBaseSchema):
    application_type: str 
    group_members: str | None =  None
    project_title: str = Field(min_length=2, max_length=200)
    problem_and_benefit: str 
    student_skills:str
    previous_club_activity :str
    previous_experience: str |None = None
    willingness_to_work: str

class FeedbackCreate(ApplicationBaseSchema):
    category:str
    title: str = Field(min_length=2, max_length=200)
    description: str = Field(min_length=5, max_length=1000)
    proposed_solution: str

class AnalysisApplicationCreate(ApplicationBaseSchema):
    grade: str
    motivation: str
    expected_contribution: str
    importance_of_analysis:str
    previous_experience: str
    acknowledgement: str

class ImplementationApplicationCreate(ApplicationBaseSchema):
    grade: str
    expected_contribution: str
    study_work_balance: str
    previous_community_service: str
    readiness: str
    acknowledgement:str

class ResearchApplicationCreate(ApplicationBaseSchema):
    grade: str
    meaning_of_research: str
    previous_experience: str
    evaluating_information: str 
