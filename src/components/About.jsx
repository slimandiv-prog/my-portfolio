import { GraduationCap, MapPin, Target, UserRound } from "lucide-react";
import SectionTitle from "./SectionTitle.jsx";
import { useContent } from "../hooks/useContent.js";
 function About() {
  const t = useContent();
  return (
    <section id="about">
      <SectionTitle icon={UserRound}>{t.about}</SectionTitle>
      <p className="muted">{t.aboutText}</p>
      <ul className="facts">
        
    
        <li>
          <Target />
          {t.goal}
        </li>
      </ul>
    </section>
  );
}
export default About;