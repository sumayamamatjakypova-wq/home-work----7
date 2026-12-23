import { useState } from 'react';

export default function UserFormModal({ initialData, isSubmitting, onClose, onSubmit }) {
  const [firstName, setFirstName] = useState(initialData?.firstName || '');
  const [lastName, setLastName] = useState(initialData?.lastName || '');
  const [email, setEmail] = useState(initialData?.email || '');
  const [age, setAge] = useState(initialData?.age || 25);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ firstName, lastName, email, age: Number(age) });
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h2>{initialData ? 'Редактировать пользователя' : 'Новый пользователь'}</h2>
        <form onSubmit={handleSubmit}>
          <label>
            Имя:
            <input required value={firstName} onChange={(e) => setFirstName(e.target.value)} />
          </label>
          <label>
            Фамилия:
            <input required value={lastName} onChange={(e) => setLastName(e.target.value)} />
          </label>
          <label>
            Email:
            <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          </label>
          <label>
            Возраст:
            <input required type="number" min="1" max="120" value={age} onChange={(e) => setAge(e.target.value)} />
          </label>
          <div className="modal-actions">
            <button type="button" onClick={onClose}>Отмена</button>
            <button type="submit" className="btn-primary" disabled={isSubmitting}>
              {isSubmitting ? 'Сохранение...' : 'Сохранить'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
