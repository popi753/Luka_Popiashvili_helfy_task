import type { Task } from "../types/Task";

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
      console.log(result)
      return result;
    }
  } catch (error) {
    console.error("Error fetching tasks:", error);
    throw error;
  }
}

export async function getTask(id: string): Promise<{task : Task}> {
  if (!id) {
    throw new Error("Task ID is required");
  }
  return indexTaskApi({ uri: `/tasks/${id}` });
}

export async function getTasks(): Promise<{tasks: Task[]}> {
  return indexTaskApi({ uri: "/tasks" });
}
