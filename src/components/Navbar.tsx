"use client";

import { useScrollSpy } from "@/lib/useScrollSpy";

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "journey", label: "Journey" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const { activeSection, scrollToSection } = useScrollSpy();

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    scrollToSection(id);
  };

  return (
    <header className="proof-ground fixed top-0 inset-x-0 z-[var(--z-sticky-nav)] border-b border-[var(--color-rule)] h-[var(--nav-h)]">
      <div className="container h-full flex items-center justify-between gap-[var(--space-md)]">
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, "home")}
          aria-label="Sujal Kumar Kanu, back to top"
          className="hidden md:inline-flex items-baseline gap-[var(--space-xs)] font-display text-[length:1.35rem] leading-none tracking-[var(--tracking-display)] text-[var(--color-ink)] whitespace-nowrap shrink-0 no-underline hover:text-[var(--color-ink-2)] transition-colors duration-[var(--dur-micro)] ease-[var(--ease-out)]"
        >
          <span>Sujal Kumar Kanu</span>
        </a>

        <nav
          aria-label="Main Navigation"
          className="flex items-center justify-between md:justify-end w-full md:w-auto gap-[var(--space-xs)] sm:gap-[var(--space-lg)]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;

            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
                aria-current={isActive ? "page" : undefined}
                className={`relative inline-flex items-center min-h-[44px] px-[var(--space-2xs)] sm:px-[var(--space-xs)] text-[length:var(--text-xs)] sm:text-[length:var(--text-sm)] font-medium whitespace-nowrap no-underline transition-colors duration-[var(--dur-micro)] ease-[var(--ease-out)] ${
                  isActive
                    ? "text-[var(--color-ink)]"
                    : "text-[var(--color-muted)] hover:text-[var(--color-ink)]"
                }`}
              >
                <span>{item.label}</span>
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-[var(--space-2xs)] sm:inset-x-[var(--space-xs)] bottom-[10px] h-[1px] transition-opacity duration-[var(--dur-short)] ease-[var(--ease-out)] ${
                    isActive
                      ? "bg-[var(--color-accent)] opacity-100"
                      : "bg-[var(--color-rule)] opacity-0"
                  }`}
                />
              </a>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
