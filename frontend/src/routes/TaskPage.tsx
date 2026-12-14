import { Link } from "react-router";
import PriorityBadge from "../components/PriorityBadge";
import PrimaryButton from "../components/PrimaryButton";
import Modal from "../components/Modal";
import useTaskPage from "../hooks/useTaskPage";

import "../styles/taskPage.css";

export default function TaskPage() {
  const {
    task,
    isLoading,
    error,
    deleteError,
    isDeleting,
    handleDelete,
    isToggling,
    handleToggleCompletion,
    isEditModalOpen,
    isUpdating,
    updateError,
    handleOpenEditModal,
    handleCloseEditModal,
    handleUpdateTask,
  } = useTaskPage();

  const isBusy = isDeleting || isToggling || isUpdating;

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
        ) : task ? (
          <article className="task-detail_card">
            <header className="task-detail_header">
              <span className="task-detail_eyebrow">TASK DETAILS</span>
              <div className="task-detail_badges">
                <PriorityBadge priority={task.priority} />
                <span
                  className={`task-card_status${task.completed ? " is-complete" : ""}`}
                >
                  <span className="task-card_status-dot" />
                  {task.completed ? "Completed" : "In progress"}
                </span>
              </div>
            </header>

            <h1 id="task-detail-title">{task.title}</h1>
            <p className="task-detail_description">
              {task.description || "No description provided."}
            </p>

            <dl className="task-detail_meta">
              <div>
                <dt>Task ID</dt>
                <dd>#{task.id}</dd>
              </div>
              <div>
                <dt>Status</dt>
                <dd>{task.completed ? "Done" : "Pending"}</dd>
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
                disabled={isBusy}
              >
                {isDeleting ? "Deleting…" : "Delete task"}
              </PrimaryButton>

              <div className="task-detail_primary-actions">
                <PrimaryButton
                  className="edit-btn"
                  onClick={handleOpenEditModal}
                  disabled={isBusy}
                >
                  Edit task
                </PrimaryButton>

                <PrimaryButton
                  className={`toggle-btn${task.completed ? " is-complete" : ""}`}
                  onClick={handleToggleCompletion}
                  disabled={isBusy}
                >
                  {isToggling
                    ? "Updating…"
                    : task.completed
                      ? "Mark as incomplete"
                      : "Mark as completed"}
                </PrimaryButton>
              </div>
            </div>
          </article>
        ) : null}
      </section>

      {task && (
        <Modal
          isOpen={isEditModalOpen}
          mode="edit"
          initialValues={{
            title: task.title,
            description: task.description,
            priority: task.priority,
          }}
          onClose={handleCloseEditModal}
          onSubmit={handleUpdateTask}
          isSubmitting={isUpdating}
          error={
            updateError
              ? "An unexpected error occurred. Please try again later."
              : null
          }
        />
      )}
    </main>
  );
}
