import type { Task } from "../types/Task";

import "../styles/modal.css";
import useModal from "../hooks/useModal";

type ModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (task: Omit<Task, "id" | "completed">) => void;
  isSubmitting?: boolean;
  error?: string | null;
};

export default function Modal({
  isOpen,
  onClose,
  onSubmit,
  isSubmitting = false,
  error,
}: ModalProps) {
  const {
    dialogRef,
    formRef,
    titleInputRef,
    descriptionInputRef,
    handleSubmit,
    handleBackdropClick,
  } = useModal(isOpen, onClose, onSubmit, isSubmitting);

  return (
    <dialog
      ref={dialogRef}
      className="task-edit-dialog"
      onCancel={(event) => {
        event.preventDefault();
        if (!isSubmitting) {
          onClose();
        }
      }}
      onClick={handleBackdropClick}
    >
      <form ref={formRef} className="task-edit-form" onSubmit={handleSubmit}>
        <header className="task-edit-form_header">
          <div>
            <p className="task-results_eyebrow">YOUR WORKSPACE</p>
            <h2>Create a task</h2>
          </div>
          <button
            type="button"
            className="task-edit-form_close"
            onClick={onClose}
            disabled={isSubmitting}
          >
            &times;
          </button>
        </header>

        <label className="task-edit-form_field">
          Title
          <input
            ref={titleInputRef}
            autoFocus
            name="title"
            placeholder="e.g. Review sprint tasks"
            required
            minLength={3}
            disabled={isSubmitting}
          />
        </label>

        <label className="task-edit-form_field">
          Description
          <textarea
            ref={descriptionInputRef}
            name="description"
            placeholder="Add details (10–100 characters)"
            required
            minLength={10}
            maxLength={100}
            rows={4}
            disabled={isSubmitting}
          />
        </label>

        <label className="task-edit-form_field">
          Priority
          <select name="priority" defaultValue="medium" disabled={isSubmitting}>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </label>

        {error && (
          <p className="task-edit-form_error" role="alert">
            {error}
          </p>
        )}

        <footer className="task-edit-form_actions">
          <button
            type="button"
            className="task-edit-form_cancel"
            onClick={onClose}
            disabled={isSubmitting}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="task-edit-form_save"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Creating..." : "Create task"}
          </button>
        </footer>
      </form>
    </dialog>
  );
}
