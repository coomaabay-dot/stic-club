import './index.css'
import { Routes, Route, Link, Links } from 'react-router-dom'
import About from "./pages/about.jsx"
import Activities from "./pages/Activities";
import Departments from "./pages/Departments.jsx";
import ProjectIdeas from "./pages/ProjectIdeas.jsx";
import Apply from './pages/Apply.jsx';
import ProjectIdeaForm from './components/ProjectIdeaForm.jsx';
import AnalysisForm from "./components/AnalysisForm.jsx";
import ResearchForm from './components/ResearchForm.jsx';
import ImplementationForm from './components/ImplementationForm.jsx';
import DepartmentApplications from "./pages/DepartmentApplications.jsx";
import FeedbackForm from "./components/FeedbackForm";
import Admin from './pages/Admin';
function App() {
return (
<div className="website">
  <Routes>
    <Route path="/about"
element={<About />} />
<Route path="/activities"
element={<Activities/>} />
<Route path="/departments"
element={<Departments />} />
<Route path="/test"
element={<h1>STIC CLUB TEST PAGE WORKS!</h1>} />
<Route path="/projectideas"
element={<ProjectIdeas />} />
<Route path = "/apply"
element = {<Apply/>} />
<Route path="/apply/project-idea"
element={<ProjectIdeaForm/>} />
<Route path="/apply/departments/analysis"
element={<AnalysisForm/>} />
<Route path="/apply/departments/research"
element={<ResearchForm/>} />
<Route path="/apply/departments/implementation"
element={<ImplementationForm/>} />
<Route path="/apply/departments"
element={<DepartmentApplications/>} />
<Route path="/feedback"
element={<FeedbackForm />} />
<Route path="/admin"
element={<Admin />} />
       <Route path="/" element={
        <>

{/* Navigation */}
<header className="navbar">
<div className="logo">
<span>STIC</span> +CLUB
</div>
<nav>
<Link to="/">Home</Link>
<Link to="/about">About</Link>
<a href="/#activities">Activities</a>
<a href="/#departments">Departments</a>
<Link to="/projectideas">ProjectIdeas</Link>
<Link to="/apply">Apply</Link>
<Link to="/feedback">Feedback</Link>
{window.location.hostname =="localhost" && (
  <Link to="/admin">Admin</Link>
)}
<a href="/#contact">Contact</a>
</nav>
</header>

{/* Hero Section */}
<section className="hero" id="home">
<div className="hero-content">
<span className="welcome">
SCIENCE • TECHNOLOGY • INNOVATION • CREATIVITY
</span>

<h1>
Let's Grow Together
<br />
BY STUDENT <span>FOR STUDENT</span>
</h1>

<p>
Welcome to STIC Club at Jigjiga Federal Special Boarding
School. A place where students discover their talents,
exchange knowledge and transform ideas into meaningful
projects.
</p>

<div className="hero-buttons">
<a href="#about" className="button primary">
Explore STIC
</a>

<a href="#opportunities" className="button secondary">
Join Our Club
</a>
</div>
</div>

<div className="hero-decoration">
<div className="circle">
<span>STIC</span>
<small>THINK • CREATE • INSPIRE</small>
</div>
</div>
</section>

{/* About Section */}
<section className="section" id="about">
<div className="section-heading">
<span>WHO WE ARE</span>
<h2>About STIC Club</h2>
</div>

<p className="about-text">
STIC Club is a student-centered platform that encourages
scientific thinking, technological creativity, investigation
and practical learning. We bring students together to
discover their abilities, solve problems and contribute
positively to our school and community.
</p>
</section>

{/* Activities */}
<section className="section activities" id="activities">
<div className="section-heading">
<span>GET INVOLVED</span>
<h2>Make Your Ideas Matter</h2>
<p>There are different ways to participate in STIC Club.</p>
</div>

<div className="cards">

<div className="card">
<div className="card-icon">💡</div>
<h3>Submit a Project Idea</h3>
<p>
Have an idea that could solve a problem in our
school or community? Share it with us.
</p>
<a href="#contact">Submit an Idea →</a>
</div>

<div className="card">
<div className="card-icon">👥</div>
<h3>Apply for a Department</h3>
<p>
Discover your strengths and become an active
member of one of our departments.
</p>
<a href="#departments">Explore Departments →</a>
</div>

<div className="card">
<div className="card-icon">💬</div>
<h3>Give Feedback</h3>
<p>
Your opinions matter. Help us identify challenges
and improve our club.
</p>
<Link to="/feedback">Share Feedback →</Link>
</div>
</div>
</section>

{/* Departments */}
<section className="section" id="departments">
<div className="section-heading">
<span>HOW WE WORK</span>
<h2>Our Three Departments</h2>
<p>Three teams working together towards one vision.</p>
</div>

<div className="cards">

<div className="department-card">
<h3>01. Analysis Committee</h3>
<p>
Examines project ideas, evaluates their feasibility
and considers their potential benefits.
</p>
</div>

<div className="department-card">
<h3>02. Research Department</h3>
<p>
Investigates questions, explores knowledge and
develops understanding through research.
</p>
</div>

<div className="department-card">
<h3>03. Implementation Department</h3>
<p>
Works with students to turn approved ideas into
practical projects and meaningful results.
</p>
</div>

</div>
</section>

{/* Opportunities */}
<section className="section activities" id="opportunities">
<div className="section-heading">
<span>YOUR OPPORTUNITY</span>
<h2>Be Part of Something Meaningful</h2>
<p>
Bring your curiosity, skills and ideas. There is a place
for you to contribute and grow.
</p>
</div>

<div className="hero-buttons">
<a href="#contact" className="button primary">
Contact STIC
</a>
</div>
</section>

{/* Contact */}
<section className="section" id="contact">
<div className="section-heading">
<span>GET IN TOUCH</span>
<h2>Contact STIC Club</h2>
<p>
Have a question, a suggestion or an idea?
We would be glad to hear from you.
</p>
</div>

<p className="about-text">
STIC Club
<br />
Jigjiga Federal Special Boarding School
<br />
Let's Grow Together and Build Our Country.
</p>
</section>

{/* Footer */}
<footer className="footer">
<p>
© {new Date().getFullYear()} STIC Club.
All rights reserved.
</p>
<p>Think • Create • Inspire</p>
</footer>

        </>
       } />
       </Routes>
    </div>
)
}

export default App