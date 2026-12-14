import { useEffect, useId, useRef } from "react";
import type { Task } from "../types/Task";

export type TaskFormValues = Omit<Task, "id" | "completed">;

export default function useModal(
  isOpen: boolean,
  onClose: () => void,
  onSubmit: (task: TaskFormValues) => void,
  isSubmitting: boolean,
  initialValues?: TaskFormValues,
) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const titleId = useId();
  const titleInputRef = useRef<HTMLInputElement>(null);
  const descriptionInputRef = useRef<HTMLTextAreaElement>(null);
  const prioritySelectRef = useRef<HTMLSelectElement>(null);

  const initialTitle = initialValues?.title;
  const initialDescription = initialValues?.description;
  const initialPriority = initialValues?.priority;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      if (
        initialTitle !== undefined &&
        initialDescription !== undefined &&
        initialPriority !== undefined
      ) {
        if (titleInputRef.current) titleInputRef.current.value = initialTitle;
        if (descriptionInputRef.current) {
          descriptionInputRef.current.value = initialDescription;
        }
        if (prioritySelectRef.current) {
          prioritySelectRef.current.value = initialPriority;
        }
      } else {
        formRef.current?.reset();
      }
      titleInputRef.current?.setCustomValidity("");
      descriptionInputRef.current?.setCustomValidity("");
      dialog.showModal();
      titleInputRef.current?.focus();
    } else if (!isOpen && dialog.open) {
      dialog.close();
      formRef.current?.reset();
      titleInputRef.current?.setCustomValidity("");
      descriptionInputRef.current?.setCustomValidity("");
    }
  }, [isOpen, initialTitle, initialDescription, initialPriority]);

  const handleSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const title = String(formData.get("title") ?? "").trim();
    const description = String(formData.get("description") ?? "").trim();
    const priority = formData.get("priority");

    titleInputRef.current?.setCustomValidity(
      title.length < 3 ? "The title must contain at least 3 characters." : "",
    );
    descriptionInputRef.current?.setCustomValidity(
      description.length < 10 || description.length > 100
        ? "The description must contain between 10 and 100 characters."
        : "",
    );

    if (!event.currentTarget.reportValidity()) return;

    if (priority !== "low" && priority !== "medium" && priority !== "high") {
      throw new Error("Invalid task priority");
    }

    onSubmit({ title, description, priority });
  };

  const handleBackdropClick = (event: React.MouseEvent<HTMLDialogElement>) => {
    if (!isSubmitting && event.target === dialogRef.current) {
      onClose();
    }
  };

  return {
    dialogRef,
    formRef,
    titleInputRef,
    descriptionInputRef,
    prioritySelectRef,
    titleId,
    handleSubmit,
    handleBackdropClick,
  };
}