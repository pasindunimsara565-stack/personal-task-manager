
import { useState, useEffect } from 'react';
import '../Tasks.css';

import type { Task } from '../types/Task';
import { fetchTasks } from '../services/taskService';

function Tasks() {

  const [task, setTask] = useState('');
  const [priority, setPriority] = useState('Medium');

  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [editName, setEditName] = useState('');
  const [editPriority, setEditPriority] = useState('Medium');

  // Loading and error states
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Tasks state
  const [tasks, setTasks] = useState<Task[]>([]);

  // Load tasks from JSON using Fetch API
  useEffect(() => {

    async function loadTasks() {

      try {

        const data = await fetchTasks();

        // Check whether saved tasks exist
        const savedTasks = localStorage.getItem('tasks');

        if (savedTasks) {

          const oldTasks: Task[] = JSON.parse(savedTasks);

          // Add IDs and default priority to old tasks
          const updatedTasks = oldTasks.map((item, index) => ({
            ...item,
            id: item.id || index + 1,
            priority: item.priority || 'Medium'
          }));

          setTasks(updatedTasks);

        } else {

          // Use JSON data if there are no saved tasks
          setTasks(data);
        }

      } catch (err) {

        setError('Unable to load tasks. Please try again.');

      } finally {

        setLoading(false);

      }
    }

    loadTasks();

  }, []);

  // Save tasks to localStorage
  useEffect(() => {

    if (!loading && !error) {
      localStorage.setItem('tasks', JSON.stringify(tasks));
    }

  }, [tasks, loading, error]);

  // Add a new task
  function addTask() {

    if (task.trim() === '') {
      return;
    }

    const newTask: Task = {
      id: Date.now(),
      name: task,
      completed: false,
      priority: priority
    };

    setTasks([...tasks, newTask]);

    setTask('');
    setPriority('Medium');
  }

  // Delete a task
  function deleteTask(index: number) {

    const updatedTasks = tasks.filter(
      (_, i) => i !== index
    );

    setTasks(updatedTasks);
  }

  // Complete a task
  function completeTask(index: number) {

    const updatedTasks = tasks.map((item, i) => {

      if (i === index) {
        return {
          ...item,
          completed: !item.completed
        };
      }

      return item;
    });

    setTasks(updatedTasks);
  }

  // Start editing a task
  function startEdit(index: number) {

    setEditingIndex(index);
    setEditName(tasks[index].name);
    setEditPriority(tasks[index].priority);
  }

  // Save edited task
  function saveEdit(index: number) {

    if (editName.trim() === '') {
      return;
    }

    const updatedTasks = tasks.map((item, i) => {

      if (i === index) {
        return {
          ...item,
          name: editName,
          priority: editPriority
        };
      }

      return item;
    });

    setTasks(updatedTasks);
    setEditingIndex(null);
  }

  // Cancel editing
  function cancelEdit() {
    setEditingIndex(null);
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

              {tasks.map((item, index) => (

                <div className="task-item" key={item.id}>

                  {editingIndex === index ? (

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

                      <button onClick={() => saveEdit(index)}>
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
                          onChange={() => completeTask(index)}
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
                        <button onClick={() => startEdit(index)}>
                          Edit
                        </button>

                        <button onClick={() => deleteTask(index)}>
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
