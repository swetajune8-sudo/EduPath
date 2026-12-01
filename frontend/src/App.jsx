// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Login from "./pages/Login";
// import Register from "./pages/Register";
// import { useState } from "react";
// import "./App.css";

import { useState } from "react";

import {
  Link,
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import Login from "./Login";
import Register from "./Register";

import "./App.css";
// import { useState } from "react";
// import { Link, BrowserRouter, Routes, Route } from "react-router-dom";
// // import { Link } from "react-router-dom";
// // import { Link, BrowserRouter, Routes, Route } from "react-router-dom";
// import Login from "./pages/Login";
// import Register from "./pages/Register";
// import "./App.css";

// function App() {
function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  const courses = [
    {
      name: "SSC Preparation",
      description: "Prepare for SSC CGL, CHSL and MTS exams.",
      icon: "📚",
      color: "purple",
    },
    {
      name: "Banking Exams",
      description: "Prepare for IBPS, SBI and RBI examinations.",
      icon: "🏦",
      color: "orange",
    },
    {
      name: "Railway Exams",
      description: "Complete preparation for RRB examinations.",
      icon: "🚆",
      color: "blue",
    },
    {
      name: "UPSC Preparation",
      description: "Build your foundation for civil services.",
      icon: "🏛️",
      color: "green",
    },
    {
      name: "Teaching Exams",
      description: "Prepare for CTET, TET and teaching exams.",
      icon: "👩‍🏫",
      color: "pink",
    },
    {
      name: "State Exams",
      description: "Prepare for various state-level exams.",
      icon: "🎯",
      color: "yellow",
    },
  ];

  const popularCourses = [
    {
      title: "SSC CGL Complete Course",
      teacher: "Expert Faculty Team",
      lessons: "120+ Classes",
      price: "₹999",
      oldPrice: "₹1,999",
      icon: "📖",
    },
    {
      title: "Banking Foundation Batch",
      teacher: "Banking Faculty Team",
      lessons: "100+ Classes",
      price: "₹799",
      oldPrice: "₹1,499",
      icon: "💼",
    },
    {
      title: "Railway Exam Preparation",
      teacher: "Railway Faculty Team",
      lessons: "90+ Classes",
      price: "₹699",
      oldPrice: "₹1,299",
      icon: "🚄",
    },
  ];

  return (
    <div className="website">

      {/* Navbar */}
      <header className="navbar">
        <a href="#home" className="logo">
          Edu<span>Path</span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>

        <nav className={menuOpen ? "nav-links active" : "nav-links"}>
          <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="#categories" onClick={() => setMenuOpen(false)}>Exams</a>
          <a href="#courses" onClick={() => setMenuOpen(false)}>Courses</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About Us</a>
        </nav>

        {/* <div className="nav-buttons">
          <button className="login-btn">Login</button>
          <button className="signup-btn">Sign Up</button>
        </div> */}

        <div className="nav-buttons">
  <Link to="/login" className="login-btn">
    Login
  </Link>

  <Link to="/register" className="signup-btn">
    Sign Up
  </Link>
</div>
      </header>

      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="hero-content">
          <span className="hero-tag">
            ✨ Your Success Journey Starts Here
          </span>

          <h1>
            Learn Today,
            <br />
            <span>Lead Tomorrow.</span>
          </h1>

          <p>
            Prepare for your dream government job with expert
            teachers, quality study materials and comprehensive
            online courses.
          </p>

          <div className="hero-buttons">
            <a href="#courses" className="primary-btn">
              Explore Courses →
            </a>
            <a href="#categories" className="secondary-btn">
              Explore Exams
            </a>
          </div>

          <div className="hero-stats">
            <div>
              <h3>50+</h3>
              <p>Demo Courses</p>
            </div>
            <div>
              <h3>20+</h3>
              <p>Expert Teachers</p>
            </div>
            <div>
              <h3>100+</h3>
              <p>Practice Tests</p>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-card">
            <div className="book-icon">📚</div>
            <h3>Your Future Starts Here</h3>
            <p>Learn • Practice • Succeed</p>
            <div className="progress-label">
              <span>Learning Progress</span>
              <strong>85%</strong>
            </div>
            <div className="progress-bar">
              <div></div>
            </div>
            <div className="success-icon">🎓</div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="categories section" id="categories">
        <div className="section-heading">
          <span>EXPLORE YOUR FUTURE</span>
          <h2>Choose Your Exam Category</h2>
          <p>Find the right learning path for your career goals.</p>
        </div>

        <div className="category-grid">
          {courses.map((course, index) => (
            <div className="category-card" key={index}>
              <div className={`category-icon ${course.color}`}>
                {course.icon}
              </div>
              <h3>{course.name}</h3>
              <p>{course.description}</p>
              <a href="#courses">Explore →</a>
            </div>
          ))}
        </div>
      </section>

      {/* Popular Courses */}
      <section className="popular section" id="courses">
        <div className="section-heading">
          <span>LEARN FROM THE BEST</span>
          <h2>Our Popular Courses</h2>
          <p>Explore our specially designed learning programs.</p>
        </div>

        <div className="course-grid">
          {popularCourses.map((course, index) => (
            <div className="course-card" key={index}>
              <div className="course-image">
                <span>{course.icon}</span>
                <small>POPULAR COURSE</small>
              </div>

              <div className="course-details">
                <h3>{course.title}</h3>
                <p>👨‍🏫 {course.teacher}</p>
                <p>🎥 {course.lessons}</p>

                <div className="course-price">
                  <strong>{course.price}</strong>
                  <del>{course.oldPrice}</del>
                </div>

                <button className="enroll-btn">
                  View Course →
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* About */}
      <section className="about section" id="about">
        <div className="about-content">
          <span>WHY CHOOSE EDUPATH?</span>
          <h2>Everything You Need to Achieve Your Dreams</h2>
          <p>
            EduPath provides a complete online learning experience
            with expert guidance, structured courses and practice
            resources to help students achieve their goals.
          </p>

          <ul>
            <li>✓ Experienced faculty members</li>
            <li>✓ Recorded video lectures</li>
            <li>✓ Comprehensive study materials</li>
            <li>✓ Online mock tests and quizzes</li>
            <li>✓ Learn anytime, anywhere</li>
          </ul>
        </div>

        <div className="about-visual">
          <div className="about-emoji">🎓</div>
          <h3>Build Your Future With EduPath</h3>
          <p>Knowledge is the key to success.</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div>
          <a href="#home" className="logo">
            Edu<span>Path</span>
          </a>
          <p>Your learning journey starts with us.</p>
        </div>

        <p>© 2026 EduPath. All rights reserved.</p>
      </footer>

    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

// export default App;
