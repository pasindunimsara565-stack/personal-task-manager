
import { Routes, Route, Link } from 'react-router-dom';

import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Tasks from './pages/Tasks';
import NotFound from './pages/NotFound';

function App() {
  return (
    <div>
      <nav>
        <Link to="/login">Login</Link>
        {' | '}
        <Link to="/dashboard">Dashboard</Link>
        {' | '}
        <Link to="/tasks">Tasks</Link>
      </nav>

      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/tasks" element={<Tasks />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

export default App;
