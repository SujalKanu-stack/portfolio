"use client";

import React from "react";
import {
  SiPython,
  SiJavascript,
  SiReact,
  SiNodedotjs,
  SiSolidity,
  SiDocker,
  SiGit,
  SiLinux,
} from "@icons-pack/react-simple-icons";

interface TechItem {
  name: string;
  icon: React.ComponentType<{ className?: string; color?: string; size?: number }>;
}

const TECH_ITEMS: TechItem[] = [
  { name: "Python", icon: SiPython },
  { name: "JavaScript", icon: SiJavascript },
  { name: "React", icon: SiReact },
  { name: "Node.js", icon: SiNodedotjs },
  { name: "Solidity", icon: SiSolidity },
  { name: "Docker", icon: SiDocker },
  { name: "Git", icon: SiGit },
  { name: "Linux", icon: SiLinux },
];

export default function TechLogos() {
  return (
    <ul
      aria-label="Core Technologies"
      className="grid grid-cols-2 sm:grid-cols-4 gap-x-[var(--space-xl)] gap-y-[var(--space-md)] m-0 p-0 list-none"
    >
      {TECH_ITEMS.map((item) => {
        const IconComponent = item.icon;
        return (
          <li
            key={item.name}
            className="flex items-center gap-[var(--space-sm)] text-[var(--color-ink-2)] py-[var(--space-xs)] border-b border-[var(--color-rule)]"
          >
            <IconComponent size={16} className="fill-current shrink-0 text-[var(--color-muted)]" />
            <span className="text-[length:var(--text-sm)] font-medium text-[var(--color-ink)]">{item.name}</span>
          </li>
        );
      })}
    </ul>
  );
}
