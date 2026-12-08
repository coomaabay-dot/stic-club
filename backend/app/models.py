from datetime import datetime, timezone
from uuid import uuid4

from sqlalchemy import String, Text, DateTime
from sqlalchemy.orm import Mapped, mapped_column

from app.database import Base

class ApplicationBase:
    id: Mapped[int] = mapped_column(primary_key=True)

    application_id: Mapped[str] = mapped_column(
String(36),
unique=True,
default=lambda: str(uuid4()),
index=True
)

    full_name: Mapped[str] = mapped_column(String(150))
    email: Mapped[str | None] = mapped_column(
String(255), nullable=True
)
    phone: Mapped[str] = mapped_column(String(30))
    section: Mapped[str] = mapped_column(String(30))

    submitted_at: Mapped[datetime] = mapped_column(
DateTime(timezone=True),
default=lambda: datetime.now(timezone.utc)
)

class ProjectIdea(ApplicationBase, Base):
    __tablename__ = "project_ideas"

    application_type: Mapped[str] = mapped_column(String(20))
    group_members: Mapped[str | None] = mapped_column(
Text, nullable=True
)

    project_title: Mapped[str] = mapped_column(String(200))
    problem_and_benefit: Mapped[str] = mapped_column(Text)
    student_skills: Mapped[str] = mapped_column(Text)
    previous_club_activity: Mapped[str] = mapped_column(String(10))
    previous_experience: Mapped[str | None] = mapped_column(
Text, nullable=True
)
    willingness_to_work: Mapped[str] = mapped_column(String(10))

class Feedback(ApplicationBase, Base):
    __tablename__ = "feedback"

    category: Mapped[str] = mapped_column(String(50))
    title: Mapped[str] = mapped_column(String(200))
    description: Mapped[str] = mapped_column(String(1000))
    proposed_solution: Mapped[str] = mapped_column(Text)

class AnalysisApplication(ApplicationBase, Base):
    __tablename__ = "analysis_applications"

    grade: Mapped[str] = mapped_column(String(10))
    motivation: Mapped[str] = mapped_column(Text)
    expected_contribution: Mapped[str] = mapped_column(Text)
    importance_of_analysis: Mapped[str] = mapped_column(Text)
    previous_experience: Mapped[str] = mapped_column(Text)
    acknowledgement: Mapped[str] = mapped_column(Text)

class ImplementationApplication(ApplicationBase, Base):
    __tablename__ = "implementation_applications"

    grade: Mapped[str] = mapped_column(String(10))
    expected_contribution: Mapped[str] = mapped_column(Text)
    study_work_balance: Mapped[str] = mapped_column(Text)
    previous_community_service: Mapped[str] = mapped_column(Text)
    readiness: Mapped[str] = mapped_column(Text)
    acknowledgement: Mapped[str] = mapped_column(Text)

class ResearchApplication(ApplicationBase, Base):
    __tablename__ = "research_applications"

    grade: Mapped[str] = mapped_column(String(10))
    meaning_of_research: Mapped[str] = mapped_column(Text)
    previous_experience: Mapped[str] = mapped_column(Text)
    evaluating_information: Mapped[str] = mapped_column(Text)