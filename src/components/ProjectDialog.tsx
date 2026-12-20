"use client";

import { useEffect, useRef } from "react";
import { ProjectItem } from "@/data/content";
import { ArrowUpRight, X } from "lucide-react";

interface ProjectDialogProps {
  project: ProjectItem | null;
  isOpen: boolean;
  onClose: () => void;
  triggerElement?: HTMLElement | null;
}

export default function ProjectDialog({
  project,
  isOpen,
  onClose,
  triggerElement,
}: ProjectDialogProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const activeTriggerRef = useRef<HTMLElement | null>(null);
  const scrollYRef = useRef<number>(0);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && project) {
      activeTriggerRef.current =
        triggerElement || (document.activeElement as HTMLElement);
      scrollYRef.current = window.scrollY;

      if (window.__lenis) {
        window.__lenis.stop();
      }

      if (!dialog.open) {
        dialog.showModal();
      }

      window.scrollTo({ top: scrollYRef.current, behavior: "instant" });
    }
  }, [isOpen, project, triggerElement]);

  const handleClose = () => {
    const dialog = dialogRef.current;
    const targetTrigger = activeTriggerRef.current;
    const targetScrollY = scrollYRef.current;

    if (dialog && dialog.open) {
      dialog.close();
    }

    if (window.__lenis) {
      window.__lenis.scrollTo(targetScrollY, { immediate: true });
      window.__lenis.start();
    }

    window.scrollTo({ top: targetScrollY, behavior: "instant" });

    if (targetTrigger && typeof targetTrigger.focus === "function") {
      targetTrigger.focus({ preventScroll: true });
    }

    onClose();
  };

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialogRef.current) {
      handleClose();
    }
  };

  const handleCancel = (e: React.SyntheticEvent) => {
    e.preventDefault();
    handleClose();
  };

  if (!project) return null;

  const statusMeta = [
    project.status === "in-progress" ? "In progress" : null,
    project.visibility === "private" ? "Private" : null,
    project.year ?? null,
  ]
    .filter(Boolean)
    .join(", ");

  return (
    <dialog
      ref={dialogRef}
      onCancel={handleCancel}
      onClick={handleBackdropClick}
      aria-labelledby="dialog-project-title"
      data-lenis-prevent
      className="project-dialog"
    >
      <div
        data-lenis-prevent
        className="flex flex-col max-h-[84svh] overflow-y-auto p-[var(--space-lg)] sm:p-[var(--space-xl)]"
      >
        <div className="flex items-start justify-between gap-[var(--space-md)] mb-[var(--space-sm)]">
          <div className="min-w-0">
            <h3
              id="dialog-project-title"
              className="text-[length:var(--text-2xl)] font-display font-normal text-[var(--color-ink)] leading-[1.1]"
            >
              {project.title}
            </h3>
            {statusMeta && (
              <p className="mt-[var(--space-2xs)] text-[length:var(--text-sm)] text-[var(--color-muted)] num">
                {statusMeta}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Close dialog"
            className="inline-flex items-center justify-center w-[44px] h-[44px] border border-[var(--color-rule)] rounded-[var(--radius-card)] bg-[var(--color-paper-2)] text-[var(--color-ink)] hover:bg-[var(--color-paper-3)] active:translate-y-[1px] shrink-0 cursor-pointer transition-colors duration-[var(--dur-micro)] ease-[var(--ease-out)]"
          >
            <X size={16} strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>

        <p className="text-[var(--color-ink)] font-medium mb-[var(--space-xs)]">
          {project.tagline}
        </p>

        <p className="text-[length:var(--text-sm)] text-[var(--color-ink-2)] mb-[var(--space-lg)] max-w-[58ch]">
          {project.description}
        </p>

        {project.bullets && project.bullets.length > 0 && (
          <div className="pt-[var(--space-md)] border-t border-[var(--color-rule)] mb-[var(--space-lg)]">
            <h4 className="text-[length:var(--text-sm)] font-medium text-[var(--color-muted)] mb-[var(--space-sm)]">
              Key architecture and workflows
            </h4>
            <ul className="m-0 p-0 list-none space-y-[var(--space-xs)]">
              {project.bullets.map((bullet: string, idx: number) => (
                <li
                  key={idx}
                  className="flex items-baseline gap-[var(--space-sm)] text-[length:var(--text-sm)] text-[var(--color-ink-2)]"
                >
                  <span
                    aria-hidden="true"
                    className="w-3 h-[1px] bg-[var(--color-accent)] shrink-0 translate-y-[-3px]"
                  />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="pt-[var(--space-md)] border-t border-[var(--color-rule)] mb-[var(--space-lg)]">
          <h4 className="text-[length:var(--text-sm)] font-medium text-[var(--color-muted)] mb-[var(--space-xs)]">
            Technologies and tools
          </h4>
          <p className="text-[length:var(--text-sm)] text-[var(--color-ink)]">
            {project.stack.join(", ")}
          </p>
        </div>

        <div className="pt-[var(--space-md)] border-t border-[var(--color-mark)] flex flex-wrap items-center justify-between gap-[var(--space-md)] mt-auto">
          <p className="text-[length:var(--text-sm)] text-[var(--color-muted)]">
            {!project.repoUrl && !project.liveUrl
              ? "Walkthrough available on request."
              : "Source and links."}
          </p>

          <div className="flex flex-wrap items-center gap-[var(--space-xs)]">
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} repository, opens in a new tab`}
                className="btn-studio btn-studio-primary btn-studio-sm"
              >
                <span>Repository</span>
                <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} live demo, opens in a new tab`}
                className="btn-studio btn-studio-sm"
              >
                <span>Live demo</span>
                <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
              </a>
            )}
            <button
              type="button"
              onClick={handleClose}
              className="btn-studio btn-studio-sm"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </dialog>
  );
}
