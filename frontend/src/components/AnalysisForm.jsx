import { useState, useRef } from "react";
import { submitApplication } from "../services/api";

function AnalysisForm() {

const [showForm, setShowForm] = useState(true);
const [currentStep, setCurrentStep] = useState(1);
const formRef = useRef(null);

const [formData, setFormData] = useState({
full_name: "",
email: "",
phone: "",
section: "",
grade: "",
motivation: "",
expected_contribution: "",
importance_of_analysis: "",
previous_experience: "",
acknowledgement: ""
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
"/applications/analysis",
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
grade: "",
motivation: "",
expected_contribution: "",
importance_of_analysis: "",
previous_experience: "",
acknowledgement: ""
});

setCurrentStep(1);
setShowForm(false);

} catch (err) {
setError(err.message || "Application submission failed.");
} finally {
setLoading(false);
}
}

return (
<section className="project-application-section">

<div className="application-heading">
<p>THINK • ANALYZE • CONTRIBUTE</p>

<h2>Join the Analysis Committee</h2>

<span>
Help evaluate ideas, examine challenges,
and contribute to meaningful decisions.
</span>
</div>

{!showForm && (
<button
type="button"
className="open-application-btn"
onClick={() => setShowForm(true)}
>
+ Apply for Analysis Committee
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

<div className={
currentStep === 1
? "progress-step active"
: "progress-step completed"
}>
<span>01</span>
<p>Personal Information</p>
</div>

<div className="progress-line"></div>

<div className={
currentStep === 2
? "progress-step active"
: "progress-step"
}>
<span>02</span>
<p>Application Questions</p>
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
minLength={2}
maxLength={150}
required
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
minLength={5}
maxLength={30}
required
/>
</div>

<div className="form-field">
<label>Class / Section *</label>
<input
name="section"
value={formData.section}
onChange={handleChange}
maxLength={30}
required
/>
</div>

<div className="form-field">
<label>Grade *</label>
<input
name="grade"
value={formData.grade}
onChange={handleChange}
required
/>
</div>

<button
type="button"
className="next-step-btn"
onClick={handleNext}
>
Next: Application Questions →
</button>

</div>
)}

{/* PAGE 2 */}

{currentStep === 2 && (

<div className="project-info-panel">

<h3>02. Application Questions</h3>

<div className="form-field">
<label>
Why do you want to join the Analysis Committee? *
</label>

<textarea
name="motivation"
value={formData.motivation}
onChange={handleChange}
required
/>
</div>

<div className="form-field">
<label>
How do you expect to contribute to the committee? *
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
Why is project analysis important? *
</label>

<textarea
name="importance_of_analysis"
value={formData.importance_of_analysis}
onChange={handleChange}
required
/>
</div>

<div className="form-field">
<label>
Describe your previous experience. *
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
Do you acknowledge the responsibilities of this committee? *
</label>

<select
name="acknowledgement"
value={formData.acknowledgement}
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
{loading
? "Submitting..."
: "Submit Application"}
</button>

</div>

</div>
)}

{error && (
<p className="form-error">{error}</p>
)}

</form>
)}

{message && (
<p className="form-success">{message}</p>
)}

</section>
);
}

export default AnalysisForm;