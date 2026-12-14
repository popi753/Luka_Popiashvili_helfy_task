import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getTasks } from "../services";
import TaskCard from "../components/TaskCard";
import FilterButton from "../components/FilterButton";

type TaskFilter = "all" | "completed" | "pending";

import "../styles/taskList.css";

export default function TaskList() {
  const { data, isLoading, error, status } = useQuery({
    queryKey: ["taskList"],
    queryFn: getTasks,
    retry: false,
  });

  const [filter, setFilter] = useState<TaskFilter>("all");

  const completedCount = useMemo(() => {
    return data?.tasks?.filter((task) => task.completed).length;
  }, [data]);

  const pendingCount = useMemo(() => {
    if (data?.tasks?.length && completedCount) {
      return data?.tasks?.length - completedCount;
    }
  }, [completedCount, data?.tasks?.length]);

  const visibleTasks = useMemo(() => {
    return data?.tasks?.filter((task) => {
      if (filter === "completed") {
        return task.completed;
      }
      if (filter === "pending") {
        return !task.completed;
      }
      return true;
    });
  }, [data?.tasks, filter]);

  return (
    <main className="task-page">
      <section className="task-results">
        <header className="task-results_heading">
          <div>
            <p className="task-results_eyebrow">YOUR WORKSPACE</p>
            <h1 id="tasks-heading">Tasks</h1>
          </div>
          <div className="task-results_actions">
            {status === "success" && (
              <span className="task-results_count">
                Showing {data?.tasks?.length} of {data?.tasks?.length}
              </span>
            )}
          </div>
        </header>

        {error && (
          <div className="task-error" role="alert">
            An unexpected error occurred. Please try again later.
          </div>
        )}

        {isLoading && <div className="task-flex">loading ...</div>}

        {status === "success" && data?.tasks?.length > 0 && (
          <div
            className="task-filters"
          >
            <FilterButton
              label="All"
              count={data.tasks.length}
              active={filter === "all"}
              onClick={() => setFilter("all")}
            />
            <FilterButton
              label="Completed"
              count={completedCount ?? NaN}
              active={filter === "completed"}
              onClick={() => setFilter("completed")}
            />
            <FilterButton
              label="Pending"
              count={pendingCount ?? NaN}
              active={filter === "pending"}
              onClick={() => setFilter("pending")}
            />
          </div>
        )}

        {status === "success" &&
          (visibleTasks?.length === 0 ? (
            <p className="task-empty">No tasks found.</p>
          ) : (
            <ul className="task-flex">
              {visibleTasks?.map((task) => (
                <TaskCard key={task.id} task={task} />
              ))}
            </ul>
          ))}
      </section>
    </main>
  );
}
