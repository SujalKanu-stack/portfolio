import { PERSONAL_INFO } from "@/data/content";
import TechLogos from "./TechLogos";

export default function About() {
  const projectsCount =
    PERSONAL_INFO.stats.find((s) => s.label === "Projects built")?.value ?? "4";
  const hackathonsCount =
    PERSONAL_INFO.stats.find((s) => s.label === "Hackathons")?.value ?? "2";
  const certsCount =
    PERSONAL_INFO.stats.find((s) => s.label === "Technical Certifications")
      ?.value ?? "3";

  const metadataRows = [
    { term: "Based in", value: PERSONAL_INFO.location },
    { term: "Degree", value: "B.E. CSE, BMSIT&M (VTU), 2024 to 2028" },
    {
      term: "Current focus",
      value: "Generative AI, large language models, and agents",
    },
    { term: "Languages", value: PERSONAL_INFO.languages.join(", ") },
    {
      term: "Record",
      value: `${projectsCount} projects built, ${hackathonsCount} hackathons, ${certsCount} certifications`,
    },
  ];

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="studio-section bg-[var(--color-paper-2)] border-t border-[var(--color-rule)]"
    >
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-[var(--space-xl)] lg:gap-[var(--gap-columns)] items-start">
          {/* Left column: editorial prose */}
          <div className="lg:col-span-6 min-w-0">
            <h2 id="about-heading" className="mb-[var(--space-lg)]">
              About
            </h2>
            <div className="space-y-[var(--space-md)] text-[var(--color-ink-2)] max-w-[58ch]">
              <p>
                I study Computer Science and Engineering at BMSIT&amp;M in Bengaluru, building software since 2024.
              </p>
              <p>
                I work across full-stack web apps in React, Node.js, and FastAPI, Solidity smart contracts for supply chains, and Claude API research workflows.
              </p>
              <p>
                Right now I am studying generative AI, prompt engineering, and end-to-end agent design while continuing to explore network security.
              </p>
            </div>
          </div>

          {/* Right column: hairline-ruled specification ledger */}
          <div className="lg:col-start-8 lg:col-span-5 min-w-0">
            <dl className="m-0 border-t border-[var(--color-mark)]">
              {metadataRows.map((row) => (
                <div
                  key={row.term}
                  className="grid grid-cols-1 sm:grid-cols-[120px_minmax(0,1fr)] gap-[var(--space-2xs)] sm:gap-[var(--space-md)] py-[var(--space-sm)] border-b border-[var(--color-rule)] items-baseline"
                >
                  <dt className="text-[length:var(--text-sm)] font-medium text-[var(--color-muted)]">
                    {row.term}
                  </dt>
                  <dd className="m-0 text-[length:var(--text-sm)] text-[var(--color-ink)]">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Core technologies ledger across full width */}
        <div className="mt-[var(--space-2xl)] pt-[var(--space-lg)]">
          <h3 className="text-[length:var(--text-sm)] font-[family-name:var(--font-body)] font-medium text-[var(--color-muted)] mb-[var(--space-md)] max-w-none tracking-normal">
            Core technologies
          </h3>
          <TechLogos />
        </div>
      </div>
    </section>
  );
}
