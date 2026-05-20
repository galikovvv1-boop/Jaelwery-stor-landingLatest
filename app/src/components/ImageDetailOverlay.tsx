import { useEffect } from "react";
import type { ImageItem } from "@/config";
import { overlayConfig } from "@/config";

interface Props {
  image: ImageItem | null;
  onClose: () => void;
}

export default function ImageDetailOverlay({ image, onClose }: Props) {
  useEffect(() => {
    if (!image) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [image, onClose]);

  const open = !!image;

  const eyebrow =
    image && image.category
      ? overlayConfig.frameDetailLabel
        ? `${image.category} \u2014 ${overlayConfig.frameDetailLabel}`
        : image.category
      : "";

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(5, 4, 1, 0.94)",
        backdropFilter: "blur(12px)",
        zIndex: 100,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "64px",
        opacity: open ? 1 : 0,
        pointerEvents: open ? "auto" : "none",
        transition: "opacity 0.35s cubic-bezier(0.22, 1, 0.36, 1)",
      }}
    >
      {image && (
        <div
          onClick={(e) => e.stopPropagation()}
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(0, 1.4fr) minmax(320px, 0.9fr)",
            gap: "56px",
            maxWidth: "1520px",
            width: "100%",
            maxHeight: "100%",
            alignItems: "center",
            transform: open ? "scale(1)" : "scale(0.95)",
            transition: "transform 0.4s cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          {/* Image */}
          <div
            style={{
              position: "relative",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              maxHeight: "calc(100vh - 128px)",
            }}
          >
            <img
              src={image.src}
              alt={image.title}
              style={{
                display: "block",
                maxWidth: "100%",
                maxHeight: "calc(100vh - 128px)",
                objectFit: "contain",
                boxShadow: "0 40px 100px rgba(0,0,0,0.7)",
              }}
            />
          </div>

          {/* Text panel */}
          <div
            style={{
              color: "#F5F5F0",
              fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
              display: "flex",
              flexDirection: "column",
              gap: "24px",
              maxHeight: "calc(100vh - 128px)",
              overflow: "auto",
            }}
          >
            {eyebrow && (
              <p
                style={{
                  fontSize: "11px",
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  opacity: 0.55,
                  margin: 0,
                  color: "#D4AF37",
                }}
              >
                {eyebrow}
              </p>
            )}

            {image.title && (
              <h2
                style={{
                  fontFamily: "'Cormorant Garamond', 'Times New Roman', serif",
                  fontSize: "clamp(28px, 2.6vw, 40px)",
                  fontWeight: 400,
                  lineHeight: 1.15,
                  letterSpacing: "-0.01em",
                  margin: 0,
                }}
              >
                {image.title}
              </h2>
            )}

            {image.description && (
              <p
                style={{
                  fontFamily: "'Cormorant Garamond', 'Times New Roman', serif",
                  fontSize: "18px",
                  lineHeight: 1.65,
                  color: "rgba(245,245,240,0.85)",
                  margin: 0,
                }}
              >
                {image.description}
              </p>
            )}

            {(overlayConfig.fileLabel || overlayConfig.seriesLabel) && (
              <div
                style={{
                  marginTop: "8px",
                  paddingTop: "20px",
                  borderTop: "1px solid rgba(212,175,55,0.25)",
                  display: "grid",
                  gridTemplateColumns: "110px 1fr",
                  rowGap: "8px",
                  fontSize: "13px",
                  opacity: 0.75,
                }}
              >
                {overlayConfig.fileLabel && (
                  <>
                    <span style={{ opacity: 0.6 }}>
                      {overlayConfig.fileLabel}
                    </span>
                    <span style={{ fontFamily: "monospace" }}>
                      {image.src.split("/").pop()}
                    </span>
                  </>
                )}
                {overlayConfig.seriesLabel && (
                  <>
                    <span style={{ opacity: 0.6 }}>
                      {overlayConfig.seriesLabel}
                    </span>
                    <span>{image.title.split(" \u2014 ")[0]}</span>
                  </>
                )}
              </div>
            )}

            {overlayConfig.closeLabel && (
              <button
                onClick={onClose}
                style={{
                  alignSelf: "flex-start",
                  marginTop: "16px",
                  background: "transparent",
                  color: "#D4AF37",
                  border: "1px solid #D4AF37",
                  padding: "10px 22px",
                  fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
                  fontSize: "13px",
                  letterSpacing: "0.04em",
                  cursor: "pointer",
                  transition: "background 0.2s ease, color 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "#D4AF37";
                  e.currentTarget.style.color = "#050401";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "transparent";
                  e.currentTarget.style.color = "#D4AF37";
                }}
              >
                {overlayConfig.closeLabel}
              </button>
            )}
          </div>
        </div>
      )}

      {/* Close X (always in corner) */}
      <button
        onClick={onClose}
        aria-label="Close"
        style={{
          position: "fixed",
          top: "24px",
          right: "32px",
          background: "transparent",
          border: "none",
          color: "#F5F5F0",
          fontSize: "28px",
          lineHeight: 1,
          cursor: "pointer",
          padding: "8px 12px",
          opacity: 0.7,
          transition: "opacity 0.2s ease, color 0.2s ease",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.opacity = "1";
          e.currentTarget.style.color = "#D4AF37";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.opacity = "0.7";
          e.currentTarget.style.color = "#F5F5F0";
        }}
      >
        \u00d7
      </button>
    </div>
  );
}
