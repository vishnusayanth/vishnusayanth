"use client";

import { useState, useEffect, useCallback } from "react";
import SectionHeading from "@/components/SectionHeading";
import SpotlightCard from "@/components/SpotlightCard";
import Reveal from "@/components/Reveal";
import { api } from "@/lib/api";
import { Spinner } from "@/components/Feedback";

const CARD_ACCENTS = [
  { badge: "bg-accentSoft text-accentHover", dot: "bg-accent", hoverTitle: "group-hover:text-accentHover" },
  { badge: "bg-violetSoft text-violetAccent", dot: "bg-violetAccent", hoverTitle: "group-hover:text-violetAccent" },
  { badge: "bg-cyanSoft text-cyanAccent", dot: "bg-cyanAccent", hoverTitle: "group-hover:text-cyanAccent" },
];

export default function ProjectsSection({ initialProjects = [] }) {
  const [fetchedProjects, setFetchedProjects] = useState(null);
  const [loading, setLoading] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [showAll, setShowAll] = useState(false);

  const projects =
    initialProjects && initialProjects.length > 0
      ? initialProjects
      : fetchedProjects || [];

  // If server-side initialProjects was empty, fetch resume data on mount
  useEffect(() => {
    if (!initialProjects || initialProjects.length === 0) {
      let isMounted = true;
      const timer = setTimeout(() => {
        if (!isMounted) return;
        setLoading(true);
        api
          .get("/resume")
          .then((res) => {
            if (isMounted && res?.data?.projects) {
              setFetchedProjects(res.data.projects);
            }
          })
          .catch(() => {})
          .finally(() => {
            if (isMounted) setLoading(false);
          });
      }, 0);

      return () => {
        isMounted = false;
        clearTimeout(timer);
      };
    }
  }, [initialProjects]);

  const handleKeyDown = useCallback((e) => {
    if (e.key === "Escape") {
      setSelectedProject(null);
    }
  }, []);

  useEffect(() => {
    if (selectedProject) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedProject, handleKeyDown]);

  const displayedProjects = showAll ? projects : projects.slice(0, 6);

  return (
    <section
      id="projects"
      className="py-24 sm:py-28 px-5 sm:px-6 lg:px-10 relative border-y border-hairline bg-elevated/45"
    >
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <SectionHeading
            number="04"
            title="Featured Projects"
            eyebrow="Selected Work"
          />
        </Reveal>

        {loading ? (
          <Spinner label="Loading projects" />
        ) : (
          <>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {displayedProjects.map((project, i) => {
                const accent = CARD_ACCENTS[i % CARD_ACCENTS.length];
                return (
                  <Reveal key={project.title} delay={Math.min((i % 3) * 75, 220)}>
                    <SpotlightCard
                      role="button"
                      tabIndex={0}
                      aria-haspopup="dialog"
                      aria-label={`View details for ${project.title}`}
                      onClick={() => setSelectedProject(project)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setSelectedProject(project);
                        }
                      }}
                      className="h-full p-6 sm:p-7 rounded-3xl flex flex-col justify-between group cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-3 mb-5">
                          <div className="flex items-center gap-3">
                            <div
                              className={`w-11 h-11 rounded-2xl flex items-center justify-center font-display text-xl font-bold transition-transform duration-300 group-hover:scale-110 ${accent.badge}`}
                            >
                              {project.title.charAt(0)}
                            </div>
                            <span className="code-font text-[11px] text-inkMuted">
                              {String(i + 1).padStart(2, "0")}
                            </span>
                          </div>
                          <span className="text-[11px] text-inkMuted code-font text-right leading-snug max-w-[55%]">
                            {project.role}
                          </span>
                        </div>

                        <h3
                          className={`font-display text-xl sm:text-2xl font-bold text-ink mb-3 transition-colors flex items-start justify-between gap-2 leading-snug ${accent.hoverTitle}`}
                        >
                          <span>{project.title}</span>
                          <span className="text-xs text-inkMuted group-hover:text-cyanAccent transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 code-font shrink-0 mt-1.5">
                            ↗
                          </span>
                        </h3>

                        <p className="text-sm text-inkSecondary mb-6 leading-relaxed line-clamp-4">
                          {project.description}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-hairline flex flex-wrap gap-1.5">
                        {project.technologies?.map((t) => (
                          <span
                            key={t}
                            className="px-2.5 py-1 rounded-lg bg-subtle text-[11px] text-inkSecondary code-font"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </SpotlightCard>
                  </Reveal>
                );
              })}
            </div>

            {projects.length > 6 && (
              <div className="mt-12 text-center">
                <button
                  type="button"
                  onClick={() => setShowAll((prev) => !prev)}
                  className="px-7 py-3 rounded-full btn-secondary text-sm font-medium inline-flex items-center gap-2.5 cursor-pointer"
                >
                  <span>
                    {showAll
                      ? "Show Less"
                      : `Show All Projects (${projects.length})`}
                  </span>
                  <span className="text-xs code-font text-cyanAccent">
                    {showAll ? "↑" : "↓"}
                  </span>
                </button>
              </div>
            )}
          </>
        )}
      </div>

      {/* Modal Popup */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="modal-backdrop fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 backdrop-blur-md"
          style={{ backgroundColor: "var(--bg-modal-backdrop)" }}
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="modal-content relative w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-[2rem] surface-panel p-6 sm:p-9 text-left my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project details"
              className="absolute top-6 right-6 w-10 h-10 rounded-full bg-subtle hover:bg-surfaceHover border border-hairline flex items-center justify-center text-inkSecondary hover:text-ink transition-colors focus:outline-none cursor-pointer"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>

            <div className="flex items-start gap-4 mb-6 pr-12">
              <div className="w-14 h-14 rounded-2xl bg-accentSoft border border-hairlineStrong text-accentHover flex items-center justify-center font-display text-2xl font-bold shrink-0">
                {selectedProject.title?.charAt(0)}
              </div>
              <div>
                <h3
                  id="project-modal-title"
                  className="font-display text-2xl sm:text-3xl font-bold text-ink tracking-tight"
                >
                  {selectedProject.title}
                </h3>
                {selectedProject.role && (
                  <div className="mt-2 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accentSoft text-accentHover text-xs code-font">
                    <span>Role:</span>
                    <span className="font-semibold">{selectedProject.role}</span>
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-6 text-inkSecondary text-base leading-relaxed border-t border-hairline pt-6">
              <div>
                <h4 className="text-[11px] uppercase tracking-[0.18em] text-inkMuted code-font mb-2.5">
                  Project Overview
                </h4>
                <p className="whitespace-pre-line text-inkSecondary leading-[1.8] text-sm sm:text-base">
                  {selectedProject.description}
                </p>
              </div>

              {selectedProject.technologies?.length > 0 && (
                <div>
                  <h4 className="text-[11px] uppercase tracking-[0.18em] text-inkMuted code-font mb-3">
                    Technologies &amp; Tools ({selectedProject.technologies.length})
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.technologies.map((t) => (
                      <span
                        key={t}
                        className="px-3 py-1.5 rounded-xl bg-subtle border border-hairline text-xs text-ink code-font inline-flex items-center gap-2"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-cyanAccent" />
                        <span className="capitalize">{t}</span>
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {(selectedProject.link ||
                selectedProject.github ||
                selectedProject.url) && (
                <div className="pt-2 flex flex-wrap gap-3">
                  {(selectedProject.link || selectedProject.url) && (
                    <a
                      href={selectedProject.link || selectedProject.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full btn-primary font-medium text-sm"
                    >
                      <span>Visit Project</span>
                      <span>↗</span>
                    </a>
                  )}
                  {selectedProject.github && (
                    <a
                      href={selectedProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full btn-secondary font-medium text-sm"
                    >
                      <span>GitHub</span>
                      <span>↗</span>
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
