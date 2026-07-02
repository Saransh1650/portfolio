import { useCallback, useEffect } from "react";
import { MediaItem } from "@/data/projects";

// Fullscreen media gallery, shared by Projects and Experience.
export default function Lightbox({
  title,
  media,
  index,
  onIndex,
  onClose,
}: {
  title: string;
  media: MediaItem[];
  index: number;
  onIndex: (i: number) => void;
  onClose: () => void;
}) {
  const item = media[index];
  const n = media.length;

  const go = useCallback(
    (dir: number) => onIndex((index + dir + n) % n),
    [index, n, onIndex]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [go, onClose]);

  const arrowStyle: React.CSSProperties = {
    flexShrink: 0,
    width: "44px",
    height: "44px",
    borderRadius: "50%",
    border: "1px solid var(--border)",
    background: "rgba(20,20,20,0.7)",
    color: "var(--text-primary)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    transition: "border-color 0.2s ease, color 0.2s ease",
  };

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 1000,
        background: "rgba(0,0,0,0.86)",
        backdropFilter: "blur(10px)",
        display: "flex",
        flexDirection: "column",
        padding: "20px",
      }}
    >
      {/* Header */}
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "16px",
          maxWidth: "1100px",
          width: "100%",
          margin: "0 auto",
          marginBottom: "12px",
        }}
      >
        <div style={{ display: "flex", alignItems: "baseline", gap: "12px", minWidth: 0 }}>
          <span
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "0.95rem",
              fontWeight: 600,
              color: "var(--text-primary)",
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {title}
          </span>
          <span
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "0.75rem",
              color: "var(--text-muted)",
              flexShrink: 0,
            }}
          >
            {index + 1} / {n}
          </span>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          style={{ ...arrowStyle, width: "38px", height: "38px" }}
        >
          <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* Stage */}
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          flex: 1,
          minHeight: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "14px",
          maxWidth: "1100px",
          width: "100%",
          margin: "0 auto",
        }}
      >
        {n > 1 && (
          <button type="button" onClick={() => go(-1)} aria-label="Previous" style={arrowStyle}>
            <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
        )}

        <div
          style={{
            flex: 1,
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            minWidth: 0,
          }}
        >
          {item.type === "video" ? (
            <video
              key={item.src}
              src={item.src}
              poster={item.poster}
              controls
              autoPlay
              muted
              loop
              playsInline
              style={{
                maxHeight: "100%",
                maxWidth: "100%",
                borderRadius: "10px",
                boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
              }}
            />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={item.src}
              src={item.src}
              alt={`${title} screenshot ${index + 1}`}
              style={{
                maxHeight: "100%",
                maxWidth: "100%",
                objectFit: "contain",
                borderRadius: "10px",
                boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
              }}
            />
          )}
        </div>

        {n > 1 && (
          <button type="button" onClick={() => go(1)} aria-label="Next" style={arrowStyle}>
            <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        )}
      </div>

      {/* Thumbnail strip */}
      {n > 1 && (
        <div
          onClick={(e) => e.stopPropagation()}
          style={{
            display: "flex",
            gap: "8px",
            overflowX: "auto",
            padding: "14px 4px 4px",
            maxWidth: "1100px",
            width: "100%",
            margin: "0 auto",
          }}
        >
          {media.map((m, i) => (
            <button
              type="button"
              key={m.src}
              onClick={() => onIndex(i)}
              aria-label={`Go to media ${i + 1}`}
              style={{
                position: "relative",
                flexShrink: 0,
                width: "46px",
                height: "64px",
                borderRadius: "6px",
                overflow: "hidden",
                padding: 0,
                cursor: "pointer",
                background: "var(--muted)",
                border: i === index ? "2px solid var(--accent)" : "1px solid var(--border)",
                opacity: i === index ? 1 : 0.55,
                transition: "opacity 0.2s ease, border-color 0.2s ease",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={m.type === "video" ? m.poster : m.src}
                alt=""
                loading="lazy"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
              {m.type === "video" && (
                <span
                  style={{
                    position: "absolute",
                    inset: 0,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    pointerEvents: "none",
                  }}
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="#fff" style={{ filter: "drop-shadow(0 1px 2px rgba(0,0,0,0.6))" }}>
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </span>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
