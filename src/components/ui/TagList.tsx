interface TagListProps {
  items: string[];
  label: string;
  /** À activer sur un fond noir. */
  inverted?: boolean;
}

export function TagList({ items, label, inverted = false }: TagListProps) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li
          key={item}
          className={`rounded-full border px-3 py-1 text-sm ${
            inverted ? "border-white/25 text-white/85" : "border-line bg-white"
          }`}
        >
          {item}
        </li>
      ))}
    </ul>
  );
}
