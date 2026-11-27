import React from "react";

function Projects() {
  const projects = [
    {
      title: "Book App Store",
      description:
        "A full-stack book management application that allows users to add, view, edit and delete books. Includes book details such as title, author, genre and price.",
      technologies: ["React.js", "Node.js", "Express.js", "MongoDB"],
      github: "https://github.com/Menaka-anvi/book-management-system",
      LiveDemo: "https://book-management-system-ssm12.vercel.app/",
    },
    {
      title: "Social Media Application",
      description:
        "A social media application with user authentication, profile management and Two-Factor Authentication using QR code setup and OTP verification.",
      technologies: ["React.js", "Node.js", "Express.js", "MongoDB"],
      github: "https://github.com/Menaka-anvi/social-media-app",
      LiveDemo: "https://social-media-app-frontend-ssm12.vercel.app/",
    },
    {
      title: "E-commerce Shopping Cart",
      description:
        "An online shopping application that allows users to browse products and manage their shopping cart.",
      technologies: ["React.js", "Django", "Python", "REST API"],
      github: "https://github.com/Menaka-anvi/majorproject1",
      LiveDemo: "https://majorproject1-rfx4.vercel.app/",
    },
    {
      title: "React News App",
      description:
        "A React-based news application that displays news articles and helps users explore the latest updates.",
      technologies: ["React.js", "JavaScript", "HTML", "CSS", "API"],
      github: "https://github.com/Menaka-anvi/react-news-app",
      LiveDemo: "https://react-news-app-amber.vercel.app/",
    },
  ];

  return (
    <section className="projects" id="projects">
      <div className="projects-container">
        <p className="section-subtitle">MY RECENT WORK</p>
        <h2>
          My <span>Projects</span>
        </h2>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div className="project-card" key={index}>
              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <div className="project-technologies">
                {project.technologies.map((tech, techIndex) => (
                  <span key={techIndex}>{tech}</span>
                ))}
              </div>

              <a href={project.github} className="project-link">
                GitHub Code →
              </a>

              <a href={project.LiveDemo} className="project-link">
                Live Demo →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
