import type { ReactNode } from "react";
import { ArrowUpRight, Search, Hammer, Sparkles, Lock } from "lucide-react";
import { cn } from "@/lib/utils";
import { useReveal } from "@/lib/hooks/useReveal";
import { deriveCtaLabel } from "@/lib/cta";

/**
 * A 2-column "spotlight" card for the homepage's top-ranked featured project.
 *
 * Left: a screenshot (or a coloured panel if none), category + metric.
 * Right: title, one-line outcome, role, the three P-A-Proof columns, insight,
 * tech row, and links. Demo and public repo links are rendered separately so
 * a private repo is never linked.
 */
export interface ProjectSpotlightProps {
  title: string;
  category: string;
  outcome: string;
  role: string;
  metric?: string;
  imageSrc?: string;
  imageAlt?: string;
  problem: string;
  approach: string;
  proof: string[];
  insight: string;
  tech: string[];
  /** Verified live/demo link. */
  href?: string;
  /** Public repository link (only when the repo is public). */
  repoHref?: string;
  /** Set when the source repo is private. */
  source?: "private";
  ctaLabel?: string;
  className?: string;
}

export function ProjectSpotlight({
  title,
  category,
  outcome,
  role,
  metric,
  imageSrc,
  imageAlt,
  problem,
  approach,
  proof,
  insight,
  tech,
  href,
  repoHref,
  source,
  ctaLabel = "Visit live site",
  className,
}: ProjectSpotlightProps) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  const hasDemo = Boolean(href);
  const demoLabel = href ? ctaLabel : "";
  const visualClass =
    "group relative flex h-48 overflow-hidden bg-muted/40 md:h-auto";

  return (
    <div
      ref={ref}
      className={cn(
        "surface-elevated group grid gap-0 overflow-hidden rounded-2xl md:grid-cols-[5fr_7fr]",
        visible ? "animate-reveal" : "opacity-0",
        className
      )}
    >
      {/* ----- Visual panel ----- */}
      {href ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={visualClass}
          aria-label={`${title}: ${demoLabel}`}
        >
          <Visual imageSrc={imageSrc} imageAlt={imageAlt} category={category} metric={metric} />
        </a>
      ) : (
        <div className={visualClass}>
          <Visual imageSrc={imageSrc} imageAlt={imageAlt} category={category} metric={metric} />
        </div>
      )}

      {/* ----- Body ----- */}
      <div className="flex flex-col gap-5 p-6 sm:p-8">
        <div className="flex items-baseline justify-between gap-3">
          <p className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-primary">
            Featured
          </p>
          <span className="hairline flex-1" aria-hidden="true" />
          {hasDemo && (
            <ArrowUpRight
              size={16}
              aria-hidden="true"
              className="text-muted-foreground transition-transform duration-300 group-hover:text-primary"
            />
          )}
        </div>

        <h3 className="text-balance text-2xl font-semibold leading-tight text-foreground sm:text-3xl">
          {href ? (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-primary"
            >
              {title}
            </a>
          ) : (
            title
          )}
        </h3>

        <p className="text-pretty text-sm leading-relaxed text-foreground/90 sm:text-base">
          {outcome}
        </p>

        <p className="text-xs leading-relaxed text-muted-foreground">
          <span className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-primary/80">
            Role
          </span>
          <span className="mx-1.5 text-border" aria-hidden="true">
            /
          </span>
          <span className="text-foreground/75">{role}</span>
        </p>

        <dl className="grid gap-3 sm:grid-cols-3">
          <PaoBlock icon={Search} label="Problem" body={problem} />
          <PaoBlock icon={Hammer} label="Approach" body={approach} />
          <PaoBlock icon={Sparkles} label="Proof">
            <ul className="space-y-1.5">
              {proof.map((item) => (
                <li key={item} className="flex gap-2">
                  <span
                    aria-hidden="true"
                    className="mt-1.5 inline-block h-1 w-1 flex-shrink-0 rounded-full bg-primary"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </PaoBlock>
        </dl>

        <blockquote className="rounded-xl border border-primary/20 bg-primary/[0.04] p-4 text-sm leading-relaxed text-foreground/90">
          <span className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-primary">
            Insight
          </span>
          <p className="mt-1.5">{insight}</p>
        </blockquote>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-2">
          <ul className="flex flex-wrap gap-2">
            {tech.map((t) => (
              <li
                key={t}
                className="font-mono text-[0.7rem] text-muted-foreground"
              >
                {t}
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            {href && (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1 font-mono text-sm text-primary hover:underline"
              >
                {demoLabel}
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
                className="group inline-flex items-center gap-1 font-mono text-sm text-muted-foreground hover:text-primary hover:underline"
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
          </div>
        </div>
      </div>
    </div>
  );
}

function Visual({
  imageSrc,
  imageAlt,
  category,
  metric,
}: {
  imageSrc?: string;
  imageAlt?: string;
  category: string;
  metric?: string;
}) {
  return (
    <>
      {imageSrc ? (
        <img
          src={imageSrc}
          alt={imageAlt ?? ""}
          width={1280}
          height={800}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-[50%_20%] transition-transform duration-500 group-hover:scale-[1.04] md:object-center"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-primary/15 to-primary/5">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-primary/70">
            {category}
          </span>
        </div>
      )}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background/25 via-background/10 to-background md:via-background/5 md:to-background/80"
        aria-hidden="true"
      />
      <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
        <span className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-foreground/85">
          {category}
        </span>
        {metric && (
          <span className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-foreground/85">
            {metric}
          </span>
        )}
      </div>
    </>
  );
}

function PaoBlock({
  icon: Icon,
  label,
  body,
  children,
}: {
  icon: typeof Search;
  label: string;
  body?: string;
  children?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <dt className="flex items-center gap-1.5 font-mono text-[0.65rem] uppercase tracking-[0.18em] text-primary">
        <Icon size={11} aria-hidden="true" />
        {label}
      </dt>
      <dd className="text-pretty text-xs leading-relaxed text-foreground/90 sm:text-sm">
        {children ?? body}
      </dd>
    </div>
  );
}
