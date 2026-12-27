import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Container } from "@/components/sections/Container";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { ProjectSpotlight } from "@/components/sections/ProjectSpotlight";
import { featuredProjects, selectedProjects } from "@/data/projects";
import { approachFor, problemFor } from "@/lib/projectDeepContent";
import { siteConfig } from "@/lib/site";

/**
 * 02 - Selected Work.
 *
 * Three featured projects in ranked order (the lead as a spotlight, the next
 * two as cards), then the selected projects. The deep Problem -> Approach ->
 * Proof storytelling for the featured three lives on /projects so the homepage
 * rhythm stays scannable.
 *
 * Which projects appear here is an editorial choice defined by `tier` in
 * `@/data/projects`; `projects.test.ts` proves the tier counts and ordering.
 */
export function HomeSelectedWork() {
  const [lead, ...otherFeatured] = featuredProjects;
  const selected = selectedProjects;

  return (
    <section
      id="selected-work"
      aria-label="Selected work"
      className="relative scroll-mt-24 py-20 sm:py-24"
    >
      <Container>
        <SectionHeader
          eyebrow="02 · Selected work"
          title="Proof of work, not a checklist."
          lede="Three featured builds, ranked, then the selected work that backs them up. Every claim below traces to a README, a test run, or a live product."
        />

        <div className="mt-12">
          <ProjectSpotlight
            title={lead.title}
            category={lead.category}
            outcome={lead.outcome}
            role={lead.role}
            metric="Featured 01"
            href={lead.href}
            repoHref={lead.repoHref}
            source={lead.source}
            imageSrc={lead.imageSrc}
            imageAlt={lead.imageAlt}
            problem={problemFor(lead.title)}
            approach={approachFor(lead.title)}
            proof={lead.proof}
            insight={lead.insight}
            tech={lead.tech}
          />
        </div>

        <ul className="mt-6 grid gap-4 md:grid-cols-2">
          {otherFeatured.map((p) => (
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
                tier="featured"
              />
            </li>
          ))}
        </ul>

        <div className="mt-14 flex items-center gap-3">
          <h3 className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-primary">
            Selected projects
          </h3>
          <span className="hairline flex-1" aria-hidden="true" />
        </div>

        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {selected.map((p) => (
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

        <div className="mt-10 flex flex-wrap items-center justify-between gap-3">
          <Link
            to="/projects"
            className="group inline-flex items-center gap-2 font-mono text-sm text-primary hover:underline"
          >
            Read the full case studies
            <ArrowRight
              size={14}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-0.5"
            />
          </Link>
          <a
            href={siteConfig.social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 font-mono text-sm text-muted-foreground hover:text-primary"
          >
            {siteConfig.social.github.replace("https://", "")}
            <ArrowRight
              size={14}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-0.5"
            />
          </a>
        </div>
      </Container>
    </section>
  );
}
