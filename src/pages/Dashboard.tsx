
import { useEffect } from 'react';

import {
  ListTodo,
  CheckCircle,
  Clock,
  AlertCircle,
  CalendarDays,
  ArrowRight
} from 'lucide-react';

import { Link } from 'react-router-dom';
import '../Dashboard.css';

import { useTaskStore } from '../store/taskStore';

function Dashboard() {

  // Get tasks from Zustand Store
  const tasks = useTaskStore((state) => state.tasks);
  const loading = useTaskStore((state) => state.loading);
  const error = useTaskStore((state) => state.error);
  const loadTasks = useTaskStore((state) => state.loadTasks);

  // Load tasks when Dashboard opens
  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  // Calculate task statistics
  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    (task) => task.completed
  ).length;

  const pendingTasks = totalTasks - completedTasks;

  // Count high priority tasks
  const highPriorityTasks = tasks.filter(
    (task) => task.priority === 'High'
  ).length;

  // Calculate completion percentage
  const progress = totalTasks > 0
    ? Math.round((completedTasks / totalTasks) * 100)
    : 0;

  return (
    <div className="dashboard">

      {/* Welcome Section */}
      <div className="welcome-section">
        <div>
          <h1>Dashboard</h1>
          <p>Welcome back! Here is your daily overview.</p>
        </div>

        <div className="today-date">
          <CalendarDays size={18} />
          <span>Today's Overview</span>
        </div>
      </div>

      {/* Loading State */}
      {loading && <p>Loading dashboard...</p>}

      {/* Error State */}
      {!loading && error && (
        <p role="alert">{error}</p>
      )}

      {!loading && !error && (
        <>

          {/* Statistics */}
          <div className="stats-grid">

            <div className="stat-card">
              <div className="stat-icon purple">
                <ListTodo size={22} />
              </div>
              <p className="stat-title">Total Tasks</p>
              <h2>{totalTasks}</h2>
              <p className="stat-description">All your tasks</p>
            </div>

            <div className="stat-card">
              <div className="stat-icon green">
                <CheckCircle size={22} />
              </div>
              <p className="stat-title">Completed Tasks</p>
              <h2>{completedTasks}</h2>
              <p className="stat-description">Tasks finished</p>
            </div>

            <div className="stat-card">
              <div className="stat-icon blue">
                <Clock size={22} />
              </div>
              <p className="stat-title">Pending Tasks</p>
              <h2>{pendingTasks}</h2>
              <p className="stat-description">Tasks remaining</p>
            </div>

            <div className="stat-card">
              <div className="stat-icon orange">
                <AlertCircle size={22} />
              </div>
              <p className="stat-title">High Priority</p>
              <h2>{highPriorityTasks}</h2>
              <p className="stat-description">High priority tasks</p>
            </div>

          </div>

          {/* Progress Section */}
          <div className="progress-card">

            <div className="section-heading">
              <div>
                <h2>Task Progress</h2>
                <p>Your daily task completion</p>
              </div>

              <span className="progress-percentage">
                {progress}%
              </span>
            </div>

            <div className="progress-track">
              <div
                className="progress-fill"
                style={{ width: `${progress}%` }}
              ></div>
            </div>

            <div className="progress-footer">
              <span>{completedTasks} Tasks Completed</span>
              <span>{totalTasks} Total Tasks</span>
            </div>

          </div>

          {/* Recent Tasks */}
          <div className="recent-tasks-card">

            <div className="section-heading">
              <div>
                <h2>Recent Tasks</h2>
                <p>Your latest activities</p>
              </div>

              <Link to="/tasks" className="view-all">
                View All
                <ArrowRight size={16} />
              </Link>
            </div>

            <div className="task-list">

              {tasks.length === 0 ? (

                <p>No tasks available. Add your first task!</p>

              ) : (

                tasks.slice(-3).reverse().map((task) => (

                  <div className="recent-task" key={task.id}>

                    <div className="task-info">

                      <div className="task-check">
                        {task.completed ? (
                          <CheckCircle size={20} color="#16a36a" />
                        ) : (
                          <Clock size={20} color="#9699aa" />
                        )}
                      </div>

                      <div>
                        <h3>{task.name}</h3>
                        <p>
                          {task.completed ? 'Completed' : 'Pending'}
                        </p>
                      </div>

                    </div>

                    <div className="task-labels">

                      <span className={
                        task.completed
                          ? 'status completed'
                          : 'status pending'
                      }>
                        {task.completed ? 'Completed' : 'Pending'}
                      </span>

                      <span>
                        {task.priority || 'Medium'} Priority
                      </span>

                    </div>

                  </div>

                ))

              )}

            </div>

          </div>

        </>
      )}

    </div>
  );
}

export default Dashboard;
