import type { Task, TaskFilter, TaskPriority } from "../types/Task";

type indexTasksApiProps = {
  uri: string;
  method?: string;
  body?: unknown;
};

export async function indexTaskApi({ uri, method, body }: indexTasksApiProps) {
  const API_BASE_URL = "http://localhost:4000/api";

  try {
    const response = await fetch(API_BASE_URL + uri, {
      method: method ?? "GET",
      headers:
        body === undefined ? undefined : { "Content-Type": "application/json" },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const result = await response.json();
    if (method !== "DELETE") {
      return result;
    }
  } catch (error) {
    console.error("Error fetching tasks:", error);
    throw error;
  }
}

export async function getTask(id: string): Promise<{ task: Task }> {
  if (!id) {
    throw new Error("Task ID is required");
  }
  return indexTaskApi({ uri: `/tasks/${id}` });
}

export type GetTasksParams = {
  page?: number;
  limit?: number;
  filter?: TaskFilter;
};

export type GetTasksResponse = {
  tasks: Task[];
  page?: number;
  limit?: number;
  total?: number;
  hasMore?: boolean;
  nextPage?: number | null;
  counts?: {
    all: number;
    completed: number;
    pending: number;
  };
};

export async function getTasks({
  page = 1,
  limit = 10,
  filter = "all",
}: GetTasksParams = {}): Promise<GetTasksResponse> {
  const searchParams = new URLSearchParams({
    page: String(page),
    limit: String(limit),
    filter,
  });
  return indexTaskApi({ uri: `/tasks?${searchParams.toString()}` });
}

export async function deleteTask(id: string): Promise<void> {
  if (!id) {
    throw new Error("Task ID is required");
  }
  return indexTaskApi({
    uri: `/tasks/${encodeURIComponent(id)}`,
    method: "DELETE",
  });
}

export async function toggleTaskCompletion(id: string): Promise<Task> {
  if (!id) {
    throw new Error("Task ID is required");
  }
  return indexTaskApi({
    uri: `/tasks/${encodeURIComponent(id)}/toggle`,
    method: "PATCH",
  });
}

export type CreateTaskPayload = {
  title: string;
  description: string;
  priority: TaskPriority;
};

export async function createTask(
  task: CreateTaskPayload,
): Promise<{ data: Task }> {
  return indexTaskApi({
    uri: "/tasks",
    method: "POST",
    body: {
      ...task,
      completed: false,
    },
  });
}

export type UpdateTaskPayload = {
  id: string;
  title: string;
  description: string;
  priority: TaskPriority;
  completed: boolean;
};

export async function updateTask({
  id,
  ...task
}: UpdateTaskPayload): Promise<{ data: Task }> {
  if (!id) {
    throw new Error("Task ID is required");
  }
  return indexTaskApi({
    uri: `/tasks/${encodeURIComponent(id)}`,
    method: "PUT",
    body: task,
  });
}
