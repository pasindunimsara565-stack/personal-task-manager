
import { create } from 'zustand';
import type { Task } from '../types/Task';
import { fetchTasks } from '../services/taskService';

type TaskStore = {
  tasks: Task[];
  loading: boolean;
  error: string;

  loadTasks: () => Promise<void>;
  addTask: (task: Task) => void;
  deleteTask: (id: number) => void;
  completeTask: (id: number) => void;
  updateTask: (id: number, name: string, priority: string) => void;
};

// Save tasks in localStorage
function saveTasks(tasks: Task[]) {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Create Zustand store
export const useTaskStore = create<TaskStore>((set, get) => ({

  tasks: [],
  loading: true,
  error: '',

  // Load tasks from JSON file
  loadTasks: async () => {

    set({ loading: true, error: '' });

    try {

      const data = await fetchTasks();

      const savedTasks = localStorage.getItem('tasks');

      const tasks = savedTasks
        ? JSON.parse(savedTasks) as Task[]
        : data;

      set({
        tasks: tasks,
        loading: false
      });

      saveTasks(tasks);

    } catch {

      set({
        error: 'Unable to load tasks.',
        loading: false
      });

    }
  },

  // Add a new task
  addTask: (task) => {

    const updatedTasks = [...get().tasks, task];

    set({ tasks: updatedTasks });
    saveTasks(updatedTasks);

  },

  // Delete a task
  deleteTask: (id) => {

    const updatedTasks = get().tasks.filter(
      (task) => task.id !== id
    );

    set({ tasks: updatedTasks });
    saveTasks(updatedTasks);

  },

  // Complete a task
  completeTask: (id) => {

    const updatedTasks = get().tasks.map((task) => {

      if (task.id === id) {
        return {
          ...task,
          completed: !task.completed
        };
      }

      return task;
    });

    set({ tasks: updatedTasks });
    saveTasks(updatedTasks);

  },

  // Update a task
  updateTask: (id, name, priority) => {

    const updatedTasks = get().tasks.map((task) => {

      if (task.id === id) {
        return {
          ...task,
          name: name,
          priority: priority
        };
      }

      return task;
    });

    set({ tasks: updatedTasks });
    saveTasks(updatedTasks);

  }

}));
