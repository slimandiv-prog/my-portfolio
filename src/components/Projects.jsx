import {FolderKanban, ArrowUpRight } from "lucide-react";
import SectionTitle from "./SectionTitle.jsx";
import ProjectCard from "./ProjectCard.jsx";
import { projects } from "../data/projects.js";
import { useContent } from "../hooks/useContent.js";

function Projects() {
  const t = useContent();
  return (
    <section className="wrap section" id="projects">
      <div className="row">
        <SectionTitle icon={FolderKanban}>{t.projects}</SectionTitle>
      </div>
      <div className="project-grid">
        {projects.map((p) => (
          <ProjectCard key={p.name} project={p} />
        ))}
      </div>
    </section>
  );
}
export default Projects;