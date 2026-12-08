import { Link } from "react-router-dom";

function DepartmentApplications() {
return (
<main className="apply-page">

<section className="page-hero">
<span>JOIN OUR TEAM</span>

<h1>Choose Your Department</h1>

<p>
Explore our departments and choose where
you would like to contribute your skills.
</p>
</section>

<section className="apply-options">

<Link
to="/apply/departments/analysis"
className="apply-option-card"
>
<div className="apply-icon">🔍</div>
<h2>Analysis Committee</h2>
<p>
Evaluate project ideas, examine their
usefulness and identify possible challenges.
</p>
<span>Apply Now →</span>
</Link>

<Link
to="/apply/departments/research"
className="apply-option-card"
>
<div className="apply-icon">📚</div>
<h2>Research Department</h2>
<p>
Investigate problems, collect information
and develop research skills.
</p>
<span>Apply Now →</span>
</Link>

<Link
to="/apply/departments/implementation"
className="apply-option-card"
>
<div className="apply-icon">🚀</div>
<h2>Implementation Department</h2>
<p>
Help transform approved ideas into
meaningful projects.
</p>
<span>Apply Now →</span>
</Link>

</section>

<Link to="/apply" className="back-step-btn">
← Back to Applications
</Link>

</main>
);
}

export default DepartmentApplications;