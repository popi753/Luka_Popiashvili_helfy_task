import type { TaskPriority } from "../types/Task";

import "../styles/priorityBadge.css";

export default function PriorityBadge({
  priority,
}: {
  priority?: TaskPriority;
}) {
  const label = priority
    ? `${priority[0].toUpperCase()}${priority.slice(1)} priority`
    : "No priority";

  return (
    <span
      className={`task-priority-badge${priority ? ` task-priority-badge--${priority}` : ""}`}
      aria-label={`Priority: ${label}`}
    >
      {label}
    </span>
  );
}
