
import "./Contact.css";

function Contact() {
  return (
    <section className="content-section contact-page">
      <div className="section-heading">
        <p className="eyebrow">WE’RE HERE TO HELP</p>
        <h1>Contact Us</h1>
        <p className="section-intro">
          Have a question about our menu or need help with an order? Reach out
          to Tasty Burger.
        </p>
      </div>

      <div className="contact-card">
        <div className="contact-item">
          <span className="contact-icon" aria-hidden="true">📍</span>
          <div>
            <h2>Visit Us</h2>
            <p>Bun-Ot,Bacon, Sorsogon</p>
          </div>
        </div>

        <div className="contact-item">
          <span className="contact-icon" aria-hidden="true">📞</span>
          <div>
            <h2>Call Us</h2>
            <a href="tel:09307378707">09945127547</a>
          </div>
        </div>

        <div className="contact-item">
          <span className="contact-icon" aria-hidden="true">✉️</span>
          <div>
            <h2>Email Us</h2>
            <a href="mailto:libanneishamae@gmail.com">
              libanneishamae@gmail.com
            </a>
          </div>
        </div>

        <div className="contact-item">
          <span className="contact-icon" aria-hidden="true">🕒</span>
          <div>
            <h2>Business Hours</h2>
            <p>Open 24 hours</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
