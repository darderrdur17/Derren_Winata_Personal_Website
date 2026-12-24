import { ArrowUpRight } from "lucide-react";
import PageShell from "@/components/PageShell";
import { Container } from "@/components/sections/Container";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { ProjectStory } from "@/components/sections/ProjectStory";
import { useDocumentMeta } from "@/lib/hooks/useDocumentMeta";
import { routeMeta } from "@/lib/site";
import { featuredProjects, selectedProjects } from "@/data/projects";
import { approachFor, problemFor } from "@/lib/projectDeepContent";
import { projectsItemList } from "@/lib/structuredData";

/**
 * The case-study page: the three featured projects in ranked order as full
 * stories, then the selected projects as cards. Per-project narrative copy
 * (problem / approach) lives in `@/lib/projectDeepContent` rather than inline
 * here, so it sits beside the other project data and can be covered by a test.
 */
const ProjectsPage = () => {
  useDocumentMeta({
    ...routeMeta("/projects"),
    path: "/projects",
    jsonLd: projectsItemList(),
  });

  return (
    <PageShell>
      <section className="relative pt-28 pb-8 sm:pt-36 sm:pb-12">
        <Container>
          <SectionHeader
            as="h1"
            eyebrow="Projects"
            title="Selected work, in depth."
            lede="Three featured builds in ranked order, then the selected work that backs them up: problem, approach, and proof for each."
          />
        </Container>
      </section>

      <div>
        {featuredProjects.map((p, idx) => (
          <ProjectStory
            key={p.title}
            eyebrow={`Featured ${String(idx + 1).padStart(2, "0")} · ${p.category}`}
            title={p.title}
            context={p.summary}
            problem={problemFor(p.title)}
            approach={approachFor(p.title)}
            proof={p.proof}
            insight={p.insight}
            role={p.role}
            tech={p.tech}
            href={p.href}
            repoHref={p.repoHref}
            source={p.source}
            imageSrc={p.imageSrc}
            imageAlt={p.imageAlt}
          />
        ))}
      </div>

      <section aria-label="Selected projects" className="relative pb-16">
        <Container>
          <div className="flex items-center gap-3">
            <h2 className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-primary">
              Selected projects
            </h2>
            <span className="hairline flex-1" aria-hidden="true" />
          </div>

          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {selectedProjects.map((p) => (
              <li key={p.title}>
                <ProjectCard
                  title={p.title}
                  category={p.category}
                  outcome={p.outcome}
                  role={p.role}
                  proof={p.proof}
                  tech={p.tech}
                  href={p.href}
                  repoHref={p.repoHref}
                  source={p.source}
                  imageSrc={p.imageSrc}
                  imageAlt={p.imageAlt}
                  tier="selected"
                />
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="relative pb-24">
        <Container>
          <div className="surface-elevated flex flex-col items-center gap-3 rounded-2xl p-8 text-center sm:p-10">
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-primary">
              More on GitHub
            </p>
            <p className="max-w-xl text-pretty text-sm text-muted-foreground sm:text-base">
              Smaller experiments, forks, and tooling live on GitHub. The
              repos below are the curated set; everything else is fair game.
            </p>
            <a
              href="https://github.com/darderrdur17"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 font-mono text-sm text-primary hover:underline"
            >
              github.com/darderrdur17
              <ArrowUpRight
                size={14}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </div>
        </Container>
      </section>
    </PageShell>
  );
};

export default ProjectsPage;
