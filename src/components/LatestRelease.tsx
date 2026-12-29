import { Pause, Play, SkipBack, SkipForward, Volume2, VolumeX } from 'lucide-react';
import { ALBUM_TRACKS, NOIR_IMAGES, TrackItem } from '../data/noirData';
import { useReveal } from '../hooks/useReveal';
import { ResilientImage } from './ResilientImage';

interface LatestReleaseProps {
  isPlayerOpen: boolean;
  isPlaying: boolean;
  isMuted: boolean;
  currentTrackIndex: number;
  elapsedSeconds: number;
  isDetailsOpen: boolean;
  onToggleListen: () => void;
  onToggleDetails: () => void;
  onSelectTrack: (index: number) => void;
  onPrevTrack: () => void;
  onNextTrack: () => void;
  onSeek: (seconds: number) => void;
  onToggleMute: () => void;
}

function formatTime(totalSeconds: number): string {
  const clamped = Math.max(0, Math.floor(totalSeconds));
  const m = Math.floor(clamped / 60);
  const s = clamped % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function LatestRelease({
  isPlayerOpen,
  isPlaying,
  isMuted,
  currentTrackIndex,
  elapsedSeconds,
  isDetailsOpen,
  onToggleListen,
  onToggleDetails,
  onSelectTrack,
  onPrevTrack,
  onNextTrack,
  onSeek,
  onToggleMute,
}: LatestReleaseProps) {
  const headerReveal = useReveal<HTMLDivElement>();
  const artReveal = useReveal<HTMLDivElement>();
  const contentReveal = useReveal<HTMLDivElement>();

  const currentTrack: TrackItem = ALBUM_TRACKS[currentTrackIndex] ?? ALBUM_TRACKS[3];
  const progressPct =
    currentTrack.durationSeconds > 0
      ? Math.min(100, (elapsedSeconds / currentTrack.durationSeconds) * 100)
      : 0;

  return (
    <section
      id="music"
      className="py-section px-gutter-lg md:px-page-margin border-b border-outline-variant"
    >
      <div className="max-w-screen-2xl mx-auto">
        <div
          ref={headerReveal.ref}
          className={`flex flex-wrap items-baseline justify-between gap-gutter-md mb-gutter-2xl reveal-item ${
            headerReveal.isVisible ? 'is-visible' : ''
          }`}
        >
          <span className="font-label text-label-sm text-primary uppercase">
            01 // LATEST RELEASE
          </span>
          <span className="font-label text-label-sm text-on-surface-variant uppercase tabular-nums">
            CAT. NOIR-004LP
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-2xl items-center">
          {/* Experimental Album Artwork */}
          <div
            ref={artReveal.ref}
            className={`lg:col-span-6 reveal-item ${artReveal.isVisible ? 'is-visible' : ''}`}
          >
            <div
              className={`relative border bg-surface-container-low overflow-hidden aspect-square group transition-colors duration-state-change ${
                isPlaying ? 'border-primary' : 'border-outline-variant'
              }`}
            >
              <ResilientImage
                src={NOIR_IMAGES.albumCover}
                alt="AFTER THE SILENCE experimental album artwork"
                fallbackLabel="AFTER THE SILENCE"
                className="w-full h-full object-cover transition-transform duration-image-zoom ease-image-zoom group-hover:scale-105"
              />
              {isPlaying && (
                <div className="absolute bottom-gutter-md right-gutter-md bg-surface/90 border border-primary px-gutter-md py-gutter-sm flex items-center gap-gutter-sm">
                  <div className="flex items-end gap-[3px] h-3" aria-hidden="true">
                    <span className="w-[2px] h-full bg-primary eq-bar" style={{ animationDelay: '0ms' }} />
                    <span className="w-[2px] h-full bg-primary eq-bar" style={{ animationDelay: '220ms' }} />
                    <span className="w-[2px] h-full bg-primary eq-bar" style={{ animationDelay: '110ms' }} />
                  </div>
                  <span className="font-label text-[11px] text-primary uppercase tracking-wider">
                    PLAYING {currentTrack.number}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Release Typography & Controls */}
          <div
            ref={contentReveal.ref}
            className={`lg:col-span-6 flex flex-col gap-gutter-xl reveal-item ${
              contentReveal.isVisible ? 'is-visible' : ''
            }`}
          >
            <div className="flex flex-col gap-gutter-md">
              <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface uppercase text-balance">
                AFTER THE SILENCE
              </h2>
              <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
                Eleven compositions recorded between midnight and first light on modular hardware, bowed metal, and quarter-inch magnetic tape.
              </p>
            </div>

            {/* Key Release Metadata */}
            <div className="grid grid-cols-2 border-y border-outline-variant py-gutter-lg gap-gutter-lg">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-on-surface-variant uppercase">
                  RELEASE DATE
                </span>
                <span className="font-title text-title-lg text-on-surface tabular-nums">
                  12.12.2026
                </span>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-on-surface-variant uppercase">
                  FORMAT
                </span>
                <span className="font-title text-title-lg text-primary tabular-nums">
                  11 TRACKS
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-gutter-md">
              <button
                type="button"
                onClick={onToggleListen}
                aria-pressed={isPlaying}
                className="inline-flex items-center gap-gutter-sm px-gutter-xl py-gutter-md bg-primary text-on-primary font-label text-label-lg uppercase tracking-widest rounded-none whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change hover:bg-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary cursor-pointer"
              >
                {isPlaying ? (
                  <Pause className="w-4 h-4 fill-current" aria-hidden="true" />
                ) : (
                  <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                )}
                <span>{isPlaying ? 'PAUSE PREVIEW' : 'LISTEN NOW'}</span>
              </button>

              <button
                type="button"
                onClick={onToggleDetails}
                aria-expanded={isDetailsOpen}
                aria-controls="album-tracklist"
                className={`inline-flex items-center justify-center px-gutter-xl py-gutter-md bg-transparent border font-label text-label-lg uppercase tracking-widest rounded-none whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary cursor-pointer ${
                  isDetailsOpen
                    ? 'border-primary text-primary'
                    : 'border-outline text-on-surface hover:border-primary hover:text-primary'
                }`}
              >
                {isDetailsOpen ? 'HIDE DETAILS' : 'VIEW DETAILS'}
              </button>
            </div>

            {/* Live Audio Preview Bar */}
            {isPlayerOpen && (
              <div
                id="audio-status"
                className="border border-primary bg-surface-container px-gutter-lg py-gutter-md flex flex-col gap-gutter-sm"
                role="region"
                aria-label="Audio preview player"
              >
                <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                  <div className="flex items-center gap-gutter-sm min-w-0">
                    <span
                      className={`inline-block w-2 h-2 shrink-0 ${
                        isPlaying ? 'bg-primary' : 'bg-on-surface-variant'
                      }`}
                      aria-hidden="true"
                    />
                    <span className="font-label text-label-sm text-on-surface uppercase truncate">
                      {isPlaying ? 'PREVIEWING:' : 'PAUSED:'} {currentTrack.number}. {currentTrack.title}
                    </span>
                  </div>
                  <div className="flex items-center gap-gutter-sm shrink-0">
                    <span className="font-label text-label-sm text-primary uppercase tabular-nums">
                      {formatTime(elapsedSeconds)} / {currentTrack.duration}
                    </span>
                  </div>
                </div>

                {/* Interactive Scrub Bar */}
                <button
                  type="button"
                  aria-label="Seek preview position"
                  onClick={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
                    onSeek(Math.floor(ratio * currentTrack.durationSeconds));
                  }}
                  className="w-full h-2 bg-surface-container-high relative cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                >
                  <div
                    className="h-full bg-primary transition-[width] duration-150"
                    style={{ width: `${progressPct}%` }}
                  />
                </button>

                {/* Transport Controls */}
                <div className="flex items-center justify-between pt-gutter-xs">
                  <div className="flex items-center gap-gutter-md">
                    <button
                      type="button"
                      onClick={onPrevTrack}
                      aria-label="Previous track"
                      className="text-on-surface-variant hover:text-primary transition-colors cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                    >
                      <SkipBack className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={onToggleListen}
                      aria-label={isPlaying ? 'Pause' : 'Play'}
                      className="text-primary hover:text-on-surface transition-colors cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                    >
                      {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current" />}
                    </button>
                    <button
                      type="button"
                      onClick={onNextTrack}
                      aria-label="Next track"
                      className="text-on-surface-variant hover:text-primary transition-colors cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                    >
                      <SkipForward className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center gap-gutter-md">
                    <span className="font-label text-[11px] text-on-surface-variant uppercase tabular-nums hidden sm:inline">
                      {currentTrack.bpm} BPM // SYNTH PREVIEW
                    </span>
                    <button
                      type="button"
                      onClick={onToggleMute}
                      aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
                      className="text-on-surface-variant hover:text-primary transition-colors cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                    >
                      {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Progressive Disclosure Tracklist */}
            {isDetailsOpen && (
              <div
                id="album-tracklist"
                className="border border-outline-variant bg-surface-container-low p-gutter-lg"
              >
                <div className="flex flex-wrap items-center justify-between gap-gutter-sm pb-gutter-sm mb-gutter-sm border-b border-outline-variant">
                  <span className="font-label text-label-sm text-primary uppercase">
                    TRACKLIST // 44:18
                  </span>
                  <span className="font-label text-label-sm text-on-surface-variant uppercase">
                    180G VINYL &amp; DIGITAL
                  </span>
                </div>
                <ol className="grid grid-cols-1 sm:grid-cols-2 gap-x-gutter-xl gap-y-gutter-xs font-label text-label-sm tabular-nums">
                  {ALBUM_TRACKS.map((track, idx) => {
                    const isActive = isPlayerOpen && currentTrackIndex === idx;
                    return (
                      <li
                        key={track.number}
                        className={
                          idx < ALBUM_TRACKS.length - 1
                            ? 'border-b border-outline-variant/50'
                            : ''
                        }
                      >
                        <button
                          type="button"
                          onClick={() => onSelectTrack(idx)}
                          className={`w-full flex items-center justify-between py-gutter-xs text-left transition-colors duration-state-change cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary ${
                            isActive
                              ? 'text-primary'
                              : 'text-on-surface hover:text-primary'
                          }`}
                        >
                          <span className="truncate pr-gutter-sm">
                            {track.number}. {track.title}
                          </span>
                          <span
                            className={`shrink-0 ${
                              isActive ? 'text-primary' : 'text-on-surface-variant'
                            }`}
                          >
                            {isActive && isPlaying ? 'PLAYING' : track.duration}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ol>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
