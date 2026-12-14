import { useMutation, useQuery } from "@tanstack/react-query";
import { useNavigate, useParams } from "react-router";
import { deleteTask, getTask } from "../services";
import { useCallback } from "react";

export default function useTaskPage() {
  const { id } = useParams();

  const navigate = useNavigate();

  const { data, isLoading, error } = useQuery({
    queryKey: ["taskList"],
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

  const handleDelete = useCallback(async () => {
    if (
      !window.confirm(
        `Delete "${data?.task?.title}"? This action cannot be undone.`,
      ) ||
      !data?.task ||
      isDeleting
    ) {
      return;
    }
    deleteTaskMutation();
  }, [data, isDeleting, deleteTaskMutation]);

  return {
    data,
    isLoading,
    error,
    deleteError,
    isDeleting,
    handleDelete,
  };
}
