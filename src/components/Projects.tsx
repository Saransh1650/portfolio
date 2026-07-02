"use client";

import { useState, useEffect, useRef } from "react";
import { projects, categories, Project, MediaItem } from "@/data/projects";
import posthog from "posthog-js";
import Lightbox from "./Lightbox";

// Media cover shown at the top of a project card. Video covers play on hover.
function CardCover({
  media,
  onOpen,
}: {
  media: MediaItem[];
  onOpen: () => void;
}) {
  const first = media[0];
  const count = media.length;
  const videoRef = useRef<HTMLVideoElement>(null);
  const hasVideo = media.some((m) => m.type === "video");
  const height = hasVideo ? "500px" : "280px";

  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label="View project media"
      onMouseEnter={() => {
        const v = videoRef.current;
        if (v) {
          v.currentTime = 0;
          v.play().catch(() => {});
        }
      }}
      onMouseLeave={() => {
        videoRef.current?.pause();
      }}
      style={{
        position: "relative",
        display: "block",
        width: "100%",
        height,
        padding: 0,
        border: "none",
        borderBottom: "1px solid var(--border)",
        cursor: "pointer",
        overflow: "hidden",
        background:
          "radial-gradient(120% 90% at 50% 0%, rgba(212,168,83,0.07), transparent 60%), var(--muted)",
      }}
    >
      {first.type === "video" ? (
        <video
          ref={videoRef}
          src={first.src}
          poster={first.poster}
          muted
          loop
          playsInline
          preload="none"
          style={{ width: "100%", height: "100%", objectFit: "contain" }}
        />
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={first.src}
          alt=""
          loading="lazy"
          style={{ width: "100%", height: "100%", objectFit: "contain" }}
        />
      )}

      {first.type === "video" && (
        <span
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: "46px",
            height: "46px",
            borderRadius: "50%",
            background: "rgba(0,0,0,0.5)",
            backdropFilter: "blur(4px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            border: "1px solid rgba(255,255,255,0.18)",
            pointerEvents: "none",
          }}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="#fff"
            style={{ marginLeft: "2px" }}
          >
            <path d="M8 5v14l11-7z" />
          </svg>
        </span>
      )}

      {count > 1 && (
        <span
          style={{
            position: "absolute",
            bottom: "10px",
            right: "10px",
            display: "inline-flex",
            alignItems: "center",
            gap: "5px",
            padding: "3px 8px",
            borderRadius: "6px",
            background: "rgba(0,0,0,0.6)",
            backdropFilter: "blur(4px)",
            color: "#fff",
            fontSize: "0.7rem",
            fontFamily: "'JetBrains Mono', monospace",
            border: "1px solid rgba(255,255,255,0.14)",
            pointerEvents: "none",
          }}
        >
          <svg
            width="11"
            height="11"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            strokeWidth={2}
          >
            <rect x="3" y="3" width="7" height="7" rx="1.5" />
            <rect x="14" y="3" width="7" height="7" rx="1.5" />
            <rect x="3" y="14" width="7" height="7" rx="1.5" />
            <rect x="14" y="14" width="7" height="7" rx="1.5" />
          </svg>
          {count}
        </span>
      )}
    </button>
  );
}

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState("swift");
  const [lightbox, setLightbox] = useState<{
    project: Project;
    index: number;
  } | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  const openMedia = (project: Project, index: number) => {
    setLightbox({ project, index });
    if (typeof window !== "undefined" && posthog?.capture) {
      posthog.capture("project_media_opened", {
        project: project.title,
        count: project.media?.length ?? 0,
        category: activeCategory,
      });
    }
  };

  const filteredProjects = projects.filter(
    (project) =>
      project.category === activeCategory ||
      project.extraCategories?.includes(
        activeCategory as (typeof project.extraCategories)[number],
      ),
  );

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll(".proj-card").forEach((el, i) => {
              setTimeout(() => {
                const node = el as HTMLElement;
                node.style.opacity = "1";
                node.style.transform = "translateY(0)";
                // Fire a one-time impression per rendered card.
                if (
                  !node.dataset.viewed &&
                  typeof window !== "undefined" &&
                  posthog?.capture
                ) {
                  node.dataset.viewed = "1";
                  posthog.capture("project_card_viewed", {
                    project: node.dataset.project,
                    category: node.dataset.category,
                    has_media: node.dataset.hasMedia === "1",
                  });
                }
              }, i * 80);
            });
          }
        });
      },
      { threshold: 0.05 },
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, [activeCategory]);

  useEffect(() => {
    if (lightbox === null) {
      sectionRef.current?.querySelectorAll(".proj-card").forEach((el, i) => {
        const opacity = (el as HTMLElement).style.opacity;
        if (opacity === "0" || opacity === "") {
          setTimeout(() => {
            (el as HTMLElement).style.opacity = "1";
            (el as HTMLElement).style.transform = "translateY(0)";
          }, i * 60);
        }
      });
    }
  }, [lightbox]);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "swift":
      case "flutter":
      case "react-native":
        return (
          <svg
            width="16"
            height="16"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"
            />
          </svg>
        );
      case "blockchain":
        return (
          <svg
            width="16"
            height="16"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
            />
          </svg>
        );
      case "python":
        return (
          <svg
            width="16"
            height="16"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
            />
          </svg>
        );
      default:
        return null;
    }
  };

  const ProjectCard = ({ project }: { project: Project }) => {
    const hasMedia = !!(project.media && project.media.length > 0);
    return (
    <div
      className="proj-card"
      data-project={project.title}
      data-category={project.category}
      data-has-media={hasMedia ? "1" : "0"}
      style={{
        backgroundColor: "var(--card)",
        border: "1px solid var(--border)",
        borderRadius: "10px",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        height: hasMedia ? "100%" : "auto",
        alignSelf: hasMedia ? "stretch" : "start",
        opacity: 0,
        transform: "translateY(16px)",
        transition:
          "opacity 0.45s ease, transform 0.45s ease, border-color 0.2s ease",
        position: "relative",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLDivElement).style.borderColor = "#333";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLDivElement).style.borderColor = "var(--border)";
      }}
    >
      {/* Featured badge */}
      {project.featured && (
        <div
          style={{
            position: "absolute",
            top: "16px",
            right: "16px",
            zIndex: 10,
          }}
        >
          <span className="tag-accent" style={{ fontSize: "0.68rem" }}>
            Featured
          </span>
        </div>
      )}

      {/* Media cover */}
      {project.media && project.media.length > 0 && (
        <CardCover media={project.media} onOpen={() => openMedia(project, 0)} />
      )}

      {/* Card top stripe */}
      {project.media && project.media.length > 0 && (
        <div
          style={{
            height: "3px",
            background: "var(--border)",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              height: "100%",
              width: project.featured ? "60%" : "30%",
              backgroundColor: "var(--accent)",
              opacity: 0.7,
            }}
          />
        </div>
      )}

      {/* Card content */}
      <div
        style={{
          padding: "24px",
          display: "flex",
          flexDirection: "column",
          flex: 1,
        }}
      >
        {/* Category icon + label */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            marginBottom: "14px",
          }}
        >
          <span style={{ color: "var(--text-muted)" }}>
            {getCategoryIcon(project.category)}
          </span>
          <span
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "0.68rem",
              color: "var(--text-muted)",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            {project.category === "react-native"
              ? "React Native"
              : project.category}
          </span>
        </div>

        {/* Title */}
        <h3
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "1.0625rem",
            fontWeight: 600,
            letterSpacing: "-0.02em",
            color: "var(--text-primary)",
            marginBottom: "10px",
            lineHeight: 1.3,
          }}
        >
          {project.title}
        </h3>

        {/* Description */}
        <p
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "0.875rem",
            lineHeight: 1.65,
            color: "var(--text-muted)",
            marginBottom: "20px",
            flex: 1,
          }}
        >
          {project.description}
        </p>

        {/* Tech stack */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "5px",
            marginBottom: "20px",
          }}
        >
          {project.technologies.slice(0, 4).map((tech) => (
            <span key={tech} className="tag">
              {tech}
            </span>
          ))}
          {project.technologies.length > 4 && (
            <span className="tag" style={{ color: "var(--text-muted)" }}>
              +{project.technologies.length - 4}
            </span>
          )}
        </div>

        {/* Links */}
        <div
          style={{
            display: "flex",
            gap: "10px",
            paddingTop: "16px",
            borderTop: "1px solid var(--border)",
          }}
        >
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                if (typeof window !== "undefined" && posthog?.capture) {
                  posthog.capture("project_link_clicked", {
                    project: project.title,
                    link_type: "github",
                    href: project.githubUrl,
                    category: activeCategory,
                  });
                }
              }}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                fontSize: "0.8rem",
                fontWeight: 500,
                color: "var(--text-muted)",
                textDecoration: "none",
                fontFamily: "'Space Grotesk', sans-serif",
                transition: "color 0.2s ease",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.color =
                  "var(--accent)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.color =
                  "var(--text-muted)";
              }}
            >
              <svg
                width="13"
                height="13"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M10 0C4.477 0 0 4.484 0 10.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0110 4.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.203 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.942.359.31.678.921.678 1.856 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0020 10.017C20 4.484 15.522 0 10 0z"
                  clipRule="evenodd"
                />
              </svg>
              Code
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                if (typeof window !== "undefined" && posthog?.capture) {
                  posthog.capture("project_link_clicked", {
                    project: project.title,
                    link_type: "live",
                    href: project.liveUrl,
                    category: activeCategory,
                  });
                }
              }}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                fontSize: "0.8rem",
                fontWeight: 500,
                color: "var(--text-muted)",
                textDecoration: "none",
                fontFamily: "'Inter', sans-serif",
                transition: "color 0.2s ease",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.color =
                  "var(--accent)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.color =
                  "var(--text-muted)";
              }}
            >
              <svg
                width="13"
                height="13"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                />
              </svg>
              Live
            </a>
          )}
        </div>
      </div>
    </div>
    );
  };

  return (
    <section
      id="projects"
      ref={sectionRef}
      style={{ padding: "96px 0", borderTop: "1px solid var(--border)" }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "0 32px" }}>
        {/* Section Header */}
        <div
          style={{
            marginBottom: "48px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            flexWrap: "wrap",
            gap: "24px",
          }}
        >
          <div>
            <span
              className="section-label"
              style={{ display: "block", marginBottom: "12px" }}
            >
              03 / Projects
            </span>
            <h2
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: "clamp(1.75rem, 4vw, 2.5rem)",
                fontWeight: 700,
                letterSpacing: "-0.03em",
                color: "var(--text-primary)",
                lineHeight: 1.1,
              }}
            >
              What I&apos;ve built
            </h2>
          </div>

          <a
            href="https://github.com/Saransh1650"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            <svg width="14" height="14" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M10 0C4.477 0 0 4.484 0 10.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0110 4.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.203 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.942.359.31.678.921.678 1.856 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0020 10.017C20 4.484 15.522 0 10 0z"
                clipRule="evenodd"
              />
            </svg>
            All on GitHub
          </a>
        </div>

        {/* Category Filter */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "6px",
            marginBottom: "40px",
          }}
        >
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => {
                if (typeof window !== "undefined" && posthog?.capture) {
                  posthog.capture("project_category_filtered", {
                    category: category.id,
                    category_label: category.label,
                  });
                }
                setActiveCategory(category.id);
                // reset cards
                setTimeout(() => {
                  sectionRef.current
                    ?.querySelectorAll(".proj-card")
                    .forEach((el) => {
                      (el as HTMLElement).style.opacity = "0";
                      (el as HTMLElement).style.transform = "translateY(16px)";
                    });
                  setTimeout(() => {
                    sectionRef.current
                      ?.querySelectorAll(".proj-card")
                      .forEach((el, i) => {
                        setTimeout(() => {
                          (el as HTMLElement).style.opacity = "1";
                          (el as HTMLElement).style.transform = "translateY(0)";
                        }, i * 80);
                      });
                  }, 50);
                }, 0);
              }}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "7px 16px",
                borderRadius: "6px",
                border: "1px solid",
                borderColor:
                  activeCategory === category.id
                    ? "var(--accent)"
                    : "var(--border)",
                backgroundColor:
                  activeCategory === category.id
                    ? "rgba(212, 168, 83, 0.1)"
                    : "transparent",
                color:
                  activeCategory === category.id
                    ? "var(--accent)"
                    : "var(--text-muted)",
                fontSize: "0.8125rem",
                fontWeight: 500,
                cursor: "pointer",
                transition: "all 0.2s ease",
                fontFamily: "'Space Grotesk', sans-serif",
                letterSpacing: "-0.01em",
              }}
            >
              {category.label}
              <span
                style={{
                  padding: "1px 7px",
                  borderRadius: "4px",
                  fontSize: "0.7rem",
                  fontFamily: "'JetBrains Mono', monospace",
                  backgroundColor:
                    activeCategory === category.id
                      ? "rgba(212, 168, 83, 0.2)"
                      : "var(--muted)",
                  color:
                    activeCategory === category.id
                      ? "var(--accent)"
                      : "var(--text-muted)",
                }}
              >
                {category.count}
              </span>
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
            gap: "20px",
          }}
        >
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div
            style={{
              textAlign: "center",
              padding: "64px 0",
              color: "var(--text-muted)",
              fontFamily: "'Inter', sans-serif",
            }}
          >
            No projects in this category yet.
          </div>
        )}

        {/* CTA */}
        <div
          style={{
            marginTop: "56px",
            padding: "40px",
            backgroundColor: "var(--card)",
            border: "1px solid var(--border)",
            borderRadius: "10px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "24px",
          }}
        >
          <div>
            <h3
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: "1.25rem",
                fontWeight: 600,
                letterSpacing: "-0.02em",
                color: "var(--text-primary)",
                marginBottom: "6px",
              }}
            >
              Have a project in mind?
            </h3>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "0.9rem",
                color: "var(--text-muted)",
              }}
            >
              I&apos;m always open to interesting collaborations and new
              challenges.
            </p>
          </div>
          <a href="#contact" className="btn-primary">
            Let&apos;s talk
            <svg
              width="14"
              height="14"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </a>
        </div>
      </div>

      {lightbox && (
        <Lightbox
          title={lightbox.project.title}
          media={lightbox.project.media || []}
          index={lightbox.index}
          onIndex={(i) => setLightbox((l) => (l ? { ...l, index: i } : l))}
          onClose={() => setLightbox(null)}
        />
      )}
    </section>
  );
};

export default Projects;
