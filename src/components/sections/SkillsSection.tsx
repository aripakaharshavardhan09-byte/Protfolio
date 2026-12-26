import { LayoutContainer } from "@/components/ui/LayoutContainer";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SkillCard } from "@/components/ui/SkillCard";
import { portfolio } from "@/lib/portfolio";

export function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="py-[72px] lg:py-[96px]"
    >
      <LayoutContainer>
        <SectionHeading
          id="skills-heading"
          title="Technical Skills"
          description="Core languages, frameworks, databases, AI/ML fundamentals, and developer tools."
          className="mb-12"
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {portfolio.skills.map((group) => (
            <SkillCard key={group.category} group={group} />
          ))}
        </div>
      </LayoutContainer>
    </section>
  );
}
