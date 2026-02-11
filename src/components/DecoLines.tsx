/** Decorative animated SVG lines for section backgrounds */

export function DiagonalAccent({ className = '' }: { className?: string }) {
  return (
    <svg
      className={`absolute pointer-events-none ${className}`}
      width="200"
      height="200"
      viewBox="0 0 200 200"
      fill="none"
    >
      <line x1="0" y1="200" x2="200" y2="0" className="stroke-accent/10 dark:stroke-neon/10 deco-line" strokeWidth="1" />
      <line x1="20" y1="200" x2="220" y2="0" className="stroke-accent/[0.07] dark:stroke-neon/[0.07] deco-line" strokeWidth="1" />
      <line x1="40" y1="200" x2="240" y2="0" className="stroke-accent/[0.04] dark:stroke-neon/[0.04] deco-line" strokeWidth="1" />
    </svg>
  );
}

export function CrossLines({ className = '' }: { className?: string }) {
  return (
    <svg
      className={`absolute pointer-events-none ${className}`}
      width="120"
      height="120"
      viewBox="0 0 120 120"
      fill="none"
    >
      <line x1="60" y1="0" x2="60" y2="120" className="stroke-accent/10 dark:stroke-neon/10" strokeWidth="1" strokeDasharray="4 4">
        <animate attributeName="stroke-dashoffset" from="0" to="-16" dur="2s" repeatCount="indefinite" />
      </line>
      <line x1="0" y1="60" x2="120" y2="60" className="stroke-accent/10 dark:stroke-neon/10" strokeWidth="1" strokeDasharray="4 4">
        <animate attributeName="stroke-dashoffset" from="0" to="-16" dur="2s" repeatCount="indefinite" />
      </line>
    </svg>
  );
}

export function CornerBracket({ className = '' }: { className?: string }) {
  return (
    <svg
      className={`absolute pointer-events-none ${className}`}
      width="60"
      height="60"
      viewBox="0 0 60 60"
      fill="none"
    >
      <path d="M0 20 L0 0 L20 0" className="stroke-accent/15 dark:stroke-neon/20" strokeWidth="1.5" fill="none" />
    </svg>
  );
}

export function CornerBracketEnd({ className = '' }: { className?: string }) {
  return (
    <svg
      className={`absolute pointer-events-none ${className}`}
      width="60"
      height="60"
      viewBox="0 0 60 60"
      fill="none"
    >
      <path d="M60 40 L60 60 L40 60" className="stroke-accent/15 dark:stroke-neon/20" strokeWidth="1.5" fill="none" />
    </svg>
  );
}

export function HorizontalPulse({ className = '' }: { className?: string }) {
  return (
    <div className={`absolute overflow-hidden ${className}`}>
      <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-accent/20 dark:via-neon/20 to-transparent" />
      <div
        className="absolute top-0 h-[1px] w-1/3 bg-gradient-to-r from-transparent via-accent/60 dark:via-neon/60 to-transparent animate-line-slide"
      />
    </div>
  );
}

export function CircuitDot({ className = '' }: { className?: string }) {
  return (
    <div className={`absolute pointer-events-none ${className}`}>
      <div className="w-2 h-2 rounded-full bg-accent/20 dark:bg-neon/25 relative">
        <div className="absolute inset-0 rounded-full bg-accent/20 dark:bg-neon/25 animate-ping" />
      </div>
    </div>
  );
}
