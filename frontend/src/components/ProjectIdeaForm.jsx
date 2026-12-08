import { useState, useRef } from "react";
import { submitApplication } from "../services/api";

function ProjectIdeaForm() {

const [showForm, setShowForm] = useState(false);
const [currentStep, setCurrentStep] = useState(1);

const formRef = useRef(null);

const [formData, setFormData] = useState({
full_name: "",
email: "",
phone: "",
section: "",
application_type: "",
group_members: "",
project_title: "",
problem_and_benefit: "",
student_skills: "",
previous_club_activity: "",
previous_experience: "",
willingness_to_work: ""
});

const [loading, setLoading] = useState(false);
const [message, setMessage] = useState("");
const [error, setError] = useState("");

function handleChange(event) {
const { name, value } = event.target;

setFormData(previous => ({
...previous,
[name]: value
}));
}

function handleNext() {
if (formRef.current.reportValidity()) {
setCurrentStep(2);
setError("");
}
}

function handleBack() {
setCurrentStep(1);
setError("");
}

async function handleSubmit(event) {
event.preventDefault();

setLoading(true);
setMessage("");
setError("");

try {
const result = await submitApplication(
"/applications/project-ideas",
formData
);

setMessage(
`Your application was submitted successfully! Application ID: ${result.application_id}.`
);

setFormData({
full_name: "",
email: "",
phone: "",
section: "",
application_type: "",
group_members: "",
project_title: "",
problem_and_benefit: "",
student_skills: "",
previous_club_activity: "",
previous_experience: "",
willingness_to_work: ""
});

setCurrentStep(1);

} catch (err) {
setError(err.message || "Submission failed.");
} finally {
setLoading(false);
}
}

return (
<section className="project-application-section">

<div className="application-heading">
<p>READY TO MAKE A DIFFERENCE?</p>
<h2>Have an Idea?</h2>
<span>
Take the first step toward turning your idea
into a meaningful project.
</span>
</div>

{!showForm && (
<button
className="open-application-btn"
onClick={() => setShowForm(true)}
>
＋ Submit Your Project Idea
</button>
)}

{showForm && (

<form
className="project-application-form"
ref={formRef}
onSubmit={handleSubmit}
>

{/* PROGRESS INDICATOR */}

<div className="form-progress">

<div className={currentStep === 1 ? "progress-step active" : "progress-step completed"}>
<span>01</span>
<p>Personal Information</p>
</div>

<div className="progress-line"></div>

<div className={currentStep === 2 ? "progress-step active" : "progress-step"}>
<span>02</span>
<p>Project Information</p>
</div>

</div>

{/* PAGE 1 */}

{currentStep === 1 && (

<div className="personal-info-panel">

<h3>01. Personal Information</h3>

<div className="form-field">
<label>Full Name *</label>
<input
name="full_name"
value={formData.full_name}
onChange={handleChange}
required
minLength={2}
maxLength={150}
/>
</div>

<div className="form-field">
<label>Email Address *</label>
<input
type="email"
name="email"
value={formData.email}
onChange={handleChange}
required
/>
</div>

<div className="form-field">
<label>Phone Number *</label>
<input
name="phone"
value={formData.phone}
onChange={handleChange}
required
minLength={5}
maxLength={30}
/>
</div>

<div className="form-field">
<label>Class / Section *</label>
<input
name="section"
value={formData.section}
onChange={handleChange}
required
maxLength={30}
/>
</div>

<button
type="button"
className="next-step-btn"
onClick={handleNext}
>
Next: Project Information →
</button>

</div>

)}

{/* PAGE 2 */}

{currentStep === 2 && (

<div className="project-info-panel">

<h3>02. Project Information</h3>

<div className="form-field">
<label>Application Type *</label>

<select
name="application_type"
value={formData.application_type}
onChange={handleChange}
required
>
<option value="">Choose one</option>
<option value="Individual">Individual</option>
<option value="Group">Group</option>
</select>
</div>

{formData.application_type === "Group" && (
<div className="form-field">
<label>Group Members</label>

<textarea
name="group_members"
value={formData.group_members}
onChange={handleChange}
placeholder="Enter group members' names"
/>
</div>
)}

<div className="form-field">
<label>Project Title *</label>
<input
name="project_title"
value={formData.project_title}
onChange={handleChange}
required
minLength={2}
maxLength={200}
/>
</div>

<div className="form-field">
<label>
What problem does your idea solve, and what are its benefits? *
</label>

<textarea
name="problem_and_benefit"
value={formData.problem_and_benefit}
onChange={handleChange}
required
/>
</div>

<div className="form-field">
<label>
What skills could students develop? *
</label>

<textarea
name="student_skills"
value={formData.student_skills}
onChange={handleChange}
required
/>
</div>

<div className="form-field">
<label>
Have you participated in a STIC Club activity before? *
</label>

<select
name="previous_club_activity"
value={formData.previous_club_activity}
onChange={handleChange}
required
>
<option value="">Choose an answer</option>
<option value="Yes">Yes</option>
<option value="No">No</option>
</select>
</div>

{formData.previous_club_activity === "Yes" && (
<div className="form-field">
<label>
Describe your previous experience *
</label>

<textarea
name="previous_experience"
value={formData.previous_experience}
onChange={handleChange}
required
/>
</div>
)}

<div className="form-field">
<label>
Are you willing to work on this project if selected? *
</label>

<select
name="willingness_to_work"
value={formData.willingness_to_work}
onChange={handleChange}
required
>
<option value="">Choose an answer</option>
<option value="Yes">Yes</option>
<option value="No">No</option>
</select>
</div>

<div className="form-navigation">

<button
type="button"
className="back-step-btn"
onClick={handleBack}
>
← Back
</button>

<button
type="submit"
disabled={loading}
>
{loading ? "Submitting..." : "Submit Application"}
</button>

</div>

</div>

)}

{error && <p className="form-error">{error}</p>}

{message && <p className="form-success">{message}</p>}

</form>
)}

</section>
);
}

export default ProjectIdeaForm;