const TICKER_ITEMS = [
  { text: 'AFTER THE SILENCE', highlight: true },
  { text: 'OUT 12.12.2026', highlight: false },
  { text: '11 TRACKS', highlight: false },
  { text: 'INDEPENDENT LONDON LABEL', highlight: false },
];

function TickerGroup({ ariaHidden = false }: { ariaHidden?: boolean }) {
  return (
    <div
      className="flex items-center gap-gutter-xl px-gutter-lg whitespace-nowrap"
      aria-hidden={ariaHidden}
    >
      {TICKER_ITEMS.map((item) => (
        <div key={`${item.text}-${ariaHidden}`} className="flex items-center gap-gutter-xl">
          <span
            className={`font-label text-label-lg uppercase ${
              item.highlight ? 'text-primary' : 'text-on-surface'
            }`}
          >
            {item.text}
          </span>
          <span className="font-label text-label-lg text-on-surface-variant" aria-hidden="true">
            //
          </span>
        </div>
      ))}
    </div>
  );
}

export function MarqueeTicker() {
  return (
    <div
      className="border-b border-outline-variant bg-surface-container-low py-gutter-md overflow-hidden"
      aria-label="Release ticker"
    >
      <div className="animate-marquee">
        <TickerGroup />
        <TickerGroup ariaHidden />
        <TickerGroup ariaHidden />
        <TickerGroup ariaHidden />
      </div>
    </div>
  );
}
