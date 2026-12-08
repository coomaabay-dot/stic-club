import { useRef, useState } from "react";
import { submitApplication } from "../services/api";

function ImplementationForm() {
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
expected_contribution: "",
study_work_balance: "",
previous_community_service: "",
readiness: "",
acknowledgement: ""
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
"/applications/implementation",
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
expected_contribution: "",
study_work_balance: "",
previous_community_service: "",
readiness: "",
acknowledgement: ""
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
<h2>Implementation Department</h2>
<p>
Turn ideas into meaningful actions and help bring
projects to life.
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
: "+ Apply for Implementation Department"}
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
<p>Application Questions</p>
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

<h3>Application Questions</h3>

<div className="form-field">
<label>
1. How would you contribute to the
Implementation Department?
</label>
<textarea
name="expected_contribution"
value={formData.expected_contribution}
onChange={handleChange}
required
/>
</div>

<div className="form-field">
<label>
2. How will you balance your academic
studies with your responsibilities
in the department?
</label>
<textarea
name="study_work_balance"
value={formData.study_work_balance}
onChange={handleChange}
required
/>
</div>

<div className="form-field">
<label>
3. Have you participated in community
service or similar activities before?
</label>
<textarea
name="previous_community_service"
value={formData.previous_community_service}
onChange={handleChange}
required
/>
</div>

<div className="form-field">
<label>
4. Are you ready to take responsibility
and work with other members?
</label>
<select
name="readiness"
value={formData.readiness}
onChange={handleChange}
required
>
<option value="">Select an answer</option>
<option value="Yes">Yes</option>
<option value="No">No</option>
</select>
</div>

<div className="form-field">
<label>
5. Do you acknowledge the responsibilities
of this department?
</label>
<select
name="acknowledgement"
value={formData.acknowledgement}
onChange={handleChange}
required
>
<option value="">Select an answer</option>
<option value="Yes">Yes</option>
<option value="No">No</option>
</select>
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

export default ImplementationForm;