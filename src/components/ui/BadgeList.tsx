interface BadgeListProps {
  items: string[];
  label: string;
}

export function BadgeList({ items, label }: BadgeListProps) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item} className="rounded-md border border-line bg-white px-2.5 py-1 text-sm">
          {item}
        </li>
      ))}
    </ul>
  );
}
