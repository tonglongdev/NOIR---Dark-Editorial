import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { VISUAL_WORKS } from '../data/noirData';
import { ResilientImage } from './ResilientImage';

interface VisualLightboxProps {
  selectedIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export function VisualLightbox({
  selectedIndex,
  onClose,
  onNavigate,
}: VisualLightboxProps) {
  const isOpen = selectedIndex !== null;
  const item = selectedIndex !== null ? VISUAL_WORKS[selectedIndex] : null;

  useEffect(() => {
    if (!isOpen || selectedIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        onNavigate((selectedIndex + 1) % VISUAL_WORKS.length);
      } else if (e.key === 'ArrowLeft') {
        onNavigate((selectedIndex - 1 + VISUAL_WORKS.length) % VISUAL_WORKS.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, selectedIndex, onClose, onNavigate]);

  if (!isOpen || !item || selectedIndex === null) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      className="fixed inset-0 z-50 bg-surface/95 backdrop-blur-sm flex flex-col justify-between p-gutter-lg md:p-page-margin overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {/* Top Bar */}
      <div className="max-w-screen-2xl mx-auto w-full flex items-center justify-between gap-gutter-md pb-gutter-lg border-b border-outline-variant">
        <div className="flex items-center gap-gutter-md min-w-0">
          <span className="font-label text-label-sm text-primary uppercase tabular-nums shrink-0">
            0{selectedIndex + 1} / 0{VISUAL_WORKS.length}
          </span>
          <span className="font-label text-label-sm text-on-surface-variant uppercase truncate">
            {item.meta}
          </span>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close archive viewer"
          className="inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-sm border border-outline text-on-surface font-label text-label-sm uppercase hover:border-primary hover:text-primary transition-colors cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary shrink-0"
        >
          <span>CLOSE</span>
          <X className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      {/* Main Content */}
      <div className="max-w-screen-2xl mx-auto w-full my-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-2xl items-center">
        <div className="lg:col-span-8">
          <div className="border border-outline-variant bg-surface-container-low overflow-hidden max-h-[68vh] flex items-center justify-center">
            <ResilientImage
              src={item.imageUrl}
              alt={item.imageAlt}
              fallbackLabel={item.title}
              className="w-full h-full max-h-[68vh] object-contain"
            />
          </div>
        </div>

        <div className="lg:col-span-4 flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-label text-label-sm text-primary uppercase">
              {item.category} // {item.year}
            </span>
            <h2
              id="lightbox-title"
              className="font-display text-headline-lg-mobile md:text-headline-lg text-on-surface uppercase text-balance"
            >
              {item.title}
            </h2>
          </div>

          <p className="font-body text-body-md text-on-surface-variant text-pretty">
            {item.description}
          </p>

          <div className="border-t border-outline-variant pt-gutter-md flex flex-col gap-gutter-sm">
            <div>
              <span className="block font-label text-[11px] text-on-surface-variant uppercase">
                LOCATION
              </span>
              <span className="font-label text-label-sm text-on-surface uppercase">
                {item.location}
              </span>
            </div>
            <div>
              <span className="block font-label text-[11px] text-on-surface-variant uppercase">
                CREDITS &amp; MEDIUM
              </span>
              <span className="font-label text-label-sm text-on-surface uppercase">
                {item.credits}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="max-w-screen-2xl mx-auto w-full flex items-center justify-between gap-gutter-md pt-gutter-lg border-t border-outline-variant">
        <button
          type="button"
          onClick={() =>
            onNavigate((selectedIndex - 1 + VISUAL_WORKS.length) % VISUAL_WORKS.length)
          }
          className="inline-flex items-center gap-gutter-sm font-label text-label-sm text-on-surface hover:text-primary uppercase transition-colors cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
        >
          <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          <span>PREVIOUS WORK</span>
        </button>

        <span className="hidden sm:inline font-label text-[11px] text-on-surface-variant uppercase">
          USE ARROW KEYS OR ESC
        </span>

        <button
          type="button"
          onClick={() => onNavigate((selectedIndex + 1) % VISUAL_WORKS.length)}
          className="inline-flex items-center gap-gutter-sm font-label text-label-sm text-on-surface hover:text-primary uppercase transition-colors cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
        >
          <span>NEXT WORK</span>
          <ChevronRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
