import React from "react";

function Home() {
  return (
    <section className="home" id="home">
      <div className="home-content">
        <p className="welcome-text">WELCOME TO MY PORTFOLIO</p>

        <h1>
          Hi, I'm <span>Menaka S.</span>
        </h1>

        <h2>Aspiring Full Stack Developer</h2>

        <p className="home-description">
          I am an M.Sc. Computer Science graduate passionate about building
          modern, responsive and user-friendly web applications.
        </p>

        <div className="home-buttons">
          <a href="#projects" className="btn-primary">
            View My Projects
          </a>

          <a href="#contact" className="btn-secondary">
            Contact Me
          </a>

          <a href="/Menaka_Resume.pdf" className="btn-primary" download>
            Download Resume
          </a>
        </div>
      </div>
    </section>
  );
}

export default Home;
