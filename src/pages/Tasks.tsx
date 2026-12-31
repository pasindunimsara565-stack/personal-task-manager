
import { useState, useEffect } from 'react';
import '../Tasks.css';

import type { Task } from '../types/Task';
import { useTaskStore } from '../store/taskStore';

function Tasks() {

  // Get data and functions from Zustand Store
  const tasks = useTaskStore((state) => state.tasks);
  const loading = useTaskStore((state) => state.loading);
  const error = useTaskStore((state) => state.error);

  const loadTasks = useTaskStore((state) => state.loadTasks);
  const addTaskToStore = useTaskStore((state) => state.addTask);
  const deleteTaskFromStore = useTaskStore((state) => state.deleteTask);
  const completeTaskInStore = useTaskStore((state) => state.completeTask);
  const updateTaskInStore = useTaskStore((state) => state.updateTask);

  const [task, setTask] = useState('');
  const [priority, setPriority] = useState('Medium');

  const [editingId, setEditingId] = useState<number | null>(null);
  const [editName, setEditName] = useState('');
  const [editPriority, setEditPriority] = useState('Medium');

  // Load tasks when the page opens
  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  // Add a new task
  function addTask() {

    if (task.trim() === '') {
      return;
    }

    const newTask: Task = {
      id: Date.now(),
      name: task.trim(),
      completed: false,
      priority: priority
    };

    addTaskToStore(newTask);

    setTask('');
    setPriority('Medium');
  }

  // Delete a task
  function deleteTask(id: number) {
    deleteTaskFromStore(id);
  }

  // Complete a task
  function completeTask(id: number) {
    completeTaskInStore(id);
  }

  // Start editing a task
  function startEdit(item: Task) {

    setEditingId(item.id);
    setEditName(item.name);
    setEditPriority(item.priority);
  }

  // Save edited task
  function saveEdit(id: number) {

    if (editName.trim() === '') {
      return;
    }

    updateTaskInStore(
      id,
      editName.trim(),
      editPriority
    );

    setEditingId(null);
  }

  // Cancel editing
  function cancelEdit() {
    setEditingId(null);
  }

  return (
    <div className="tasks-page">

      <h1>My Tasks</h1>
      <p>Manage your daily tasks here.</p>

      {/* Loading State */}
      {loading && (
        <p>Loading tasks...</p>
      )}

      {/* Error State */}
      {!loading && error && (
        <p role="alert">{error}</p>
      )}

      {!loading && !error && (
        <>

          {/* Add Task Section */}
          <div className="task-input">

            <input
              type="text"
              placeholder="Enter a new task"
              value={task}
              onChange={(e) => setTask(e.target.value)}
            />

            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
            >
              <option value="High">High Priority</option>
              <option value="Medium">Medium Priority</option>
              <option value="Low">Low Priority</option>
            </select>

            <button onClick={addTask}>
              Add Task
            </button>

          </div>

          {/* Empty State */}
          {tasks.length === 0 ? (

            <p>No tasks available. Add your first task!</p>

          ) : (

            /* Task List */
            <div className="task-list">

              {tasks.map((item) => (

                <div className="task-item" key={item.id}>

                  {editingId === item.id ? (

                    // Edit Mode
                    <div>

                      <input
                        type="text"
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                      />

                      <select
                        value={editPriority}
                        onChange={(e) => setEditPriority(e.target.value)}
                      >
                        <option value="High">High Priority</option>
                        <option value="Medium">Medium Priority</option>
                        <option value="Low">Low Priority</option>
                      </select>

                      <button onClick={() => saveEdit(item.id)}>
                        Save
                      </button>

                      <button onClick={cancelEdit}>
                        Cancel
                      </button>

                    </div>

                  ) : (

                    // Normal Mode
                    <>
                      <div>

                        <input
                          type="checkbox"
                          checked={item.completed}
                          onChange={() => completeTask(item.id)}
                        />

                        <span
                          style={{
                            textDecoration: item.completed
                              ? 'line-through'
                              : 'none'
                          }}
                        >
                          {item.name}
                        </span>

                        <small> — {item.priority}</small>

                      </div>

                      <div>
                        <button onClick={() => startEdit(item)}>
                          Edit
                        </button>

                        <button onClick={() => deleteTask(item.id)}>
                          Delete
                        </button>
                      </div>
                    </>

                  )}

                </div>

              ))}

            </div>

          )}

        </>
      )}

    </div>
  );
}

export default Tasks;
