import { useEffect, useMemo } from 'react';
import { BROCHURE_PDF_URL, getBrochureSlides } from '../data/summitData';

interface BrochureViewerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function BrochureViewer({ isOpen, onClose }: BrochureViewerProps) {
  const slides = useMemo(() => getBrochureSlides(), []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen) {
      document.documentElement.style.overflow = 'hidden';
    } else {
      document.documentElement.style.overflow = '';
    }
    return () => {
      document.documentElement.style.overflow = '';
    };
  }, [isOpen]);

  const handleDownloadBrochure = () => {
    const link = document.createElement('a');
    link.href = BROCHURE_PDF_URL;
    link.download = 'GLOBAL_DIPLOMATIC_SUMMIT_BROCHURE.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div
      id="broViewer"
      className={isOpen ? 'open' : undefined}
      aria-hidden={isOpen ? 'false' : 'true'}
    >
      <div className="bro-bar">
        <strong>GDS Brochure</strong>
        <span>
          <button id="broDl" type="button" onClick={handleDownloadBrochure}>
            Download PDF
          </button>
          <button
            id="broClose"
            type="button"
            aria-label="Close brochure"
            onClick={onClose}
          >
            ✕
          </button>
        </span>
      </div>
      <p className="bro-hint">Scroll to read · pinch to zoom</p>
      <div id="broPages" className="bro-pages">
        {slides.map((slide) => (
          <img
            key={slide.pageNumber}
            src={slide.imageSrc}
            alt={`Brochure page ${slide.pageNumber} — ${slide.title}`}
            loading="eager"
            decoding="async"
          />
        ))}
      </div>
    </div>
  );
}
