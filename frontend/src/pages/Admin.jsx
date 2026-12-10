import { useState } from "react";
import "./Admin.css";

function Admin() {
const [activePage, setActivePage] = useState("Dashboard");

const menuItems = [
{ name: "Dashboard", icon: "▦" },
{ name: "Project Ideas", icon: "💡" },
{ name: "Feedback", icon: "✉" },
{ name: "Analysis Committee", icon: "⌕" },
{ name: "Implementation", icon: "⚙" },
{ name: "Research Department", icon: "⌘" },
 ];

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

<div className="sidebar-label">MAIN MENU</div>

<nav className="admin-navigation">
{menuItems.map((item) => (
<button
key={item.name}
className={
activePage === item.name
? "admin-nav-item active"
: "admin-nav-item"
}
onClick={() => setActivePage(item.name)}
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

<header className="admin-header">
<div>
<p className="admin-breadcrumb">STIC CLUB / ADMIN</p>
<h1>{activePage}</h1>
</div>

<div className="admin-header-right">
<span className="admin-status">
<span className="status-dot"></span>
Admin Portal
</span>
</div>
</header>

{activePage === "Dashboard" ? (

<>

<section className="admin-welcome">
<div>
<p>ADMINISTRATION OVERVIEW</p>
<h2>Welcome to STIC Club.</h2>
<span>
Manage applications, review submissions and
organize club activities from one place.
</span>
</div>
<div className="welcome-decoration">STIC</div>
</section>

<section className="admin-statistics">

<div className="stat-card">
<span className="stat-icon">▦</span>
<p>Total Applications</p>
<h2>—</h2>
<small>Awaiting database connection</small>
</div>

<div className="stat-card">
<span className="stat-icon">💡</span>
<p>Project Ideas</p>
<h2>—</h2>
<small>Application records</small>
</div>

<div className="stat-card">
<span className="stat-icon">✉</span>
<p>Feedback</p>
<h2>—</h2>
<small>Feedback submissions</small>
</div>

<div className="stat-card">
<span className="stat-icon">◈</span>
<p>Department Applications</p>
<h2>—</h2>
<small>Department submissions</small>
</div>

</section>

<section className="admin-content-card">

<div className="admin-card-heading">
<div>
<h2>Recent Applications</h2>
<p>Latest student submissions</p>
</div>

<button className="admin-view-button">
View All →
</button>
</div>

<div className="admin-empty-state">
<div className="empty-icon">▤</div>
<h3>Application records will appear here</h3>
<p>
Connect the dashboard to the backend to
retrieve and manage submitted applications.
</p>
</div>

</section>

</>

) : (

<section className="admin-content-card">
<div className="admin-card-heading">
<div>
<h2>{activePage}</h2>
<p>Manage and review submissions</p>
</div>
</div>

<div className="admin-empty-state">
<div className="empty-icon">▤</div>
<h3>Application Management</h3>
<p>
Application records will appear here
after we connect the database.
</p>
</div>
</section>

)}

<footer className="admin-footer">
STIC CLUB ADMINISTRATION © 2026
<span>SCIENCE • TECHNOLOGY • INNOVATION • CREATIVITY</span>
</footer>

</main>

</div>
);
}

export default Admin;