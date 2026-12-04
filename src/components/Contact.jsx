import React from "react";

function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="contact-container">
        <p className="section-subtitle">GET IN TOUCH</p>

        <h2>
          Contact <span>Me</span>
        </h2>

        <p className="contact-description">
          I am currently looking for opportunities as a Full Stack Developer.
          Feel free to contact me for job opportunities or collaboration.
        </p>

        <div className="contact-details">
          <p>
            <strong>Email:</strong>{" "}
            <a href="mailto:menakasubramainan12@gmail.com">
              menakasubramainan12@gmail.com
            </a>
          </p>

          <p>
            <strong>LinkedIn:</strong>{" "}
            <a
              href="https://www.linkedin.com/in/menaka-subramanian-0650bb236/"
              target="_blank"
              rel="noreferrer"
            >
              Visit My LinkedIn
            </a>
          </p>

          <p>
            <strong>GitHub:</strong>{" "}
            <a
              href="https://github.com/Menaka-anvi"
              target="_blank"
              rel="noreferrer"
            >
              Visit My GitHub
            </a>
          </p>
        </div>

        <a
          href="https://mail.google.com/mail/?view=cm&fs=1&to=menakasubramanian12@gmail.com"
          className="btn-primary"
        >
          menakasubramanian12@gmail.com
        </a>
      </div>
    </section>
  );
}

export default Contact;
