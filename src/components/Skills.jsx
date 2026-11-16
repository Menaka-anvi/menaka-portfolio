import React from "react";

function Skills() {
  const skillCategories = [
    {
      title: "Frontend Development",
      skills: ["HTML", "CSS", "JavaScript", "React.js", "Bootstrap"],
    },
    {
      title: "Backend Development",
      skills: ["Python", "Django", "Node.js", "Express.js"],
    },
    {
      title: "Database",
      skills: ["MongoDB", "MySQL"],
    },
    {
      title: "Tools & Technologies",
      skills: ["Git", "GitHub", "REST APIs", "VS Code"],
    },
  ];

  return (
    <section className="skills" id="skills">
      <div className="skills-container">
        <p className="section-subtitle">MY TECHNICAL EXPERTISE</p>
        <h2>
          My <span>Skills</span>
        </h2>

        <div className="skills-grid">
          {skillCategories.map((category, index) => (
            <div className="skill-card" key={index}>
              <h3>{category.title}</h3>

              <div className="skill-list">
                {category.skills.map((skill, skillIndex) => (
                  <span className="skill-item" key={skillIndex}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
