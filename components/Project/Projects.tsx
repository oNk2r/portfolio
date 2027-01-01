import ProjectCard from "./ProjectCard";
import { Project } from "@/lib/data/project";
import SectionBadge from "@/components/ui/section-badge";

const Projects = () => {
  return (
    <section id="projects" className="w-full max-w-2xl mx-auto py-7 scroll-mt-8">
      <div className="mb-4">
        <SectionBadge>Featured Projects</SectionBadge>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {Project.map((p) => {
          return (
            <ProjectCard
              key={p.id}
              name={p.name}
              description={p.description}
              isActive={p.isActive}
              type={p.type}
              projectImage={p.projectImage}
              stack={p.stack}
              link={p.link}
              github={p.github}
              slug={p.slug}
            />
          );
        })}
      </div>
    </section>
  );
};

export default Projects;
