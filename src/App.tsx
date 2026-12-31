
import { Routes, Route, NavLink, Navigate, Outlet } from 'react-router-dom';
import {
  LayoutDashboard,
  ListTodo,
  CheckSquare,
  LogOut,
  ClipboardList
} from 'lucide-react';

import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Tasks from './pages/Tasks';
import NotFound from './pages/NotFound';

import './App.css';

function AppLayout() {
  return (
    <div className="app-layout">

      {/* Sidebar */}
      <aside className="sidebar">

        <div className="brand">
          <div className="brand-icon">
            <ClipboardList size={25} />
          </div>
          <span>TaskFlow</span>
        </div>

        <div className="sidebar-section">
          <p className="sidebar-label">MENU</p>

          <NavLink to="/dashboard" className={({ isActive }) =>
            isActive ? 'nav-link active' : 'nav-link'
          }>
            <LayoutDashboard size={20} />
            <span>Dashboard</span>
          </NavLink>

          <NavLink to="/tasks" className={({ isActive }) =>
            isActive ? 'nav-link active' : 'nav-link'
          }>
            <ListTodo size={20} />
            <span>My Tasks</span>
          </NavLink>
        </div>

        <div className="sidebar-bottom">
          <div className="sidebar-user">
            <div className="user-avatar">P</div>
            <div>
              <strong>My Account</strong>
              <small>Personal Workspace</small>
            </div>
          </div>

          <NavLink to="/login" className="nav-link logout-link">
            <LogOut size={20} />
            <span>Logout</span>
          </NavLink>
        </div>

      </aside>

      {/* Main Content */}
      <main className="main-content">

        <header className="topbar">
          <div>
            <p className="topbar-label">WORKSPACE</p>
            <h2>Personal Task Manager</h2>
          </div>

          <div className="topbar-status">
            <CheckSquare size={18} />
            <span>Stay Productive</span>
          </div>
        </header>

        <section className="page-content">
          <Outlet />
        </section>

      </main>
    </div>
  );
}

function App() {
  return (
    <Routes>

      <Route path="/login" element={<Login />} />

      <Route element={<AppLayout />}>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/tasks" element={<Tasks />} />
      </Route>

      <Route path="*" element={<NotFound />} />

    </Routes>
  );
}

export default App;
