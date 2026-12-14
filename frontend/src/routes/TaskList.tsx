import TaskCard from "../components/TaskCard";
import Modal from "../components/Modal";
import PrimaryButton from "../components/PrimaryButton";
import FilterTab from "../components/FilterTab";
import useTaskList from "../hooks/useTaskList";

import "../styles/taskList.css";

export default function TaskList() {
  const {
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
    allCount,
    totalCount,
    completedCount,
    pendingCount,
    visibleTasks,
    carouselRef,
    loadMoreRef,
    hasNextPage,
    isFetchingNextPage,
    isFetchNextPageError,
    fetchNextPage,
    scrollCarousel,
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
                Showing {visibleTasks.length} of {totalCount}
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

        {status === "success" && allCount > 0 && (
          <div className="task-filters_row">
            <FilterTab
              filter={filter}
              setFilter={setFilter}
              allCount={allCount}
              completedCount={completedCount}
              pendingCount={pendingCount}
            />

            {visibleTasks.length > 0 && (
              <div
                className="task-carousel_controls"
                aria-label="Carousel navigation"
              >
                <button
                  type="button"
                  className="task-carousel_nav"
                  aria-label="Scroll tasks left"
                  onClick={() => scrollCarousel("prev")}
                >
                  &larr;
                </button>
                <button
                  type="button"
                  className="task-carousel_nav"
                  aria-label="Scroll tasks right"
                  onClick={() => scrollCarousel("next")}
                >
                  &rarr;
                </button>
              </div>
            )}
          </div>
        )}

        {status === "success" &&
          (visibleTasks.length === 0 ? (
            <p className="task-empty">No tasks found.</p>
          ) : (
            <ul
              ref={carouselRef}
              className="task-flex"
            >
              {visibleTasks.map((task) => (
                <TaskCard key={task.id} task={task} />
              ))}

              {(hasNextPage || isFetchingNextPage || isFetchNextPageError) && (
                <li
                  ref={loadMoreRef}
                  className={`task-carousel_sentinel ${
                    isFetchNextPageError
                      ? "is-error"
                      : isFetchingNextPage
                        ? "is-loading"
                        : "is-idle"
                  }`}
                  role={isFetchingNextPage || isFetchNextPageError ? "status" : undefined}
                  aria-hidden={
                    !isFetchingNextPage && !isFetchNextPageError ? true : undefined
                  }
                >
                  {isFetchNextPageError ? (
                    <>
                      <span>Could not load more tasks.</span>
                      <button
                        type="button"
                        className="task-carousel_retry"
                        onClick={() => fetchNextPage()}
                      >
                        Retry
                      </button>
                    </>
                  ) : isFetchingNextPage ? (
                    <span>Loading more…</span>
                  ) : null}
                </li>
              )}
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
