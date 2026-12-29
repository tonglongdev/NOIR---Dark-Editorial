interface HeaderProps {
  activeSection: string;
}

const NAV_ITEMS = [
  { id: 'home', label: 'HOME', href: '#home' },
  { id: 'music', label: 'MUSIC', href: '#music' },
  { id: 'visuals', label: 'VISUALS', href: '#visuals' },
  { id: 'about', label: 'ABOUT', href: '#about' },
];

export function Header({ activeSection }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 bg-surface/95 backdrop-blur-sm border-b border-outline-variant">
      <div className="max-w-screen-2xl mx-auto px-gutter-lg md:px-page-margin py-gutter-md flex items-center justify-between gap-gutter-md md:gap-gutter-xl">
        <a
          href="#home"
          className="font-display text-[26px] md:text-headline-md text-on-surface tracking-tighter uppercase whitespace-nowrap shrink-0 hover:text-primary transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
        >
          NOIR
        </a>

        <nav
          aria-label="Primary navigation"
          className="flex items-center gap-gutter-md sm:gap-gutter-lg md:gap-gutter-2xl"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={`font-label text-[12px] sm:text-label-lg uppercase whitespace-nowrap shrink-0 transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary ${
                  isActive
                    ? 'text-primary'
                    : 'text-on-surface hover:text-primary'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-gutter-sm shrink-0">
          <span className="inline-block w-2 h-2 bg-primary" aria-hidden="true" />
          <span className="font-label text-label-sm text-on-surface-variant uppercase whitespace-nowrap">
            LDN // STUDIO ACTIVE
          </span>
        </div>
      </div>
    </header>
  );
}
