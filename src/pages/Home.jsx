import { Link } from "react-router-dom";

function Home({ totalStudents }) {
  return (
    <section className="home-page">
      <div className="welcome-banner">
        <div>
          <p className="eyebrow">Welcome to your campus desk</p>
          <h1>Manage student registrations in one simple portal.</h1>
          <p className="banner-text">
            Register students, review saved records, and keep academic details
            organized from a clean responsive interface.
          </p>
          <div className="banner-actions">
            <Link className="primary-button" to="/register">
              Register Student
            </Link>
            <Link className="secondary-button" to="/students">
              View Students
            </Link>
          </div>
        </div>
        <div className="banner-stat" aria-label="Total registered students">
          <span>{totalStudents}</span>
          <p>Registered Students</p>
        </div>
      </div>

      <div className="feature-grid">
        <article className="feature-card">
          <h2>Fast Entry</h2>
          <p>Add student name, enrollment number, branch, and semester quickly.</p>
        </article>
        <article className="feature-card">
          <h2>Live Records</h2>
          <p>Submitted students appear immediately on the Student List page.</p>
        </article>
        <article className="feature-card">
          <h2>Responsive Layout</h2>
          <p>Use the portal comfortably on desktops, tablets, and phones.</p>
        </article>
      </div>
    </section>
  );
}

export default Home;
