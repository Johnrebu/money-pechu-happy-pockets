// No live market data source is configured yet: values are clearly labelled placeholders.
const indices = ["NIFTY 50", "SENSEX", "NIFTY BANK", "GOLD (10g)", "SILVER (1kg)", "USD/INR"];

export function MarketTicker() {
  return (
    <div className="border-t border-border bg-ink text-ink-foreground">
      <div className="mx-auto flex max-w-7xl items-center gap-6 overflow-x-auto px-4 py-2 text-xs">
        <span className="shrink-0 font-bold uppercase tracking-wider text-primary">Live Markets</span>
        {indices.map((name) => (
          <span key={name} className="flex shrink-0 items-center gap-2">
            <span className="font-semibold">{name}</span>
            <span className="text-ink-foreground/50">— —</span>
          </span>
        ))}
        <span className="ml-auto shrink-0 italic text-ink-foreground/50">Data feed not connected</span>
      </div>
    </div>
  );
}
