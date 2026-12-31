
import type { Task } from '../types/Task';

// Get tasks from JSON file
export async function fetchTasks(): Promise<Task[]> {

  const response = await fetch(
    `${import.meta.env.BASE_URL}data/tasks.json`
  );

  // Check whether the request was successful
  if (!response.ok) {
    throw new Error('Failed to load tasks');
  }

  // Convert JSON response into JavaScript data
  const data: Task[] = await response.json();

  return data;
}
