function Contact() {
  return (
    <section className="content-section contact-layout">
      <div className="section-heading">
        <p className="eyebrow">Contact</p>
        <h1>Need help with student registration?</h1>
        <p>
          Reach the academic office for registration questions, enrollment
          updates, or student record support.
        </p>
      </div>

      <div className="contact-grid">
        <article className="contact-card">
          <h2>Email</h2>
          <p>student.support@example.edu</p>
        </article>
        <article className="contact-card">
          <h2>Phone</h2>
          <p>+91 98765 43210</p>
        </article>
        <article className="contact-card">
          <h2>Office</h2>
          <p>Administration Block, Room 204</p>
        </article>
      </div>
    </section>
  );
}

export default Contact;
