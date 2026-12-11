import { useState, useEffect } from "react";
import { adminLogin, getApplications } from "../services/api";
import "./Admin.css";

// Application categories
const applicationCategories = {
"Project Ideas": "project-ideas",
"Feedback": "feedback",
"Analysis Committee": "analysis",
"Implementation": "implementation",
"Research Department": "research"
};

// Sidebar menu
const menuItems = [
{ name: "Dashboard", icon: "▦" },
{ name: "Project Ideas", icon: "💡" },
{ name: "Feedback", icon: "✉" },
{ name: "Analysis Committee", icon: "⌕" },
{ name: "Implementation", icon: "⚙" },
{ name: "Research Department", icon: "⌘" }
];

function Admin() {

// Navigation
const [activePage, setActivePage] = useState("Dashboard");

// Authentication
const [token, setToken] = useState(
localStorage.getItem("adminToken")
);

// Application data
const [applications, setApplications] = useState([]);

// Loading and error states
const [loading, setLoading] = useState(false);
const [error, setError] = useState("");

// Login information
const [username, setUsername] = useState("");
const [password, setPassword] = useState("");

// ==========================================
// ADMIN LOGIN
// ==========================================

async function handleLogin(e) {

e.preventDefault();

setLoading(true);
setError("");

try {

const accessToken = await adminLogin(
username,
password
);

localStorage.setItem("adminToken", accessToken);

setToken(accessToken);
setPassword("");

} catch (err) {

setError(err.message);

} finally {

setLoading(false);

}
}

// ==========================================
// ADMIN LOGOUT
// ==========================================

function handleLogout() {

localStorage.removeItem("adminToken");

setToken(null);
setApplications([]);
setError("");
setUsername("");
setPassword("");
setActivePage("Dashboard");

}

// ==========================================
// RETRIEVE APPLICATIONS
// ==========================================

useEffect(() => {

if (!token) return;

async function loadApplications() {

setLoading(true);
setError("");

try {

if (activePage === "Dashboard") {

// Retrieve all five categories

const results = await Promise.all(

Object.entries(applicationCategories).map(
async ([name, category]) => {

const data = await getApplications(
category,
token
);

return data.map(item => ({
...item,
categoryName: name
}));

}
)

);

setApplications(results.flat());

} else {

// Retrieve selected category

const category =
applicationCategories[activePage];

if (category) {

const data = await getApplications(
category,
token
);

setApplications(data);

}

}

} catch (err) {

// Handle expired or invalid authentication

if (err.status === 401) {

localStorage.removeItem("adminToken");

setToken(null);
setApplications([]);

setError(
"Your session expired. Please log in again."
);

} else {

setError(err.message);

}

} finally {

setLoading(false);

}

}

loadApplications();

}, [token, activePage]);

// ==========================================
// LOGIN SCREEN
// ==========================================

if (!token) {

return (

<div className="admin-login-page">

<form
className="admin-login-card"
onSubmit={handleLogin}
>

<div className="admin-logo">S</div>

<h1>STIC CLUB</h1>

<p>Administrator Portal</p>

<label>Username</label>

<input
type="text"
value={username}
onChange={(e) =>
setUsername(e.target.value)
}
placeholder="Enter your username"
required
/>

<label>Password</label>

<input
type="password"
value={password}
onChange={(e) =>
setPassword(e.target.value)
}
placeholder="Enter your password"
required
/>

{error && (
<p className="admin-error">
{error}
</p>
)}

<button
type="submit"
disabled={loading}
>

{loading
? "Signing in..."
: "Login"
}

</button>

</form>

</div>

);

}

// ==========================================
// ADMIN DASHBOARD
// ==========================================

return (

<div className="admin-layout">

{/* SIDEBAR */}

<aside className="admin-sidebar">

<div className="admin-brand">

<div className="admin-logo">S</div>

<div>

<h2>STIC CLUB</h2>

<span>ADMINISTRATION</span>

</div>

</div>

<div className="sidebar-label">
MAIN MENU
</div>

<nav className="admin-navigation">

{menuItems.map((item) => (

<button
key={item.name}
className={
activePage === item.name
? "admin-nav-item active"
: "admin-nav-item"
}
onClick={() =>
setActivePage(item.name)
}
>

<span>{item.icon}</span>

{item.name}

</button>

))}

</nav>

<div className="admin-sidebar-bottom">

<div className="admin-user">

<div className="admin-avatar">A</div>

<div>

<strong>Administrator</strong>

<small>STIC Club Admin</small>

</div>

</div>

</div>

</aside>

{/* MAIN CONTENT */}

<main className="admin-main">

{/* HEADER */}

<header className="admin-header">

<div>

<p className="admin-breadcrumb">
STIC CLUB / ADMIN
</p>

<h1>{activePage}</h1>

</div>

<div className="admin-header-right">

<span className="admin-status">

<span className="status-dot"></span>

Admin Portal

</span>

<button
type="button"
className="admin-logout-button"
onClick={handleLogout}
>

Logout

</button>

</div>

</header>

{/* ==================================
DASHBOARD PAGE
================================== */}

{activePage === "Dashboard" ? (

<>

{/* WELCOME SECTION */}

<section className="admin-welcome">

<div>

<p>ADMINISTRATION OVERVIEW</p>

<h2>
Welcome to STIC Club.
</h2>

<span>

Manage applications, review submissions
and organize club activities from one place.

</span>

</div>

<div className="welcome-decoration">
STIC
</div>

</section>

{/* STATISTICS */}

<section className="admin-statistics">

<div className="stat-card">

<span className="stat-icon">▦</span>

<p>Total Applications</p>

<h2>{applications.length}</h2>

<small>
All student submissions
</small>

</div>

<div className="stat-card">

<span className="stat-icon">💡</span>

<p>Project Ideas</p>

<h2>
{
applications.filter(
a => a.categoryName === "Project Ideas"
).length
}
</h2>

<small>
Project idea submissions
</small>

</div>

<div className="stat-card">

<span className="stat-icon">✉</span>

<p>Feedback</p>

<h2>
{
applications.filter(
a => a.categoryName === "Feedback"
).length
}
</h2>

<small>
Student feedback
</small>

</div>

<div className="stat-card">

<span className="stat-icon">◈</span>

<p>Department Applications</p>

<h2>

{
applications.filter(a =>
[
"Analysis Committee",
"Implementation",
"Research Department"
 ].includes(a.categoryName)
).length
}

</h2>

<small>
Department submissions
</small>

</div>

</section>

{/* RECENT APPLICATIONS */}

<section className="admin-content-card">

<div className="admin-card-heading">

<div>

<h2>Recent Applications</h2>

<p>
Latest student submissions
</p>

</div>

</div>

<div className="admin-applications-list">

{loading && (
<p>Loading applications...</p>
)}

{error && (
<p className="admin-error">
{error}
</p>
)}

{!loading &&
!error &&
applications.length === 0 && (

<div className="admin-empty-state">

<div className="empty-icon">
▤
</div>

<h3>No applications yet</h3>

<p>
New student submissions
will appear here.
</p>

</div>

)
}

{!loading &&
!error &&
[...applications]
.sort((a, b) =>
new Date(b.submitted_at) -
new Date(a.submitted_at)
)
.slice(0, 5)
.map((app) => (

<div
className="admin-application-row"
key={app.application_id}
>

<div>

<strong>
{app.full_name}
</strong>

<p>
{app.categoryName}
</p>

{Object.entries(app)

.filter(([key]) =>
![ "id", "application_id", "full_name", "categoryName", "submitted_at" ].includes(key)
)

.map(([key, value]) => (

<p key={key}>

<strong>
{key.replaceAll("_", " ")}:
</strong>{" "}

{value == null
? "Not provided"
: String(value)
}

</p>

))

}

</div>

<small>

{app.submitted_at
? new Date(
app.submitted_at
).toLocaleDateString()
: "Date unavailable"
}

</small>

</div>

))

}

</div>

</section>

</>

) : (

/* ==================================
INDIVIDUAL APPLICATION CATEGORIES
================================== */

<section className="admin-content-card">

<div className="admin-card-heading">

<div>

<h2>{activePage}</h2>

<p>
Manage and review submissions
</p>

</div>

</div>

<div className="admin-applications-list">

{loading && (
<p>Loading applications...</p>
)}

{error && (
<p className="admin-error">
{error}
</p>
)}

{!loading &&
!error &&
applications.length === 0 && (

<div className="admin-empty-state">

<div className="empty-icon">
▤
</div>

<h3>No submissions yet</h3>

<p>
New applications will
appear here.
</p>

</div>

)
}

{!loading &&
!error &&
applications.map((app) => (

<div
className="admin-application-row"
key={app.application_id}
>

<div>

<strong>
{app.full_name}
</strong>

{Object.entries(app)

.filter(([key]) =>
![ "id", "application_id", "full_name", "submitted_at" ].includes(key)
)

.map(([key, value]) => (

<p key={key}>

<strong>
{key.replaceAll("_", " ")}:
</strong>{" "}

{value == null
? "Not provided"
: String(value)
}

</p>

))

}

</div>

<small>

{app.submitted_at
? new Date(
app.submitted_at
).toLocaleDateString()
: "Date unavailable"
}

</small>

</div>

))

}

</div>

</section>

)}

{/* FOOTER */}

<footer className="admin-footer">

STIC CLUB ADMINISTRATION © 2026

<span>
SCIENCE • TECHNOLOGY • INNOVATION • CREATIVITY
</span>

</footer>

</main>

</div>

);

}

export default Admin;