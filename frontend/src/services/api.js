const API_BASE_URL = "https://stic-club-backend.onrender.com";

export async function submitApplication(endpoint, applicationData) {
try {
const response = await fetch(
`${API_BASE_URL}${endpoint}`,
{
method: "POST",

headers: {
"Content-Type": "application/json"
},

body: JSON.stringify(applicationData)
}
);

const result = await response.json();
if (!response.ok) {
throw new Error(
result.detail || "Application submission failed."
);
}

return result;

} catch (error) {
console.error("Submission error:", error);
throw error;
}
}