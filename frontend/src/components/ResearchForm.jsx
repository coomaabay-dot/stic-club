import { useRef, useState } from "react";
import { submitApplication } from "../services/api";

function ResearchForm() {
const [showForm, setShowForm] = useState(false);
const [currentStep, setCurrentStep] = useState(1);
const [error, setError] = useState("");
const [success, setSuccess] = useState("");

const formRef = useRef(null);

const [formData, setFormData] = useState({
full_name: "",
email: "",
phone: "",
section: "",
grade: "",
meaning_of_research: "",
previous_experience: "",
evaluating_information: ""
});

function handleChange(event) {
const { name, value } = event.target;

setFormData(previous => ({
...previous,
[name]: value
}));
}

function handleNext() {
if (!formRef.current.reportValidity()) return;

setCurrentStep(2);
setError("");
}

function handleBack() {
setCurrentStep(1);
setError("");
}

async function handleSubmit(event) {
event.preventDefault();

if (!formRef.current.reportValidity()) return;

setError("");

try {
const result = await submitApplication(
"/applications/research",
formData
);

setSuccess(
`Your application has been received successfully. Application ID: ${result.application_id}. The committee will review it, and selected applicants will be contacted by phone.`
);

setFormData({
full_name: "",
email: "",
phone: "",
section: "",
grade: "",
meaning_of_research: "",
previous_experience: "",
evaluating_information: ""
});

setCurrentStep(1);
setShowForm(false);

} catch (err) {
setError(
err.message || "Something went wrong. Please try again."
);
}
}

return (
<section className="project-application-section">

<div className="application-heading">
<h2>Research Department</h2>
<p>
Explore questions, investigate problems, and
discover knowledge that creates positive change.
</p>
</div>

<button
className="open-application-btn"
onClick={() => {
setShowForm(!showForm);
setSuccess("");
setError("");
}}
>
{showForm
? "Close Application"
: "+ Apply for Research Department"}
</button>

{success && (
<div className="form-success">{success}</div>
)}

{showForm && (
<form
ref={formRef}
className="project-application-form"
onSubmit={handleSubmit}
>

<div className="form-progress">
<div className="progress-step">
<span className={currentStep === 1 ? "active" : "completed"}>
1
</span>
<p>Personal Information</p>
</div>

<div className="progress-line"></div>

<div className="progress-step">
<span className={currentStep === 2 ? "active" : ""}>
2
</span>
<p>Research Questions</p>
</div>
</div>

{currentStep === 1 && (
<div className="personal-info-panel">

<h3>Personal Information</h3>

<div className="form-field">
<label>Full Name</label>
<input
type="text"
name="full_name"
value={formData.full_name}
onChange={handleChange}
required
/>
</div>

<div className="form-field">
<label>Email Address</label>
<input
type="email"
name="email"
value={formData.email}
onChange={handleChange}
required
/>
</div>

<div className="form-field">
<label>Phone Number</label>
<input
type="tel"
name="phone"
value={formData.phone}
onChange={handleChange}
required
/>
</div>

<div className="form-field">
<label>Section</label>
<input
type="text"
name="section"
value={formData.section}
onChange={handleChange}
required
/>
</div>

<div className="form-field">
<label>Grade</label>
<input
type="text"
name="grade"
value={formData.grade}
onChange={handleChange}
required
/>
</div>

</div>
)}

{currentStep === 2 && (
<div className="project-info-panel">

<h3>Research Questions</h3>

<div className="form-field">
<label>
1. What does research mean to you,
and why is it important?
</label>
<textarea
name="meaning_of_research"
value={formData.meaning_of_research}
onChange={handleChange}
required
/>
</div>

<div className="form-field">
<label>
2. Have you participated in research
or investigation activities before?
Describe your experience.
</label>
<textarea
name="previous_experience"
value={formData.previous_experience}
onChange={handleChange}
required
/>
</div>

<div className="form-field">
<label>
3. How would you evaluate whether
information from a source is reliable?
</label>
<textarea
name="evaluating_information"
value={formData.evaluating_information}
onChange={handleChange}
required
/>
</div>

</div>
)}

{error && (
<div className="form-error">{error}</div>
)}

<div className="form-navigation">

{currentStep === 2 && (
<button
type="button"
className="back-step-btn"
onClick={handleBack}
>
Back
</button>
)}

{currentStep === 1 ? (
<button
type="button"
className="next-step-btn"
onClick={handleNext}
>
Next
</button>
) : (
<button
type="submit"
className="next-step-btn"
>
Submit Application
</button>
)}

</div>

</form>
)}

</section>
);
}

export default ResearchForm;