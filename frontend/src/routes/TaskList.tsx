import TaskCard from "../components/TaskCard";
import Modal from "../components/Modal";
import PrimaryButton from "../components/PrimaryButton";
import FilterTab from "../components/FilterTab";
import useTaskList from "../hooks/useTaskList";

import "../styles/taskList.css";

export default function TaskList() {
  const {
    data,
    isLoading,
    error,
    status,
    filter,
    setFilter,
    isCreateModalOpen,
    handleOpenModal,
    handleCloseModal,
    handleCreateTask,
    isCreating,
    createError,
    completedCount,
    pendingCount,
    visibleTasks,
  } = useTaskList();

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

            <PrimaryButton
              onClick={handleOpenModal}
              className="task-create-trigger"
            >
              <span aria-hidden="true">+</span>
              New task
            </PrimaryButton>
          </div>
        </header>

        {error && (
          <div className="task-error" role="alert">
            An unexpected error occurred. Please try again later.
          </div>
        )}

        {isLoading && <div className="task-flex">loading ...</div>}

        {status === "success" && data?.tasks && data.tasks.length > 0 && (
          <FilterTab
            filter={filter}
            setFilter={setFilter}
            allCount={data.tasks.length}
            completedCount={completedCount ?? 0}
            pendingCount={pendingCount ?? 0}
          />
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

      <Modal
        isOpen={isCreateModalOpen}
        onClose={handleCloseModal}
        onSubmit={handleCreateTask}
        isSubmitting={isCreating}
        error={
          createError
            ? "An unexpected error occurred. Please try again later."
            : null
        }
      />
    </main>
  );
}
