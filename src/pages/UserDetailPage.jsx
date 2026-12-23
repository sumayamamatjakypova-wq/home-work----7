import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { fetchUserById } from '../api/usersApi';

export default function UserDetailPage() {
  const { id } = useParams();

  const { data: user, isLoading, isError, error } = useQuery({
    queryKey: ['user', id],
    queryFn: () => fetchUserById(id),
  });

  if (isLoading) return <p className="status">Загрузка профиля...</p>;
  if (isError) return <p className="status error">Ошибка: {error.message}</p>;

  return (
    <div className="detail-card">
      <Link to="/users" className="back-link">← Назад к списку</Link>
      <div className="detail-header">
        <img src={user.image} alt={user.firstName} />
        <div>
          <h2>{user.firstName} {user.lastName}</h2>
          <p className="role-badge">{user.role}</p>
        </div>
      </div>
      <ul className="detail-list">
        <li><strong>Email:</strong> {user.email}</li>
        <li><strong>Телефон:</strong> {user.phone}</li>
        <li><strong>Возраст:</strong> {user.age} ({user.birthDate})</li>
        <li><strong>Университет:</strong> {user.university}</li>
        <li><strong>Адрес:</strong> {user.address?.city}, {user.address?.address}</li>
        <li><strong>Компания:</strong> {user.company?.name} — {user.company?.title}</li>
      </ul>
    </div>
  );
}
