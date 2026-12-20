import { JOURNEY, JourneyItem } from "@/data/content";

function formatYear(raw: string) {
  return raw.replace(/–/g, " to ");
}

export default function Journey() {
  const groups: { title: string; items: JourneyItem[] }[] = [
    {
      title: "Education",
      items: JOURNEY.filter((item) => item.category === "Education"),
    },
    {
      title: "Hackathons",
      items: JOURNEY.filter((item) => item.category === "Hackathon"),
    },
    {
      title: "Certifications",
      items: JOURNEY.filter((item) => item.category === "Certification"),
    },
  ];

  return (
    <section
      id="journey"
      aria-labelledby="journey-heading"
      className="studio-section bg-[var(--color-paper-2)] border-t border-[var(--color-rule)]"
    >
      <div className="container">
        <div className="mb-[var(--space-2xl)]">
          <h2 id="journey-heading">Education and track record</h2>
        </div>

        <div className="space-y-[var(--space-2xl)]">
          {groups.map((group) => (
            <div
              key={group.title}
              className="grid grid-cols-1 lg:grid-cols-12 gap-[var(--space-md)] lg:gap-[var(--gap-columns)] items-start"
            >
              <div className="lg:col-span-3 pt-[var(--space-sm)] border-t border-[var(--color-mark)]">
                <h3 className="text-[length:var(--text-title)] font-display font-normal text-[var(--color-ink)]">
                  {group.title}
                </h3>
              </div>

              <div className="lg:col-span-9 border-t border-[var(--color-mark)] min-w-0">
                {group.items.map((item, idx) => (
                  <div
                    key={`${item.title}-${idx}`}
                    className="grid grid-cols-1 sm:grid-cols-[140px_minmax(0,1fr)] gap-[var(--space-2xs)] sm:gap-[var(--space-lg)] py-[var(--space-md)] border-b border-[var(--color-rule)] items-baseline"
                  >
                    <p className="text-[length:var(--text-sm)] text-[var(--color-muted)] num">
                      {formatYear(item.year)}
                    </p>
                    <div className="min-w-0">
                      {item.credentialUrl ? (
                        <a
                          href={item.credentialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[length:var(--text-md)] font-medium text-[var(--color-ink)] link-editorial"
                        >
                          {item.title}
                        </a>
                      ) : (
                        <p className="text-[length:var(--text-md)] font-medium text-[var(--color-ink)]">
                          {item.title}
                        </p>
                      )}
                      <p className="text-[length:var(--text-sm)] text-[var(--color-ink-2)] mt-[var(--space-3xs)]">
                        {item.institution}
                        {item.location ? `, ${item.location}` : ""}
                      </p>
                      {item.details && (
                        <p className="text-[length:var(--text-sm)] text-[var(--color-muted)] mt-[var(--space-2xs)] max-w-[65ch]">
                          {item.details}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
