const skillCategories = [
  {
    id: "frontend",
    title: "Frontend Development",
    skills: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "TypeScript",
      "React.js",
      "Tailwind CSS",
      "Three.js",
    ],
  },
  {
    id: "backend",
    title: "Backend Development",
    skills: ["Node.js", "Express.js", "REST APIs"],
  },
  {
    id: "database",
    title: "Database",
    skills: ["MongoDB", "MySQL", "Redis (Caching)"],
  },
  {
    id: "languages",
    title: "Programming Languages",
    skills: ["Java", "JavaScript", "TypeScript"],
  },
  {
    id: "devops",
    title: "DevOps & Developer Tools",
    skills: ["Docker", "Git", "GitHub", "Postman", "Nginx"],
  },
];

// Child component receiving props
const SkillCategoryCard = ({ title, skills }) => {
  return (
    <div className="skill-category">
      <h2>{title}</h2>
      <ul>
        {skills.map((skill, index) => (
          <li key={index}>{skill}</li>
        ))}
      </ul>
    </div>
  );
};

// Parent component using useState for interactivity and passing props
const SkillsList = ({ categories }) => {
  const [selectedCategory, setSelectedCategory] = React.useState("all");

  const visibleCategories =
    selectedCategory === "all"
      ? categories
      : categories.filter((group) => group.id === selectedCategory);

  return (
    <div id="skills-container">
      <div className="skill-filters">
        <button
          type="button"
          onClick={() => setSelectedCategory("all")}
          aria-pressed={selectedCategory === "all"}
        >
          All
        </button>
        {categories.map((group) => (
          <button
            key={group.id}
            type="button"
            onClick={() => setSelectedCategory(group.id)}
            aria-pressed={selectedCategory === group.id}
          >
            {group.title}
          </button>
        ))}
      </div>

      <div className="skill-categories-grid">
        {visibleCategories.map((group) => (
          <SkillCategoryCard
            key={group.id}
            title={group.title}
            skills={group.skills}
          />
        ))}
      </div>
    </div>
  );
};

ReactDOM.createRoot(document.getElementById("skills-root")).render(
  <SkillsList categories={skillCategories} />
);

// const SkillsList = () => {
//   const frontend_skills = [
//     "HTML5",
//     "CSS3",
//     "JavaScript",
//     "TypeScript",
//     "React.js",
//     "Tailwind CSS",
//     "Three.js",
//   ];
//   const backend_skills = ["Node.js", "Express.js", "REST APIs"];
//   const database_skills = ["MongoDB", "MySQL", "Redis (Caching)"];
//   const programming_languages = ["Java", "JavaScript", "TypeScript"];
//   const devops_tools = ["Docker", "Git", "GitHub", "Postman", "Nginx"];

//   return (
//     <div id="skills-container">
//       <div className="skill-category">
//         <h2>Frontend Development</h2>
//         <ul>
//           {frontend_skills.map((skill, index) => (
//             <li key={index}>{skill}</li>
//           ))}
//         </ul>
//       </div>

//       <div className="skill-category">
//         <h2>Backend Development</h2>
//         <ul>
//           {backend_skills.map((skill, index) => (
//             <li key={index}>{skill}</li>
//           ))}
//         </ul>
//       </div>

//       <div className="skill-category">
//         <h2>Database</h2>
//         <ul>
//           {database_skills.map((skill, index) => (
//             <li key={index}>{skill}</li>
//           ))}
//         </ul>
//       </div>

//       <div className="skill-category">
//         <h2>Programming Languages</h2>
//         <ul>
//           {programming_languages.map((skill, index) => (
//             <li key={index}>{skill}</li>
//           ))}
//         </ul>
//       </div>

//       <div className="skill-category">
//         <h2>DevOps & Developer Tools</h2>
//         <ul>
//           {devops_tools.map((skill, index) => (
//             <li key={index}>{skill}</li>
//           ))}
//         </ul>
//       </div>
//     </div>
//   );
// };

// ReactDOM.createRoot(document.getElementById("skills-root")).render(
//   <SkillsList />,
// );
