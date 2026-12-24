import { useId } from "react";
import { ArrowUpRight, Lock } from "lucide-react";
import { cn } from "@/lib/utils";
import { useReveal } from "@/lib/hooks/useReveal";
import { deriveCtaLabel } from "@/lib/cta";
import { PRIVATE_CASE_STUDY_NOTE } from "@/data/projects";

/**
 * Project card used on the homepage selected-work grid and the /projects
 * "Selected projects" grid.
 *
 * Design rules:
 * - Title and outcome are immediately scannable; proof points sit below.
 * - The title link is stretched over the card (one click target), while the
 *   repo link sits above it (z-10) so both remain independently clickable.
 * - Hover reveals an arrow, subtle elevation, and an accent border.
 * - Private sources are labelled: a demo-only private repo says so, and a
 *   private project with no public link renders the on-request note instead.
 *
 * Pure presentation: pulls data from props. No router coupling.
 */
export interface ProjectCardProps {
  title: string;
  category: string;
  outcome: string;
  role: string;
  proof: string[];
  tech: string[];
  /** Verified live/demo link. */
  href?: string;
  /** Public repository link (only when the repo is public). */
  repoHref?: string;
  /** Set when the source repo is private. */
  source?: "private";
  imageSrc?: string;
  imageAlt?: string;
  tier?: "featured" | "selected";
  className?: string;
}

export function ProjectCard({
  title,
  category,
  outcome,
  role,
  proof,
  tech,
  href,
  repoHref,
  source,
  imageSrc,
  imageAlt,
  tier = "selected",
  className,
}: ProjectCardProps) {
  const { ref, visible } = useReveal<HTMLElement>();
  const titleId = useId();
  const privateSource = source === "private";
  const featured = tier === "featured";
  const hasDemo = Boolean(href);
  const demoLabel = href ? deriveCtaLabel(href) : "";
  const noPublicLink = !href && !repoHref;

  return (
    <article
      ref={ref}
      aria-labelledby={titleId}
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-xl border border-border/60 bg-card/40",
        "transition-[box-shadow,border-color,background-color] duration-300 hover:border-primary/40 hover:bg-card",
        "hover-glow",
        visible ? "animate-reveal" : "opacity-0",
        className
      )}
    >
      <div
        className={cn(
          "relative overflow-hidden bg-muted/40",
          featured ? "h-44" : "h-36"
        )}
      >
        {imageSrc ? (
          <img
            src={imageSrc}
            alt={imageAlt ?? ""}
            width={1280}
            height={800}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          />
        ) : (
          <div className="relative flex h-full w-full items-center justify-center bg-gradient-to-br from-primary/15 to-primary/5">
            {privateSource ? (
              <Lock
                size={26}
                aria-hidden="true"
                className="text-primary/45"
              />
            ) : (
              <span className="font-mono text-[0.7rem] uppercase tracking-[0.22em] text-primary/80">
                {category}
              </span>
            )}
            <div
              className="pointer-events-none absolute inset-0 opacity-[0.05]"
              aria-hidden="true"
              style={{
                backgroundImage:
                  "radial-gradient(hsl(var(--foreground)) 1px, transparent 1px)",
                backgroundSize: "14px 14px",
              }}
            />
          </div>
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/85 via-background/15 to-transparent" />
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-start justify-between gap-3">
          <span className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-primary/80">
            {category}
          </span>
          {hasDemo && (
            <ArrowUpRight
              aria-hidden="true"
              className="text-muted-foreground transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
              size={16}
            />
          )}
        </div>

        <h3
          id={titleId}
          className={cn(
            "text-balance font-semibold leading-tight text-foreground transition-colors group-hover:text-primary",
            featured ? "text-xl" : "text-lg"
          )}
        >
          {href ? (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${title}: ${demoLabel}`}
              className="after:absolute after:inset-0 after:content-['']"
            >
              {title}
            </a>
          ) : (
            title
          )}
        </h3>

        <p className="text-sm leading-relaxed text-muted-foreground">{outcome}</p>

        <p className="text-xs leading-relaxed text-muted-foreground">
          <span className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-primary/80">
            Role
          </span>
          <span className="mx-1.5 text-border" aria-hidden="true">
            /
          </span>
          <span className="text-foreground/75">{role}</span>
        </p>

        <ul className="space-y-1.5">
          {proof.map((item) => (
            <li
              key={item}
              className="flex gap-2 text-xs leading-relaxed text-foreground/85"
            >
              <span
                aria-hidden="true"
                className="mt-1.5 inline-block h-1 w-1 flex-shrink-0 rounded-full bg-primary"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-col gap-2 pt-2">
          <ul className="flex flex-wrap gap-1.5">
            {tech.map((t) => (
              <li
                key={t}
                className="font-mono text-[0.7rem] text-muted-foreground/80"
              >
                {t}
              </li>
            ))}
          </ul>

          {(href || repoHref) && (
            <div className="relative z-10 flex flex-wrap items-center gap-x-3 gap-y-1.5">
              {href && (
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${title}: ${demoLabel}`}
                  className="inline-flex items-center gap-1 font-mono text-xs text-primary hover:underline"
                >
                  {demoLabel}
                  <ArrowUpRight size={12} aria-hidden="true" />
                </a>
              )}
              {repoHref && (
                <a
                  href={repoHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${title}: view source on GitHub`}
                  className="inline-flex items-center gap-1 font-mono text-xs text-muted-foreground hover:text-primary hover:underline"
                >
                  {deriveCtaLabel(repoHref)}
                  <ArrowUpRight size={12} aria-hidden="true" />
                </a>
              )}
            </div>
          )}

          {privateSource && hasDemo && (
            <p className="flex items-center gap-1.5 font-mono text-[0.65rem] uppercase tracking-[0.16em] text-muted-foreground/70">
              <Lock size={11} aria-hidden="true" />
              Private repo · demo only
            </p>
          )}
          {noPublicLink && (
            <p className="flex items-center gap-1.5 font-mono text-[0.65rem] uppercase tracking-[0.16em] text-muted-foreground/70">
              <Lock size={11} aria-hidden="true" />
              {PRIVATE_CASE_STUDY_NOTE}
            </p>
          )}
        </div>
      </div>
    </article>
  );
}
