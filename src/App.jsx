import { Routes, Route, Navigate } from 'react-router-dom';
import UsersListPage from './pages/UsersListPage';
import UserDetailPage from './pages/UserDetailPage';

export default function App() {
  return (
    <div className="container">
      <Routes>
        <Route path="/" element={<Navigate to="/users" replace />} />
        <Route path="/users" element={<UsersListPage />} />
        <Route path="/users/:id" element={<UserDetailPage />} />
      </Routes>
    </div>
  );
}
      