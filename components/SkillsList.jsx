import React from "react";

const SkillsList = () => {
  const frontend_skills = [
    "HTML5",
    "CSS3",
    "JavaScript",
    "TypeScript",
    "React.js",
    "Tailwind CSS",
    "Three.js",
  ];
  const backend_skills = ["Node.js", "Express.js", "REST APIs"];
  const database_skills = ["MongoDB", "MySQL", "Redis (Caching)"];
  const programming_languages = ["Java", "JavaScript", "TypeScript"];
  const devops_tools = ["Docker", "Git", "GitHub", "Postman", "Nginx"];
  return (

          <div id="skills-container">
            <div className="skill-category">
              <h2>Frontend Development</h2>
              <ul>
                {frontend_skills.map((skill, index) => {
                  return <li key={index}> {skill}</li>;
                })}
              </ul>
            </div>

            <div className="skill-category">
              <h2>Backend Development</h2>
              <ul>
                {backend_skills.map((skill, index) => {
                  return <li key={index}> {skill}</li>;
                })}
              </ul>
            </div>

            <div className="skill-category">
              <h2>Database</h2>
              <ul>
                {database_skills.map((skill, index) => {
                  return <li key={index}> {skill}</li>;
                })}
              </ul>
            </div>

            <div className="skill-category">
              <h2>Programming Languages</h2>
              <ul>
                {programming_languages.map((skill, index) => {
                  return <li key={index}> {skill}</li>;
                })}
              </ul>
            </div>

            <div className="skill-category">
              <h2>DevOps & Developer Tools</h2>
              <ul>
                {devops_tools.map((skill, index) => {
                  return <li key={index}> {skill}</li>;
                })}
              </ul>
            </div>
          </div>

  );
};

export default SkillsList;
