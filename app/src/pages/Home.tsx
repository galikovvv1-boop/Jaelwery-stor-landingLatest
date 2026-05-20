import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import VortexGallery from "@/lib/VortexGallery";
import {
  siteConfig,
  navigationConfig,
  galleryConfig,
} from "@/config";
import ImageDetailOverlay from "@/components/ImageDetailOverlay";

export default function Home() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const vortexRef = useRef<VortexGallery | null>(null);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  const images = galleryConfig.images;
  const hasImages = images.length > 0;

  useEffect(() => {
    if (!canvasRef.current || !hasImages) return;

    const vortex = new VortexGallery(
      canvasRef.current,
      images.map((i) => i.src)
    );
    vortexRef.current = vortex;

    return () => {
      vortex.destroy();
    };
  }, [hasImages, images]);

  useEffect(() => {
    vortexRef.current?.setPaused(selectedIdx !== null);
  }, [selectedIdx]);

  if (!hasImages) return null;

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const vortex = vortexRef.current;
    const canvas = canvasRef.current;
    if (!vortex || !canvas) return;
    const idx = vortex.pickAtScreen(
      e.clientX,
      e.clientY,
      canvas.getBoundingClientRect()
    );
    if (idx !== null) {
      setSelectedIdx(idx);
    }
  };

  return (
    <div
      style={{
        position: "relative",
        width: "100vw",
        height: "100vh",
        overflow: "hidden",
        background: "#050401",
      }}
    >
      {/* WebGL Canvas — the entire page is the vortex */}
      <canvas
        ref={canvasRef}
        onClick={handleCanvasClick}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          zIndex: 1,
          cursor: "pointer",
        }}
      />

      {/* UI Overlay */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          zIndex: 10,
          pointerEvents: "none",
        }}
      >
        {/* Top-left Logo */}
        {siteConfig.brandName && (
          <div
            style={{
              position: "absolute",
              top: "24px",
              left: "32px",
              fontFamily: "'Cormorant Garamond', 'Times New Roman', serif",
              fontSize: "20px",
              fontWeight: 400,
              color: "#F5F5F0",
              letterSpacing: "0.12em",
              pointerEvents: "auto",
              cursor: "default",
              transition: "opacity 0.3s ease",
              zIndex: 20,
            }}
            onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.6")}
            onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
          >
            {siteConfig.brandName}
          </div>
        )}

        {/* Top-right Info */}
        {navigationConfig.infoLinkLabel && (
          <Link
            to="/info"
            style={{
              position: "absolute",
              top: "24px",
              right: "32px",
              fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
              fontSize: "14px",
              fontWeight: 300,
              color: "#8A8A8A",
              textDecoration: "none",
              pointerEvents: "auto",
              transition: "opacity 0.3s ease, color 0.3s ease",
              letterSpacing: "0.04em",
              zIndex: 20,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.opacity = "0.8";
              e.currentTarget.style.color = "#D4AF37";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.opacity = "1";
              e.currentTarget.style.color = "#8A8A8A";
            }}
          >
            {navigationConfig.infoLinkLabel}
          </Link>
        )}

        {/* Center tagline */}
        <div
          style={{
            position: "absolute",
            bottom: "56px",
            left: "50%",
            transform: "translateX(-50%)",
            textAlign: "center",
            pointerEvents: "none",
            zIndex: 20,
          }}
        >
          <p
            style={{
              fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
              fontSize: "11px",
              fontWeight: 400,
              color: "#8A8A8A",
              opacity: 0.6,
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              margin: 0,
              animation: "fadeInUp 1s ease 0.5s both",
            }}
          >
            Пролистывайте, чтобы исследовать
          </p>
        </div>

        {/* Footer */}
        {siteConfig.copyright && (
          <div
            style={{
              position: "absolute",
              bottom: "20px",
              left: "50%",
              transform: "translateX(-50%)",
              fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
              fontSize: "11px",
              fontWeight: 400,
              color: "#8A8A8A",
              opacity: 0.4,
              letterSpacing: "0.04em",
              animation: "pulse-gold 3s ease-in-out infinite",
            }}
          >
            {siteConfig.copyright}
          </div>
        )}
      </div>

      <ImageDetailOverlay
        image={selectedIdx !== null ? images[selectedIdx] : null}
        onClose={() => setSelectedIdx(null)}
      />
    </div>
  );
}
