import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { useContent } from "../hooks/useContent.js";

export default function ProjectCard({ project }) {
  const t = useContent();

  return (
    <article className="project-card">
      <div className="project-art">
        <img
          src={project.image}
          alt={project.name}
        />
      </div>

      <div className="project-body">
        <h3>{project.name}</h3>

        <p className="muted">{project.description}</p>

        <div className="chips">
          {project.tech.map((x) => (
            <span key={x}>{x}</span>
          ))}
        </div>

        <div className="actions">
          <a
            className="btn orange small"
            href={project.url}
            target="_blank"
            rel="noreferrer"
          >
            {t.liveDemo}
            <ExternalLink size={16} />
          </a>

          <a
            className="btn outline small"
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
          >
            <FaGithub />
            {t.github}
          </a>
        </div>
      </div>
    </article>
  );
}