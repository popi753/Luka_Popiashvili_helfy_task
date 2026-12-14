import { Link } from "react-router";
import PriorityBadge from "../components/PriorityBadge";
import PrimaryButton from "../components/PrimaryButton";
import useTaskPage from "../hooks/useTaskPage";

import "../styles/taskPage.css";

export default function TaskPage() {
  const { data, isLoading, error, deleteError, isDeleting, handleDelete } =
    useTaskPage();

  return (
    <main className="task-page">
      <section className="task-detail" aria-labelledby="task-detail-title">
        <Link className="task-detail_back" to="/">
          <span aria-hidden="true">←</span>
          All tasks
        </Link>

        {isLoading ? (
          <p className="task-detail_message" role="status">
            Loading task…
          </p>
        ) : error ? (
          <div className="task-error" role="alert">
            An unexpected error occurred. Please try again later.
          </div>
        ) : data?.task ? (
          <article className="task-detail_card">
            <header className="task-detail_header">
              <span className="task-detail_eyebrow">TASK DETAILS</span>
              <div className="task-detail_badges">
                <PriorityBadge priority={data.task.priority} />
                <span
                  className={`task-card_status${data.task.completed ? " is-complete" : ""}`}
                >
                  <span className="task-card_status-dot" />
                  {data.task.completed ? "Completed" : "In progress"}
                </span>
              </div>
            </header>

            <h1 id="task-detail-title">{data.task.title}</h1>
            <p className="task-detail_description">
              {data.task.description || "No description provided."}
            </p>

            <dl className="task-detail_meta">
              <div>
                <dt>Task ID</dt>
                <dd>#{data.task.id}</dd>
              </div>
              <div>
                <dt>Status</dt>
                <dd>{data.task.completed ? "Done" : "Pending"}</dd>
              </div>
            </dl>

            {deleteError && (
              <div className="task-detail_delete-error" role="alert">
                An unexpected error occurred. Please try again later.
              </div>
            )}

            <div className="task-detail_actions">
              <PrimaryButton
                className="delete-btn"
                onClick={handleDelete}
                disabled={isDeleting}
              >
                {isDeleting ? "Deleting…" : "Delete task"}
              </PrimaryButton>
            </div>
          </article>
        ) : null}
      </section>
    </main>
  );
}
