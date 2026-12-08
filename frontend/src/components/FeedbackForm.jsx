import { useState, useRef } from "react";
import { submitApplication } from "../services/api";

function FeedbackForm() {

const [showForm, setShowForm] = useState(false);
const [currentStep, setCurrentStep] = useState(1);

const formRef = useRef(null);

const [formData, setFormData] = useState({
full_name: "",
email: "",
phone: "",
section: "",
category: "",
title: "",
description: "",
proposed_solution: ""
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
"/applications/feedback",
formData
);

setMessage(
`Your feedback has been submitted successfully! Application ID: ${result.application_id}.`
);

setFormData({
full_name: "",
email: "",
phone: "",
section: "",
category: "",
title: "",
description: "",
proposed_solution: ""
});

setCurrentStep(1);
setShowForm(false);

} catch (err) {
setError(err.message || "Feedback submission failed.");
} finally {
setLoading(false);
}
}

return (
<section className="project-application-section">

<div className="application-heading">
<p>YOUR VOICE MATTERS</p>

<h2>Share Your Feedback</h2>

<span>
Help STIC Club improve through your
observations, suggestions, and ideas.
</span>
</div>

{!showForm && (
<button
type="button"
className="open-application-btn"
onClick={() => setShowForm(true)}
>
+ Submit Your Feedback
</button>
)}

{showForm && (

<form
className="project-application-form"
ref={formRef}
onSubmit={handleSubmit}
>

{/* PROGRESS */}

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
<p>Feedback Details</p>
</div>

</div>

{/* PAGE 1: PERSONAL INFORMATION */}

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

<button
type="button"
className="next-step-btn"
onClick={handleNext}
>
Next: Feedback Details →
</button>

</div>
)}

{/* PAGE 2: FEEDBACK DETAILS */}

{currentStep === 2 && (

<div className="project-info-panel">

<h3>02. Feedback Details</h3>

<div className="form-field">
<label>Feedback Category *</label>

<input
name="category"
value={formData.category}
onChange={handleChange}
placeholder="Enter the feedback category"
required
/>
</div>

<div className="form-field">
<label>Feedback Title *</label>

<input
name="title"
value={formData.title}
onChange={handleChange}
minLength={2}
maxLength={200}
required
/>
</div>

<div className="form-field">
<label>Describe Your Feedback *</label>

<textarea
name="description"
value={formData.description}
onChange={handleChange}
minLength={5}
maxLength={1000}
placeholder="Explain your observation or concern..."
required
/>
</div>

<div className="form-field">
<label>What Solution Do You Propose? *</label>

<textarea
name="proposed_solution"
value={formData.proposed_solution}
onChange={handleChange}
placeholder="Share your suggestions..."
required
/>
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
: "Submit Feedback"}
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

export default FeedbackForm;