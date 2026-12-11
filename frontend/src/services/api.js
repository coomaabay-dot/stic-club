// ==========================================
// STIC CLUB API CONNECTION
// ==========================================

const API_BASE_URL = "https://stic-club-backend.onrender.com";

// ==========================================
// 1. SUBMIT APPLICATIONS
// ==========================================

export async function submitApplication(endpoint, applicationData) {
try {
const response = await fetch(
`${API_BASE_URL}${endpoint}`,
                             {


        method: "POST",
        headers: {
            "Content-Type":"application/json"},
        body:
    JSON.stringify(applicationData)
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

// ==========================================
// 2. ADMIN LOGIN
// ==========================================

export async function adminLogin(username, password) {
const response = await fetch(
`${API_BASE_URL}/admin/login`,
{
method: "POST",
headers: {
"Content-Type": "application/json"
},
body: JSON.stringify({
username,
password
})
}
);

const data = await response.json();

if (!response.ok) {
throw new Error(data.detail || "Login failed.");
}

return data.access_token;
}

// ==========================================
// 3. RETRIEVE APPLICATIONS
// ==========================================

export async function getApplications(category, token) {
    const response = await fetch(
    `${API_BASE_URL}/admin/applications/${category}`,
    {
    method: "GET",
    headers: {
    "Authorization": `Bearer ${token}`
    }
    }
    );
    
    const data = await response.json();
    
    if (response.status === 401) {
    const error = new Error("Your session has expired. Please log in again.");
    error.status = 401;
    throw error;
    }
    
    if (!response.ok) {
    throw new Error(
    data.detail || "Unable to retrieve applications."
    );
    }
    
    return data;
    }
    