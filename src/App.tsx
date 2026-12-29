import { useCallback, useEffect, useState } from 'react';
import { noirSynth } from './audio/noirSynth';
import { AboutSection } from './components/AboutSection';
import { CustomCursor } from './components/CustomCursor';
import { FilmGrain } from './components/FilmGrain';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { LatestRelease } from './components/LatestRelease';
import { MarqueeTicker } from './components/MarqueeTicker';
import { SelectedVisuals } from './components/SelectedVisuals';
import { VisualLightbox } from './components/VisualLightbox';
import { ALBUM_TRACKS } from './data/noirData';

const DEFAULT_TRACK_INDEX = 3; // 04. CONCRETE ECHOES
const DEFAULT_ELAPSED = 74; // 01:14 matching the Stitch design preview state

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [isPlayerOpen, setIsPlayerOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(DEFAULT_TRACK_INDEX);
  const [elapsedSeconds, setElapsedSeconds] = useState(DEFAULT_ELAPSED);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [selectedVisualIndex, setSelectedVisualIndex] = useState<number | null>(null);

  // Track active navigation link on scroll
  useEffect(() => {
    const sectionIds = ['home', 'music', 'visuals', 'about'];
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0 || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Stop audio synthesizer on unmount
  useEffect(() => {
    return () => {
      noirSynth.stop();
    };
  }, []);

  // Advance playback timer and auto-advance tracks
  useEffect(() => {
    if (!isPlaying) return;

    const timer = window.setInterval(() => {
      setElapsedSeconds((prev) => {
        const track = ALBUM_TRACKS[currentTrackIndex];
        if (prev + 1 >= track.durationSeconds) {
          const nextIdx = (currentTrackIndex + 1) % ALBUM_TRACKS.length;
          setCurrentTrackIndex(nextIdx);
          noirSynth.start(ALBUM_TRACKS[nextIdx]);
          return 0;
        }
        return prev + 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [isPlaying, currentTrackIndex]);

  const handleToggleListen = useCallback(() => {
    if (!isPlayerOpen) {
      setIsPlayerOpen(true);
      setIsPlaying(true);
      noirSynth.start(ALBUM_TRACKS[currentTrackIndex]);
      return;
    }

    if (isPlaying) {
      setIsPlaying(false);
      noirSynth.stop();
    } else {
      setIsPlaying(true);
      noirSynth.start(ALBUM_TRACKS[currentTrackIndex]);
    }
  }, [isPlayerOpen, isPlaying, currentTrackIndex]);

  const handleSelectTrack = useCallback(
    (index: number) => {
      setIsPlayerOpen(true);
      if (index === currentTrackIndex && isPlaying) {
        setIsPlaying(false);
        noirSynth.stop();
        return;
      }
      setCurrentTrackIndex(index);
      setElapsedSeconds(0);
      setIsPlaying(true);
      noirSynth.start(ALBUM_TRACKS[index]);
    },
    [currentTrackIndex, isPlaying]
  );

  const handlePrevTrack = useCallback(() => {
    const prevIdx = (currentTrackIndex - 1 + ALBUM_TRACKS.length) % ALBUM_TRACKS.length;
    setCurrentTrackIndex(prevIdx);
    setElapsedSeconds(0);
    if (isPlaying) {
      noirSynth.start(ALBUM_TRACKS[prevIdx]);
    }
  }, [currentTrackIndex, isPlaying]);

  const handleNextTrack = useCallback(() => {
    const nextIdx = (currentTrackIndex + 1) % ALBUM_TRACKS.length;
    setCurrentTrackIndex(nextIdx);
    setElapsedSeconds(0);
    if (isPlaying) {
      noirSynth.start(ALBUM_TRACKS[nextIdx]);
    }
  }, [currentTrackIndex, isPlaying]);

  const handleToggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      noirSynth.setMuted(next);
      return next;
    });
  }, []);

  return (
    <>
      <CustomCursor />
      <FilmGrain />

      <div className="min-h-screen flex flex-col bg-surface text-on-surface relative">
        <Header activeSection={activeSection} />

        <main className="flex-1">
          <Hero />
          <MarqueeTicker />
          <LatestRelease
            isPlayerOpen={isPlayerOpen}
            isPlaying={isPlaying}
            isMuted={isMuted}
            currentTrackIndex={currentTrackIndex}
            elapsedSeconds={elapsedSeconds}
            isDetailsOpen={isDetailsOpen}
            onToggleListen={handleToggleListen}
            onToggleDetails={() => setIsDetailsOpen((prev) => !prev)}
            onSelectTrack={handleSelectTrack}
            onPrevTrack={handlePrevTrack}
            onNextTrack={handleNextTrack}
            onSeek={setElapsedSeconds}
            onToggleMute={handleToggleMute}
          />
          <SelectedVisuals onSelectVisual={setSelectedVisualIndex} />
          <AboutSection />
        </main>

        <Footer />
      </div>

      <VisualLightbox
        selectedIndex={selectedVisualIndex}
        onClose={() => setSelectedVisualIndex(null)}
        onNavigate={setSelectedVisualIndex}
      />
    </>
  );
}
