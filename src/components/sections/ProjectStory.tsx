import type { LucideIcon } from "lucide-react";
import { Search, Hammer, Sparkles, ArrowUpRight, Lock } from "lucide-react";
import { cn } from "@/lib/utils";
import { useReveal } from "@/lib/hooks/useReveal";
import { deriveCtaLabel } from "@/lib/cta";
import { Container } from "@/components/sections/Container";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { PRIVATE_CASE_STUDY_NOTE } from "@/data/projects";

/**
 * "Problem -> Approach -> Proof" project story block.
 *
 * Used for the three featured projects on the /projects page. Three columns,
 * each driven by data, each labelled. `proof` powers the short bullet list
 * under the proof column; `tech` is shown as a footer strip so the stack stays
 * connected to the work. Demo and public repo links are rendered separately,
 * and a private source is labelled rather than linked.
 */
export interface ProjectStoryProps {
  eyebrow: string;
  title: string;
  context: string;
  problem: string;
  approach: string;
  proof: string[];
  insight: string;
  role: string;
  tech: string[];
  /** Verified live/demo link. */
  href?: string;
  /** Public repository link (only when the repo is public). */
  repoHref?: string;
  ctaLabel?: string;
  /** Set when the source repo is private, so the CTA area can say so. */
  source?: "private";
  /** Screenshot of the live product, when one exists. */
  imageSrc?: string;
  imageAlt?: string;
  className?: string;
}

interface ColumnProps {
  icon: LucideIcon;
  label: string;
  body: string;
  className?: string;
}

function Column({ icon: Icon, label, body, className }: ColumnProps) {
  return (
    <div className={cn("flex flex-col gap-3", className)}>
      <div className="flex items-center gap-2 font-mono text-[0.7rem] uppercase tracking-[0.18em] text-primary">
        <Icon size={14} aria-hidden="true" className="text-primary" />
        {label}
      </div>
      <p className="text-pretty text-sm leading-relaxed text-foreground/90 sm:text-base">
        {body}
      </p>
    </div>
  );
}

export function ProjectStory({
  eyebrow,
  title,
  context,
  problem,
  approach,
  proof,
  insight,
  role,
  tech,
  href,
  repoHref,
  ctaLabel,
  source,
  imageSrc,
  imageAlt,
  className,
}: ProjectStoryProps) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  const hasDemo = Boolean(href);
  const hasPublicLink = Boolean(href || repoHref);

  return (
    <section
      aria-label={`Project story: ${title}`}
      className={cn("relative py-20 sm:py-24", className)}
    >
      <Container>
        <SectionHeader eyebrow={eyebrow} title={title} lede={context} />

        <p className="mt-5 text-xs leading-relaxed text-muted-foreground">
          <span className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-primary/80">
            Role
          </span>
          <span className="mx-1.5 text-border" aria-hidden="true">
            /
          </span>
          <span className="text-foreground/75">{role}</span>
        </p>

        {imageSrc && (
          <figure className="mt-8 max-w-2xl overflow-hidden rounded-xl border border-border/60 bg-muted/40">
            <img
              src={imageSrc}
              alt={imageAlt ?? ""}
              width={1280}
              height={800}
              loading="lazy"
              decoding="async"
              className="aspect-[16/10] w-full object-cover object-top"
            />
          </figure>
        )}

        <div
          ref={ref}
          className={cn(
            "mt-10 grid gap-10 lg:grid-cols-3 lg:gap-8",
            visible ? "animate-reveal" : "opacity-0"
          )}
        >
          <Column icon={Search} label="Problem" body={problem} />
          <Column icon={Hammer} label="Approach" body={approach} />
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2 font-mono text-[0.7rem] uppercase tracking-[0.18em] text-primary">
              <Sparkles size={14} aria-hidden="true" className="text-primary" />
              Proof points
            </div>
            <ul className="space-y-2">
              {proof.map((o) => (
                <li
                  key={o}
                  className="flex gap-2 text-sm leading-relaxed text-foreground/90 sm:text-base"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 inline-block h-1 w-1 flex-shrink-0 rounded-full bg-primary"
                  />
                  <span>{o}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 rounded-2xl border border-primary/30 bg-primary/[0.06] p-6 sm:flex-row sm:items-start sm:gap-6 sm:p-8">
          <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-primary/15 font-mono text-sm text-primary">
            ★
          </div>
          <div>
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-primary">
              Insight
            </p>
            <p className="mt-2 max-w-3xl text-pretty text-base leading-relaxed text-foreground sm:text-lg">
              {insight}
            </p>
          </div>
        </div>

        <ul className="mt-6 flex flex-wrap gap-2 text-[0.7rem] text-muted-foreground">
          {tech.map((t) => (
            <li
              key={t}
              className="rounded-full border border-border/60 bg-card/40 px-2.5 py-1 font-mono"
            >
              {t}
            </li>
          ))}
        </ul>

        {(hasPublicLink || source === "private") && (
          <div className="mt-6 flex flex-wrap items-center gap-3">
            {href && (
              <a
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="group inline-flex items-center gap-2 font-mono text-sm text-primary hover:underline"
              >
                {ctaLabel ?? deriveCtaLabel(href)}
                <ArrowUpRight
                  size={14}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            )}
            {repoHref && (
              <a
                href={repoHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 font-mono text-sm text-muted-foreground hover:text-primary hover:underline"
              >
                {deriveCtaLabel(repoHref)}
                <ArrowUpRight
                  size={14}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            )}
            {source === "private" && hasDemo && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border/60 bg-card/40 px-2.5 py-1 font-mono text-[0.65rem] uppercase tracking-[0.16em] text-muted-foreground">
                <Lock size={11} aria-hidden="true" />
                Private repo · demo only
              </span>
            )}
            {source === "private" && !hasPublicLink && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border/60 bg-card/40 px-2.5 py-1 font-mono text-[0.65rem] uppercase tracking-[0.16em] text-muted-foreground">
                <Lock size={11} aria-hidden="true" />
                {PRIVATE_CASE_STUDY_NOTE}
              </span>
            )}
          </div>
        )}
      </Container>
    </section>
  );
}
