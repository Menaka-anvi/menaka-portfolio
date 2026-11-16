import React from "react";

function About() {
  return (
    <section className="about" id="about">
      <div className="about-container">
        <p className="section-subtitle">GET TO KNOW ME</p>

        <h2>
          About <span>Me</span>
        </h2>

        <p className="about-description">
          I am a passionate Full Stack Developer and M.Sc. Computer Science
          graduate. I enjoy developing responsive web applications and creating
          user-friendly digital experiences.
        </p>

        <p className="about-description">
          I have practical experience working with React.js, JavaScript, Python,
          Django, Node.js, Express.js and MongoDB. I am continuously improving
          my technical skills by building real-world projects.
        </p>

        <div className="education">
          <h3>Education</h3>
          <h4>M.Sc. Computer Science</h4>
          <p>Sri Ramakrishna College of Arts & Science</p>
          <p>Graduation Year: 2026 | CGPA: 8.05</p>
        </div>
      </div>
    </section>
  );
}

export default About;
