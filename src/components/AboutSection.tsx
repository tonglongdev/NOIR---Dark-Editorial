import { NOIR_IMAGES } from '../data/noirData';
import { useReveal } from '../hooks/useReveal';
import { ResilientImage } from './ResilientImage';

export function AboutSection() {
  const kickerReveal = useReveal<HTMLDivElement>();
  const textReveal = useReveal<HTMLDivElement>();
  const portraitReveal = useReveal<HTMLDivElement>();

  return (
    <section
      id="about"
      className="py-section px-gutter-lg md:px-page-margin border-b border-outline-variant bg-surface-container-low"
    >
      <div className="max-w-screen-2xl mx-auto">
        <div
          ref={kickerReveal.ref}
          className={`mb-gutter-2xl reveal-item ${kickerReveal.isVisible ? 'is-visible' : ''}`}
        >
          <span className="font-label text-label-sm text-primary uppercase">
            03 // ABOUT THE ARTIST
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-2xl items-start">
          {/* Oversized Quote & Bio Column */}
          <div
            ref={textReveal.ref}
            className={`lg:col-span-7 flex flex-col gap-gutter-2xl reveal-item ${
              textReveal.isVisible ? 'is-visible' : ''
            }`}
          >
            <blockquote className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
              “I make music for the things we cannot explain.”
            </blockquote>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-xl pt-gutter-lg border-t border-outline-variant">
              <p className="font-body text-body-lg text-on-surface-variant text-pretty">
                Working outside conventional genre boundaries, NOIR merges raw analog synthesis, field recordings from London’s industrial corridors, and austere vocal fragments.
              </p>
              <p className="font-body text-body-lg text-on-surface-variant text-pretty">
                Every release is conceived as a complete visual and sonic object—stripped of ornament, built for dark rooms, and pressed independently.
              </p>
            </div>
          </div>

          {/* Editorial Portrait Column */}
          <div
            ref={portraitReveal.ref}
            className={`lg:col-span-5 reveal-item ${portraitReveal.isVisible ? 'is-visible' : ''}`}
          >
            <div className="border border-outline-variant bg-surface overflow-hidden aspect-[3/4] group">
              <ResilientImage
                src={NOIR_IMAGES.aboutPortrait}
                alt="Intimate black and white profile portrait of NOIR"
                fallbackLabel="ABOUT PORTRAIT"
                className="w-full h-full object-cover transition-transform duration-image-zoom ease-image-zoom group-hover:scale-105"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
