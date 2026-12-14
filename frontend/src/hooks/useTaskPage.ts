import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate, useParams } from "react-router";
import { deleteTask, getTask, toggleTaskCompletion } from "../services";
import { useCallback } from "react";

export default function useTaskPage() {
  const { id } = useParams();
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const { data, isLoading, error } = useQuery({
    queryKey: ["task"],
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
        queryClient.invalidateQueries({ queryKey: ["task"] });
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
      isDeleting
    ) {
      return;
    }
    deleteTaskMutation();
  }, [data, isDeleting, deleteTaskMutation, isToggling]);

  const handleToggleCompletion = async () => {
    if (!data?.task || isToggling || isDeleting) {
      return;
    }

    toggleCompletionMutation();
  };

  return {
    task: data?.task,
    isLoading,
    error,
    deleteError,
    isDeleting,
    handleDelete,
    isToggling,
    handleToggleCompletion,
  };
}
