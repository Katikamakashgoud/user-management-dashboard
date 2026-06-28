import axios from 'axios';
import { API_BASE_URL } from '../utils/constants';
import { transformUser } from '../utils/helpers';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

const STORAGE_KEY = 'user_management_dashboard_users';

function getStoredUsers() {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : null;
}

function setStoredUsers(users) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
}

export async function fetchUsers() {
  const stored = getStoredUsers();
  if (stored) {
    return stored;
  }
  const { data } = await api.get('');
  const transformed = data.map(transformUser);
  setStoredUsers(transformed);
  return transformed;
}

export async function createUser(user) {
  const stored = getStoredUsers() || [];
  const nextId = stored.reduce((max, u) => Math.max(max, u.id), 0) + 1;
  const newUser = {
    id: nextId,
    firstName: user.firstName,
    lastName: user.lastName,
    email: user.email,
    department: user.department,
  };
  const updated = [...stored, newUser];
  setStoredUsers(updated);
  return newUser;
}

export async function updateUser(id, user) {
  const stored = getStoredUsers() || [];
  const updated = stored.map((u) =>
    u.id === Number(id)
      ? {
          ...u,
          firstName: user.firstName,
          lastName: user.lastName,
          email: user.email,
          department: user.department,
        }
      : u
  );
  setStoredUsers(updated);
  return {
    id: Number(id),
    firstName: user.firstName,
    lastName: user.lastName,
    email: user.email,
    department: user.department,
  };
}

export async function deleteUser(id) {
  const stored = getStoredUsers() || [];
  const updated = stored.filter((u) => u.id !== Number(id));
  setStoredUsers(updated);
  return id;
}
