import { useEffect, useMemo } from 'react';
import {
  BROCHURE_PDF_URL,
  HANDBOOK_PDF_URL,
  getBrochureSlides,
  getHandbookSlides,
} from '../data/summitData';

export type DocumentType = 'brochure' | 'handbook' | null;

interface BrochureViewerProps {
  activeDocument: DocumentType;
  onClose: () => void;
}

export function BrochureViewer({
  activeDocument,
  onClose,
}: BrochureViewerProps) {
  const brochureSlides = useMemo(() => getBrochureSlides(), []);
  const handbookSlides = useMemo(() => getHandbookSlides(), []);

  const isOpen = activeDocument !== null;
  const isHandbook = activeDocument === 'handbook';
  const slides = isHandbook ? handbookSlides : brochureSlides;
  const title = isHandbook ? 'GDS Delegate Handbook' : 'GDS Brochure';
  const pdfUrl = isHandbook ? HANDBOOK_PDF_URL : BROCHURE_PDF_URL;
  const downloadFilename = isHandbook
    ? 'GDS_2026_Delegate_Gift_Kit.pdf'
    : 'GLOBAL_DIPLOMATIC_SUMMIT_BROCHURE.pdf';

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
      const viewerEl = document.getElementById('broViewer');
      if (viewerEl) {
        viewerEl.scrollTop = 0;
      }
    } else {
      document.documentElement.style.overflow = '';
    }
    return () => {
      document.documentElement.style.overflow = '';
    };
  }, [isOpen, activeDocument]);

  const handleDownloadPdf = () => {
    const link = document.createElement('a');
    link.href = pdfUrl;
    link.download = downloadFilename;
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
        <strong>{title}</strong>
        <span>
          <button id="broDl" type="button" onClick={handleDownloadPdf}>
            Download PDF
          </button>
          <button
            id="broClose"
            type="button"
            aria-label="Close document"
            onClick={onClose}
          >
            ✕
          </button>
        </span>
      </div>
      <p className="bro-hint">Scroll to read · pinch to zoom</p>
      <div
        id="broPages"
        className={`bro-pages ${isHandbook ? 'bro-pages-portrait' : ''}`}
      >
        {slides.map((slide) => (
          <img
            key={`${activeDocument || 'doc'}-${slide.pageNumber}`}
            src={slide.imageSrc}
            alt={`${title} page ${slide.pageNumber} — ${slide.title}`}
            loading="eager"
            decoding="async"
          />
        ))}
      </div>
    </div>
  );
}
