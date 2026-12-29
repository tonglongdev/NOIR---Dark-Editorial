import { VISUAL_WORKS, VisualItem } from '../data/noirData';
import { useReveal } from '../hooks/useReveal';
import { ResilientImage } from './ResilientImage';

interface SelectedVisualsProps {
  onSelectVisual: (index: number) => void;
}

function VisualCard({
  item,
  index,
  onSelect,
}: {
  item: VisualItem;
  index: number;
  onSelect: (idx: number) => void;
}) {
  const reveal = useReveal<HTMLDivElement>();

  return (
    <div
      ref={reveal.ref}
      className={`${item.gridClass} reveal-item ${reveal.isVisible ? 'is-visible' : ''}`}
    >
      <button
        type="button"
        onClick={() => onSelect(index)}
        className="w-full text-left group block bg-surface-container-low border border-outline-variant rounded-none transition-colors duration-state-change ease-state-change hover:border-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary cursor-pointer"
      >
        <div className={`${item.aspectClass} bg-surface-container overflow-hidden relative`}>
          <ResilientImage
            src={item.imageUrl}
            alt={item.imageAlt}
            fallbackLabel={item.title}
            className="w-full h-full object-cover transition-transform duration-image-zoom ease-image-zoom group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-surface/0 group-hover:bg-surface/20 transition-colors duration-state-change pointer-events-none" />
        </div>
        <div className="p-gutter-lg flex flex-wrap items-center justify-between gap-gutter-md border-t border-outline-variant">
          <h3 className="font-title text-title-lg text-on-surface group-hover:text-primary transition-colors duration-state-change">
            {item.title}
          </h3>
          <span className="font-label text-label-sm text-on-surface-variant uppercase">
            {item.meta}
          </span>
        </div>
      </button>
    </div>
  );
}

export function SelectedVisuals({ onSelectVisual }: SelectedVisualsProps) {
  const headerReveal = useReveal<HTMLDivElement>();

  return (
    <section
      id="visuals"
      className="py-section px-gutter-lg md:px-page-margin border-b border-outline-variant"
    >
      <div className="max-w-screen-2xl mx-auto">
        <div
          ref={headerReveal.ref}
          className={`flex flex-wrap items-end justify-between gap-gutter-lg mb-gutter-2xl reveal-item ${
            headerReveal.isVisible ? 'is-visible' : ''
          }`}
        >
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-label text-label-sm text-primary uppercase">
              02 // ARCHIVE
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface uppercase">
              SELECTED VISUALS
            </h2>
          </div>
          <p className="font-body text-body-md text-on-surface-variant max-w-sm text-pretty">
            35mm stills, warehouse performance films, and late-night studio documentation.
          </p>
        </div>

        {/* Asymmetric Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {VISUAL_WORKS.map((work, index) => (
            <VisualCard
              key={work.id}
              item={work}
              index={index}
              onSelect={onSelectVisual}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
