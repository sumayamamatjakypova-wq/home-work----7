import { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { fetchUsers, createUser, updateUser, deleteUser } from '../api/usersApi';
import UserFormModal from '../components/UserFormModal';

const LIMIT = 10;

export default function UsersListPage() {
  const queryClient = useQueryClient();
  const [page, setPage] = useState(1);
  const [searchInput, setSearchInput] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [editingUser, setEditingUser] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchInput);
      setPage(1);
    }, 400);
    return () => clearTimeout(timer);
  }, [searchInput]);

  const skip = (page - 1) * LIMIT;
  const queryKey = ['users', { limit: LIMIT, skip, search: debouncedSearch }];

  const { data, isLoading, isError, error, isFetching } = useQuery({
    queryKey,
    queryFn: () => fetchUsers({ limit: LIMIT, skip, search: debouncedSearch }),
    placeholderData: (prev) => prev, 
  });

  const addMutation = useMutation({
    mutationFn: createUser,
    onSuccess: (createdUser) => {
      queryClient.setQueryData(queryKey, (oldData) => {
        if (!oldData) return oldData;
        return {
          ...oldData,
          users: [
            { ...createdUser, id: Date.now() }, 
            ...oldData.users,
          ],
          total: oldData.total + 1,
        };
      });
      setIsModalOpen(false);
    },
  });

  const editMutation = useMutation({
    mutationFn: updateUser,
    onSuccess: (updatedUser) => {
      queryClient.setQueryData(queryKey, (oldData) => {
        if (!oldData) return oldData;
        return {
          ...oldData,
          users: oldData.users.map((user) =>
            user.id === Number(updatedUser.id) ? { ...user, ...updatedUser, id: Number(updatedUser.id) } : user
          ),
        };
      });
      setEditingUser(null);
      setIsModalOpen(false);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: deleteUser,
    onSuccess: (_, deletedId) => {
      queryClient.setQueryData(queryKey, (oldData) => {
        if (!oldData) return oldData;
        return {
          ...oldData,
          users: oldData.users.filter((user) => user.id !== deletedId),
          total: oldData.total - 1,
        };
      });
    },
  });

  const handleSaveUser = (formData) => {
    if (editingUser) {
      editMutation.mutate({ id: editingUser.id, ...formData });
    } else {
      addMutation.mutate(formData);
    }
  };

  const totalPages = data ? Math.ceil(data.total / LIMIT) : 0;

  return (
    <div>
      <header className="header">
        <h1>Менеджер пользователей</h1>
        <button
          className="btn-primary"
          onClick={() => {
            setEditingUser(null);
            setIsModalOpen(true);
          }}
        >
          + Добавить пользователя
        </button>
      </header>

      <div className="search-bar">
        <input
          type="text"
          placeholder="Поиск по имени..."
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
        />
        {isFetching && <span className="badge">Обновление...</span>}
      </div>

      {isLoading && <p className="status">Загрузка пользователей...</p>}
      {isError && <p className="status error">Ошибка: {error.message}</p>}

      {data && (
        <>
          <div className="users-grid">
            {data.users.map((user) => (
              <div key={user.id} className="user-card">
                <img src={user.image || 'https://dummyjson.com'} alt={user.firstName} />
                <div className="user-info">
                  <h3>
                    <Link to={`/users/${user.id}`}>
                      {user.firstName} {user.lastName}
                    </Link>
                  </h3>
                  <p>{user.email}</p>
                  <small>{user.company?.title || 'Сотрудник'}</small>
                </div>
                <div className="card-actions">
                  <button
                    onClick={() => {
                      setEditingUser(user);
                      setIsModalOpen(true);
                    }}
                  >
                    Изменить
                  </button>
                  <button
                    className="btn-danger"
                    disabled={deleteMutation.isPending}
                    onClick={() => deleteMutation.mutate(user.id)}
                  >
                    Удалить
                  </button>
                </div>
              </div>
            ))}
          </div>

          {totalPages > 1 && (
            <div className="pagination">
              <button disabled={page === 1} onClick={() => setPage((p) => p - 1)}>
                Назад
              </button>
              <span>
                Страница {page} из {totalPages}
              </span>
              <button disabled={page === totalPages} onClick={() => setPage((p) => p + 1)}>
                Вперед
              </button>
            </div>
          )}
        </>
      )}

      {isModalOpen && (
        <UserFormModal
          initialData={editingUser}
          isSubmitting={addMutation.isPending || editMutation.isPending}
          onClose={() => setIsModalOpen(false)}
          onSubmit={handleSaveUser}
        />
      )}
    </div>
  );
}
