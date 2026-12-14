import FilterButton from "./FilterButton";
import type { TaskFilter } from "../types/Task";

type FilterTabProps = {
  filter: TaskFilter;
  setFilter: (filter: TaskFilter) => void;
  allCount: number;
  completedCount: number;
  pendingCount: number;
};

export default function FilterTab({
  filter,
  setFilter,
  allCount,
  completedCount,
  pendingCount,
}: FilterTabProps) {
  return (
    <div className="task-filters">
      <FilterButton
        label="All"
        count={allCount}
        active={filter === "all"}
        onClick={() => setFilter("all")}
      />
      <FilterButton
        label="Completed"
        count={completedCount}
        active={filter === "completed"}
        onClick={() => setFilter("completed")}
      />
      <FilterButton
        label="Pending"
        count={pendingCount}
        active={filter === "pending"}
        onClick={() => setFilter("pending")}
      />
    </div>
  );
}
