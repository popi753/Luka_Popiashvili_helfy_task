import {
  useInfiniteQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createTask, getTasks } from "../services";
import type { Task, TaskFilter } from "../types/Task";

const PAGE_SIZE = 10;

export default function useTaskList() {
  const queryClient = useQueryClient();
  const [filter, setFilter] = useState<TaskFilter>("all");
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const carouselRef = useRef<HTMLUListElement>(null);
  const loadMoreRef = useRef<HTMLLIElement>(null);

  const {
    data,
    isLoading,
    error,
    status,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isFetchNextPageError,
  } = useInfiniteQuery({
    queryKey: ["taskList", filter],
    initialPageParam: 1,
    queryFn: ({ pageParam }) =>
      getTasks({ page: pageParam, limit: PAGE_SIZE, filter }),
    getNextPageParam: (lastPage) => lastPage.nextPage ?? undefined,
    retry: false,
  });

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

  const pages = data?.pages;

  const visibleTasks = useMemo(() => {
    if (!pages) return [];
    const seen : string[] = [];
    return pages.flatMap((page) =>
      page.tasks.filter((task) => {
        const key = String(task.id);
        if (seen.includes(key)) return false;
        seen.push(key);
        return true;
      }),
    );
  }, [pages]);

  const latestPage = pages?.[pages.length - 1];
  const totalCount = latestPage?.total ?? visibleTasks.length;
  const allCount = latestPage?.counts?.all ?? totalCount;
  const completedCount =
    latestPage?.counts?.completed ??
    visibleTasks.filter((task) => task.completed).length;
  const pendingCount =
    latestPage?.counts?.pending ??
    visibleTasks.filter((task) => !task.completed).length;

  useEffect(() => {
    if (carouselRef.current) {
      carouselRef.current.scrollTo({ left: 0 });
    }
  }, [filter]);

  useEffect(() => {
    const root = carouselRef.current;
    const target = loadMoreRef.current;
    if (
      !root ||
      !target ||
      !hasNextPage ||
      isFetchingNextPage ||
      isFetchNextPageError
    ) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          fetchNextPage();
        }
      },
      {
        root,
        rootMargin: "0px 520px 0px 0px",
        threshold: 1,
      },
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isFetchNextPageError,
    visibleTasks.length,
  ]);

  const scrollCarousel = useCallback((direction: "prev" | "next") => {
    const container = carouselRef.current;
    if (!container) return;
    const step = Math.max(260, Math.floor(container.clientWidth * 0.75));
    container.scrollBy({
      left: direction === "next" ? step : -step,
      behavior: "smooth",
    });
  }, []);

  return {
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
  };
}
