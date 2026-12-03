import {
  Layers3,
  Laptop,
  Users,
  Languages,
  Bot,
} from "lucide-react";

import SectionTitle from "./SectionTitle.jsx";

import {
  technicalSkills,
  softSkills,
  languages,
} from "../data/projects.js";

import { useContent } from "../hooks/useContent.js";

function Skills() {
  const t = useContent();

  return (
    <section id="skills">

      <SectionTitle icon={Layers3}>
        {t.skills}
      </SectionTitle>

      <div className="skill-group">

        <h3 className="skill-heading">
          <Laptop size={20} />
          Technical Skills
        </h3>

        <div className="chips">
          {technicalSkills.map((skill) => (
            <span key={skill}>{skill}</span>
          ))}
        </div>

      </div>

      <div className="skill-group">

        <h3 className="skill-heading">
          <Users size={20} />
          Soft Skills
        </h3>

        <div className="chips">
          {softSkills.map((skill) => (
            <span key={skill}>{skill}</span>
          ))}
        </div>

      </div>
      <div className="skill-group">

        <h3 className="skill-heading">
          <Languages size={20} />
          Languages
        </h3>

        <div className="chips">
          {languages.map((language) => (
            <span key={language}>{language}</span>
          ))}
        </div>

      </div>

      <p className="learning">
  <Bot size={20} />
  {t.learning}: <b style={{ fontSize: "24px" }}>AI</b>
</p>

    </section>
  );
}
export default Skills;