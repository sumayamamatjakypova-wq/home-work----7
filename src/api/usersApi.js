import axios from 'axios';

const api = axios.create({
  baseURL: 'https://dummyjson.com',
  headers: { 'Content-Type': 'application/json' },
});

export const fetchUsers = async ({ limit = 10, skip = 0, search = '' }) => {
  const endpoint = search
    ? `/users/search?q=${encodeURIComponent(search)}&limit=${limit}&skip=${skip}`
    : `/users?limit=${limit}&skip=${skip}`;

  const { data } = await api.get(endpoint);
  return data;
};

export const fetchUserById = async (id) => {
  const { data } = await api.get(`/users/${id}`);
  return data;
};

export const createUser = async (newUser) => {
  const { data } = await api.post('/users/add', newUser);
  return data;
};

export const updateUser = async ({ id, ...updatedFields }) => {
  const { data } = await api.put(`/users/${id}`, updatedFields);
  return data;
};

export const deleteUser = async (id) => {
  const { data } = await api.delete(`/users/${id}`);
  return data;
};
