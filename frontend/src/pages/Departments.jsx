import ImplementationForm from "../components/ImplementationForm";
import ResearchForm from "../components/ResearchForm";
import FeedbackForm from "../components/FeedbackForm";
import AnalysisForm from "../components/AnalysisForm";

function Departments() {
return (
<main className="departments-page">

{/* Page Introduction */}
<section className="page-hero">
<h1>Our Three Departments</h1>
<p>
Every great idea needs teamwork, research, and
responsible action. Our departments work together
to turn student ideas into meaningful projects.
</p>
</section>

{/* Department Cards */}
<section className="departments-content">

<h2>Meet Our Departments</h2>

<div className="activity-grid">

{/* Analysis Committee */}
<div className="activity-card">

<h3>01. Analysis Committee</h3>

<p>
Examines project ideas, evaluates their
feasibility and considers their potential
benefits.
</p>

<AnalysisForm />

</div>

{/* Research Department */}
<div className="activity-card">

<h3>02. Research Department</h3>

<p>
Investigates questions, explores knowledge
and develops understanding through research.
This department has several processes.
Working in this department doesn't require
special knowledge, but you will develop
real-world research skills.
</p>

<ResearchForm />

</div>

{/* Implementation Department */}
<div className="activity-card">

<h3>03. Implementation Department</h3>

<p>
Works with students to turn approved ideas
into practical projects and meaningful results.
</p>

<ImplementationForm />

</div>

</div>

<p className="department-note">
Every project must receive the school principal's
approval before implementation begins.
</p>

</section>

{/* Feedback Section */}
<section className="departments-feedback">

<h2>Share Your Feedback</h2>

<p>
Your suggestions and opinions help us improve
our club and its activities.
</p>

<FeedbackForm />

</section>

</main>
);
}

export default Departments;