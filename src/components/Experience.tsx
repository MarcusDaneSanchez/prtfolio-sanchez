const experienceItems = [
  {
    period: "INTERNSHIP",
    title: "UI/UX Intern",
    company: "FYB Technologies Inc.",
    type: "Design & Product",
  },
  {
    period: "PROFESSIONAL EXPERIENCE",
    title: "Graphic Designer",
    company: "Active Chase",
    type: "Visual Design",
  },
  {
    period: "SCHOOL ORGANIZATION",
    title: "UI/UX Development Lead",
    company: "Good Developer Group on Campus – NU Baliwag",
    type: "Design & Development",
  },
];

const Experience = () => {
  return (
    <section className="experience-section" id="experience">
      <header className="experience-intro">
        <p className="subtitle">PRACTICAL EXPERIENCE</p>
        <h2 className="title">EXPERIENCE</h2>
        <p className="experience-summary">Work across product design, visual communication, and campus technology leadership.</p>
      </header>
      <div className="experience-list">
        {experienceItems.map((item, index) => (
          <article className="experience-entry" key={item.company}>
            <span className="experience-index">0{index + 1}</span>
            <div className="experience-details">
              <p className="experience-period">{item.period}</p>
              <h3>{item.title}</h3>
              <p className="experience-company">{item.company}</p>
            </div>
            <p className="experience-type">{item.type}</p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Experience;
