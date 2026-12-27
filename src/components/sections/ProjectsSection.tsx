import { LayoutContainer } from "@/components/ui/LayoutContainer";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { SectionBackdrop } from "@/components/ui/SectionBackdrop";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getFeaturedProject, getSecondaryProjects, portfolio } from "@/lib/portfolio";

export function ProjectsSection() {
  const featured = getFeaturedProject();
  const secondary = getSecondaryProjects();

  if (portfolio.projects.length === 0) return null;

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative scroll-mt-24 overflow-x-clip py-16 sm:py-20 lg:py-24"
    >
      <SectionBackdrop variant="projects" />
      <LayoutContainer>
        <SectionHeading
          id="projects-heading"
          title="Selected Projects"
          description="Applied work across AI-powered 3D systems, document intelligence, full-stack platforms, and real-time multiplayer games."
          className="mb-12"
        />

        <div className="space-y-8">
          {featured && <ProjectCard project={featured} featured />}

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
            {secondary.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </LayoutContainer>
    </section>
  );
}
