
import {
  BriefcaseBusiness,
  Calendar,
  MapPin,
} from "lucide-react";

import SectionTitle from "./SectionTitle.jsx";
import { useContent } from "../hooks/useContent.js";

export default function Experience() {
  const t = useContent();

  return (
    <section id="experience" className="experience">

      <SectionTitle icon={BriefcaseBusiness}>
        {t.experience}
      </SectionTitle>

      <div className="experience-list">

        {t.experienceItems.map((item, index) => (
          <div className="experience-item" key={index}>

            <h3>{item.title}</h3>

            <p className="experience-company">
              {item.company}
            </p>

            <p className="experience-location">
              {item.location}
            </p>

            <span className="experience-year">
              <Calendar size={14} />
              {item.year}
            </span>

          </div>
        ))}

      </div>

    </section>
  );
}
