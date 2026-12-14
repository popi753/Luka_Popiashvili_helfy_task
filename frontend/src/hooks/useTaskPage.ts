import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate, useParams } from "react-router";
import { deleteTask, getTask, toggleTaskCompletion, updateTask } from "../services";
import { useCallback, useState } from "react";
import type { Task } from "../types/Task";

export default function useTaskPage() {
  const { id } = useParams();
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const { data, isLoading, error } = useQuery({
    queryKey: ["task", id],
    queryFn: () => getTask(id ?? ""),
    retry: false,
  });

  const {
    mutate: deleteTaskMutation,
    isPending: isDeleting,
    error: deleteError,
  } = useMutation({
    mutationFn: () => deleteTask(id ?? ""),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["taskList"] });
      navigate("/");
    },
    onError: (error) => {
      console.error("Failed to delete:", error);
    },
  });

  const { mutate: toggleCompletionMutation, isPending: isToggling } =
    useMutation({
      mutationFn: () => toggleTaskCompletion(data?.task.id ?? ""),
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["task", id] });
        queryClient.invalidateQueries({ queryKey: ["taskList"] });
      },
      onError: (error) => {
        console.error("Failed to update task:", error);
      },
    });

  const {
    mutate: updateTaskMutation,
    isPending: isUpdating,
    error: updateError,
    reset: resetUpdateError,
  } = useMutation({
    mutationFn: (taskInput: Omit<Task, "id" | "completed">) =>
      updateTask({
        id: data?.task.id ?? "",
        ...taskInput,
        completed: data?.task.completed ?? false,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["task", id] });
      queryClient.invalidateQueries({ queryKey: ["taskList"] });
      setIsEditModalOpen(false);
    },
    onError: (error) => {
      console.error("Failed to update task:", error);
    },
  });

  const handleDelete = useCallback(async () => {
    if (
      !window.confirm(
        `Delete "${data?.task?.title}"? This action cannot be undone.`,
      ) ||
      !data?.task ||
      isToggling ||
      isDeleting ||
      isUpdating
    ) {
      return;
    }
    deleteTaskMutation();
  }, [data, isDeleting, isToggling, isUpdating, deleteTaskMutation]);

  const handleToggleCompletion = async () => {
    if (!data?.task || isToggling || isDeleting || isUpdating) {
      return;
    }
    toggleCompletionMutation();
  };

  const handleOpenEditModal = useCallback(() => {
    if (!data?.task || isDeleting || isToggling || isUpdating) {
      return;
    }
    resetUpdateError();
    setIsEditModalOpen(true);
  }, [data?.task, isDeleting, isToggling, isUpdating, resetUpdateError]);

  const handleCloseEditModal = useCallback(() => {
    if (isUpdating) return;
    resetUpdateError();
    setIsEditModalOpen(false);
  }, [isUpdating, resetUpdateError]);

  const handleUpdateTask = useCallback(
    (taskInput: Omit<Task, "id" | "completed">) => {
      if (!data?.task || isUpdating) return;
      updateTaskMutation(taskInput);
    },
    [data?.task, isUpdating, updateTaskMutation],
  );

  return {
    task: data?.task,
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
  };
}
