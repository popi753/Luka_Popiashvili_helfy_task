import "../styles/filterButton.css"

export default function FilterButton({
  label,
  count,
  active,
  onClick,
}: {
  label: string;
  count: number;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      className="task-filter"
      aria-pressed={active}
      onClick={onClick}
    >
      {label}
      <span className="task-filter_count">{count}</span>
    </button>
  );
}
