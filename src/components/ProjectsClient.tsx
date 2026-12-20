"use client";

import { useState } from "react";
import { ProjectItem } from "@/data/content";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { withBase } from "@/lib/basePath";
import ProjectDialog from "./ProjectDialog";

export default function ProjectsClient({
  featuredProject,
  otherProjects,
  hasAgrichainImage,
}: {
  featuredProject: ProjectItem;
  otherProjects: ProjectItem[];
  hasAgrichainImage: boolean;
}) {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [activeTrigger, setActiveTrigger] = useState<HTMLElement | null>(null);

  const allProjects = [featuredProject, ...otherProjects];

  const openDialog = (
    project: ProjectItem,
    e: React.MouseEvent<HTMLElement>
  ) => {
    setActiveTrigger(e.currentTarget);
    setSelectedProject(project);
  };

  const closeDialog = () => {
    setSelectedProject(null);
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="studio-section studio-section-roomy border-t border-[var(--color-rule)] bg-[var(--color-paper)]"
    >
      <div className="container">
        {/* Feature Stack: sticky left index + scrolling right project sheets */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-[var(--space-xl)] lg:gap-[var(--gap-columns)] items-start">
          {/* Left sticky index pane */}
          <div className="lg:col-span-4 lg:sticky lg:top-[calc(var(--nav-h)+var(--space-xl))] lg:self-start min-w-0">
            <h2 id="projects-heading" className="mb-[var(--space-md)]">
              Selected systems
            </h2>
            <p className="text-[var(--color-ink-2)] mb-[var(--space-lg)] max-w-[34ch]">
              Four builds spanning blockchain provenance, research tooling, 3D cardiac simulation, and sensor telemetry.
            </p>

            <ol className="m-0 p-0 list-none border-t border-[var(--color-rule)] hidden lg:block">
              {allProjects.map((project, idx) => (
                <li
                  key={project.id}
                  className="border-b border-[var(--color-rule)]"
                >
                  <a
                    href={`#project-${project.id}`}
                    className="flex items-baseline justify-between gap-[var(--space-md)] py-[var(--space-sm)] text-[length:var(--text-sm)] font-medium text-[var(--color-ink-2)] hover:text-[var(--color-ink)] no-underline transition-colors duration-[var(--dur-micro)] ease-[var(--ease-out)]"
                  >
                    <span className="flex items-baseline gap-[var(--space-sm)] min-w-0">
                      <span className="num text-[var(--color-muted)]">
                        {idx + 1}
                      </span>
                      <span className="truncate">{project.title}</span>
                    </span>
                    {project.year && (
                      <span className="num text-[var(--color-muted)] shrink-0">
                        {project.year}
                      </span>
                    )}
                  </a>
                </li>
              ))}
            </ol>
          </div>

          {/* Right scrolling project sheets */}
          <div className="lg:col-span-8 min-w-0 space-y-[var(--space-2xl)]">
            {/* Lead showcase: AgriChain */}
            <article
              id={`project-${featuredProject.id}`}
              className="pt-[var(--space-lg)] border-t border-[var(--color-mark)] scroll-mt-[calc(var(--nav-h)+var(--space-xl))]"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-[var(--space-sm)] mb-[var(--space-xs)]">
                <h3 className="text-[length:var(--text-2xl)] font-display font-normal text-[var(--color-ink)]">
                  {featuredProject.title}
                </h3>
                <div className="flex items-baseline gap-[var(--space-md)] text-[length:var(--text-sm)] text-[var(--color-muted)]">
                  <span>Polygon Amoy</span>
                  {featuredProject.year && (
                    <span className="num">{featuredProject.year}</span>
                  )}
                </div>
              </div>

              <p className="text-[var(--color-ink-2)] mb-[var(--space-lg)] max-w-[60ch]">
                {featuredProject.tagline}. {featuredProject.description}
              </p>

              {/* Architecture schematic (or real screenshot when added at public/projects/agrichain.png) */}
              <figure className="m-0 mb-[var(--space-lg)]">
                <div
                  className="photo-frame w-full aspect-[640/210] bg-[var(--color-paper-2)]"
                  data-slot="agrichain"
                  data-kind="product"
                  data-alt="AgriChain 4-tier provenance and fraud engine screenshot"
                >
                  {hasAgrichainImage ? (
                    <Image
                      src={withBase("/projects/agrichain.png")}
                      alt={`${featuredProject.title} preview`}
                      fill
                      loading="lazy"
                      sizes="(max-width: 1024px) 92vw, 760px"
                      className="object-cover"
                    />
                  ) : (
                    <svg
                      viewBox="0 0 640 210"
                      className="w-full h-full"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      role="img"
                      aria-label="AgriChain 4-tier provenance and 3-layer fraud engine architecture diagram"
                    >
                      <rect
                        x="0"
                        y="0"
                        width="640"
                        height="210"
                        fill="var(--color-paper-2)"
                      />

                      {/* Subtle top fraud engine layer */}
                      <g transform="translate(320, 42)">
                        <rect
                          x="-248"
                          y="-20"
                          width="496"
                          height="40"
                          rx="4"
                          fill="var(--color-paper-hi)"
                          stroke="var(--color-mark)"
                          strokeWidth="1"
                        />
                        <text
                          x="0"
                          y="4"
                          fill="var(--color-ink)"
                          fontSize="12"
                          fontFamily="var(--font-body)"
                          fontWeight="500"
                          textAnchor="middle"
                        >
                          3-layer fraud engine: duplicate lots, sequence gaps, &gt;500% spikes
                        </text>
                        <line
                          x1="0"
                          y1="20"
                          x2="0"
                          y2="82"
                          stroke="var(--color-accent)"
                          strokeWidth="1"
                          strokeDasharray="3 3"
                        />
                      </g>

                      {/* Main custody ledger line */}
                      <line
                        x1="44"
                        y1="124"
                        x2="596"
                        y2="124"
                        stroke="var(--color-rule)"
                        strokeWidth="1"
                        strokeDasharray="4 4"
                      />
                      <line
                        x1="96"
                        y1="124"
                        x2="544"
                        y2="124"
                        stroke="var(--color-accent)"
                        strokeWidth="1.5"
                      />

                      {/* Custody tiers */}
                      {[
                        { x: 96, label: "Farmer", step: "Origin", active: true },
                        {
                          x: 245,
                          label: "Distributor",
                          step: "Transit",
                          active: false,
                        },
                        {
                          x: 395,
                          label: "Retailer",
                          step: "Custody",
                          active: false,
                        },
                        {
                          x: 544,
                          label: "Consumer",
                          step: "QR verify",
                          active: true,
                        },
                      ].map((node) => (
                        <g key={node.label} transform={`translate(${node.x}, 124)`}>
                          <rect
                            x="-16"
                            y="-16"
                            width="32"
                            height="32"
                            rx="4"
                            fill="var(--color-paper-hi)"
                            stroke={
                              node.active
                                ? "var(--color-accent)"
                                : "var(--color-mark)"
                            }
                            strokeWidth="1"
                          />
                          <circle
                            r="3.5"
                            fill={
                              node.active
                                ? "var(--color-accent)"
                                : "var(--color-ink-2)"
                            }
                          />
                          <text
                            y="-28"
                            fill="var(--color-muted)"
                            fontSize="11"
                            fontFamily="var(--font-body)"
                            textAnchor="middle"
                          >
                            {node.step}
                          </text>
                          <text
                            y="36"
                            fill="var(--color-ink)"
                            fontSize="13"
                            fontFamily="var(--font-body)"
                            fontWeight="500"
                            textAnchor="middle"
                          >
                            {node.label}
                          </text>
                        </g>
                      ))}

                      {/* Bottom trust score note */}
                      <text
                        x="320"
                        y="190"
                        fill="var(--color-muted)"
                        fontSize="11"
                        fontFamily="var(--font-body)"
                        textAnchor="middle"
                      >
                        Dynamic trust score (0 to 100) computed per actor on Polygon Amoy
                      </text>
                    </svg>
                  )}
                </div>
                <figcaption className="mt-[var(--space-sm)] text-[length:var(--text-sm)] text-[var(--color-muted)]">
                  4-tier custody ledger with anomaly flags and trust scoring
                </figcaption>
              </figure>

              {featuredProject.features && featuredProject.features.length > 0 && (
                <ul className="m-0 p-0 list-none space-y-[var(--space-xs)] mb-[var(--space-lg)]">
                  {featuredProject.features.slice(0, 3).map((feature, idx) => (
                    <li
                      key={idx}
                      className="flex items-baseline gap-[var(--space-sm)] text-[length:var(--text-sm)] text-[var(--color-ink-2)]"
                    >
                      <span
                        aria-hidden="true"
                        className="w-3 h-[1px] bg-[var(--color-accent)] shrink-0 translate-y-[-3px]"
                      />
                      <span>{feature.replaceAll(" -> ", ", ")}</span>
                    </li>
                  ))}
                </ul>
              )}

              <div className="flex flex-wrap items-center justify-between gap-[var(--space-md)] pt-[var(--space-md)] border-t border-[var(--color-rule)]">
                <p className="text-[length:var(--text-sm)] text-[var(--color-muted)]">
                  {featuredProject.stack.join(", ")}
                </p>

                {featuredProject.repoUrl && (
                  <a
                    href={featuredProject.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${featuredProject.title} repository, opens in a new tab`}
                    className="btn-studio btn-studio-sm"
                  >
                    <span>Repository</span>
                    <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
                  </a>
                )}
              </div>
            </article>

            {/* Remaining project rows */}
            {otherProjects.map((project: ProjectItem) => {
              const hasRepo = Boolean(project.repoUrl);
              const statusNote =
                project.status === "in-progress"
                  ? "In progress"
                  : project.visibility === "private"
                  ? "Private"
                  : null;

              return (
                <article
                  key={project.id}
                  id={`project-${project.id}`}
                  className="pt-[var(--space-lg)] border-t border-[var(--color-rule)] scroll-mt-[calc(var(--nav-h)+var(--space-xl))]"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-[var(--space-sm)] mb-[var(--space-xs)]">
                    <h3 className="text-[length:var(--text-2xl)] font-display font-normal text-[var(--color-ink)]">
                      {project.title}
                    </h3>
                    <div className="flex items-baseline gap-[var(--space-md)] text-[length:var(--text-sm)] text-[var(--color-muted)]">
                      {statusNote && <span>{statusNote}</span>}
                      {project.year && <span className="num">{project.year}</span>}
                    </div>
                  </div>

                  <p className="text-[var(--color-ink-2)] mb-[var(--space-md)] max-w-[60ch]">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap items-center justify-between gap-[var(--space-md)] pt-[var(--space-sm)]">
                    <p className="text-[length:var(--text-sm)] text-[var(--color-muted)]">
                      {project.stack.join(", ")}
                    </p>

                    <div className="flex items-center gap-[var(--space-sm)]">
                      <button
                        type="button"
                        onClick={(e) => openDialog(project, e)}
                        aria-haspopup="dialog"
                        aria-label={`${project.title}, opens architecture details dialog`}
                        className="btn-studio btn-studio-sm"
                      >
                        Details
                      </button>

                      {hasRepo && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} repository, opens in a new tab`}
                          className="btn-studio btn-studio-sm"
                        >
                          <span>Repository</span>
                          <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>

      {/* Project Details Modal Dialog */}
      <ProjectDialog
        project={selectedProject}
        isOpen={Boolean(selectedProject)}
        onClose={closeDialog}
        triggerElement={activeTrigger}
      />
    </section>
  );
}
