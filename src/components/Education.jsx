import { useState } from "react";

import {
  GraduationCap,
  Award,
  Calendar,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

import SectionTitle from "./SectionTitle.jsx";
import { useContent } from "../hooks/useContent.js";

function Education() {
  const t = useContent();
  const [showAll, setShowAll] = useState(false);

  const visibleCertifications = showAll
    ? t.certifications
    : t.certifications.slice(0, 4);

  return (
    <section id="education" className="education">
      <SectionTitle icon={GraduationCap}>{t.educationTitle}</SectionTitle>

      <div className="education-content-grid">
        <div className="education-column">
          {t.educationItems.map((item, index) => (
            <div className="education-item" key={index}>
              <h3>{item.title}</h3>
              <p>{item.institution}</p>
              <span className="education-year">
                <Calendar size={14} />
                {item.year}
              </span>
            </div>
          ))}
        </div>

        <div className="certifications">
          <h3 className="certifications-title">
            <Award size={20} />
            {t.certificationsTitle}
          </h3>

          <div className="certification-list">
            {visibleCertifications.map((item, index) => (
              <div className="certification-item" key={index}>
                <h4>{item.title}</h4>
                <p>{item.institution}</p>
                <span className="education-year">
                  <Calendar size={14} />
                  {item.year}
                </span>
              </div>
            ))}
          </div>

          {t.certifications.length > 4 && (
            <button
              className="see-more-btn"
              onClick={() => setShowAll(!showAll)}
              type="button"
            >
              {showAll ? t.seeLess : t.seeMore}
              {showAll ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

export default Education;