type Thread = [color: "ink" | "accent" | "soft" | "tint", width: number];

const threads: Thread[] = [
  ["tint", 16], ["accent", 1], ["tint", 1], ["accent", 1], ["soft", 12],
  ["ink", 1], ["soft", 2], ["tint", 9], ["accent", 7], ["tint", 1],
  ["accent", 1], ["soft", 5], ["ink", 2], ["tint", 14], ["soft", 1],
  ["tint", 1], ["soft", 8], ["accent", 2], ["tint", 10],
];

/** Bande décorative inspirée des rayures du lamba, le tissu traditionnel malgache. */
export function Lamba({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`flex overflow-hidden ${className}`}>
      {threads.map(([color, width], index) => (
        <span
          key={index}
          className="thread"
          style={{
            flex: `${width} 0 0`,
            background: `var(--color-${color})`,
            transformOrigin: index % 2 ? "bottom" : "top",
            animationDelay: `${index * 25}ms`,
          }}
        />
      ))}
    </div>
  );
}
