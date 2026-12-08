import { Link } from "react-router-dom";
   
function Apply() {
return (
<main className="apply-page">

<section className="page-hero">
<span>YOUR JOURNEY STARTS HERE</span>

<h1>Choose Your Opportunity</h1>

<p>
Every great achievement begins with an opportunity.
Choose how you want to contribute to STIC Club.
</p>
</section>

<section className="apply-options">

<Link to="/apply/project-idea" className="apply-option-card">
<div className="apply-icon">💡</div>

<h2>Project Idea Application</h2>

<p>
Have an innovative idea?
Share your project and help solve
problems in our school and community.
</p>

<span>Submit Your Idea →</span>
</Link>

<Link to="/apply/departments" className="apply-option-card">
<div className="apply-icon">👥</div>

<h2>Department Application</h2>

<p>
Discover your strengths and apply
to become an active member of
one of our STIC departments.
</p>

<span>Explore Departments →</span>
</Link>

</section>

</main>
);
}

export default Apply;