import { NOIR_IMAGES } from '../data/noirData';
import { ResilientImage } from './ResilientImage';

export function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[calc(100svh-73px)] flex flex-col justify-between px-gutter-lg md:px-page-margin pt-gutter-xl pb-gutter-2xl overflow-hidden border-b border-outline-variant"
    >
      {/* Floating Top Metadata Row */}
      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm sm:gap-gutter-md items-baseline max-w-screen-2xl mx-auto w-full">
        <span className="font-label text-label-sm text-on-surface-variant uppercase">
          INDEPENDENT ARTIST
        </span>
        <span className="font-label text-label-sm text-on-surface-variant uppercase sm:text-center">
          BASED IN LONDON
        </span>
        <span className="font-label text-label-sm text-primary uppercase sm:text-right">
          NEW ERA 2026
        </span>
      </div>

      {/* Asymmetrical Editorial Portrait + Monumental NOIR Wordmark */}
      <div className="relative z-10 max-w-screen-2xl mx-auto w-full my-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-end">
        <div className="lg:col-span-6 flex flex-col gap-gutter-xl order-2 lg:order-1">
          <h1 className="font-display text-[clamp(4rem,11vw,10rem)] leading-[0.88] tracking-[-0.04em] font-extrabold text-on-surface uppercase select-none">
            NOIR
          </h1>

          <p className="font-body text-body-lg text-on-surface-variant max-w-md text-pretty">
            Sub-bass architecture, industrial percussion, and nocturnal soundscapes sculpted in East London.
          </p>

          <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
            <a
              href="#music"
              className="inline-flex items-center justify-center px-gutter-xl py-gutter-md bg-primary text-on-primary font-label text-label-lg uppercase tracking-widest rounded-none whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change hover:bg-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
            >
              EXPLORE THE NEW ALBUM
            </a>
          </div>
        </div>

        <div className="lg:col-span-6 order-1 lg:order-2">
          <div className="relative border border-outline-variant bg-surface-container-low overflow-hidden aspect-[3/4] max-h-[680px] w-full group">
            <ResilientImage
              src={NOIR_IMAGES.heroPortrait}
              alt="NOIR black and white editorial studio portrait"
              fallbackLabel="PORTRAIT 01"
              className="w-full h-full object-cover transition-transform duration-image-zoom ease-image-zoom group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface/85 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-gutter-md left-gutter-md right-gutter-md flex items-center justify-between gap-gutter-md">
              <span className="font-label text-label-sm text-on-surface uppercase">
                ARCHIVE // PORTRAIT 01
              </span>
              <span className="font-label text-label-sm text-primary uppercase tabular-nums">
                51.5074° N, 0.1278° W
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
