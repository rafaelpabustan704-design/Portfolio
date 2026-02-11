export default function SectionDivider() {
  return (
    <div className="relative h-px w-full overflow-hidden">
      {/* Static gradient line */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-accent/25 dark:via-neon/25 to-transparent" />
      {/* Animated glow sweep */}
      <div className="absolute inset-0">
        <div
          className="h-full w-1/4 bg-gradient-to-r from-transparent via-accent/70 dark:via-neon/70 to-transparent animate-line-slide"
        />
      </div>
    </div>
  );
}
