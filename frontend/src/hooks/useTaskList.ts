import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useCallback, useMemo, useState } from "react";
import { createTask, getTasks } from "../services";
import type { Task, TaskFilter } from "../types/Task";

export default function useTaskList() {
  const queryClient = useQueryClient();

  const { data, isLoading, error, status } = useQuery({
    queryKey: ["taskList"],
    queryFn: getTasks,
    retry: false,
  });

  const [filter, setFilter] = useState<TaskFilter>("all");
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const {
    mutate: createTaskMutation,
    isPending: isCreating,
    error: createError,
  } = useMutation({
    mutationFn: createTask,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["taskList"] });
      setIsCreateModalOpen(false);
    },
    onError: (err) => {
      console.error("Failed to create task:", err);
    },
  });

  const handleOpenModal = useCallback(() => {
    setIsCreateModalOpen(true);
  }, [setIsCreateModalOpen]);

  const handleCloseModal = useCallback(() => {
    if (isCreating) return;
    setIsCreateModalOpen(false);
  }, [isCreating, setIsCreateModalOpen]);

  const handleCreateTask = useCallback(
    (taskInput: Omit<Task, "id" | "completed">) => {
      createTaskMutation(taskInput);
    },
    [createTaskMutation],
  );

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

  return {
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
  };
}
