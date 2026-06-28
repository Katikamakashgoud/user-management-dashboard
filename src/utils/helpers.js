import { DEPARTMENTS } from './constants';

export function transformUser(user) {
  const names = user.name.split(' ');

  return {
    id: user.id,
    firstName: names[0],
    lastName: names.slice(1).join(' '),
    email: user.email,
    department: DEPARTMENTS[(user.id - 1) % DEPARTMENTS.length],
  };
}

export function toApiPayload(user) {
  return {
    name: `${user.firstName} ${user.lastName}`.trim(),
    email: user.email,
  };
}

export function generateLocalId(users) {
  const maxId = users.reduce((max, user) => Math.max(max, user.id), 0);
  return maxId + 1;
}

export function sortUsers(users, sortField, sortDirection) {
  const sorted = [...users].sort((a, b) => {
    const aValue = (a[sortField] ?? '').toString().toLowerCase();
    const bValue = (b[sortField] ?? '').toString().toLowerCase();

    if (aValue < bValue) return sortDirection === 'asc' ? -1 : 1;
    if (aValue > bValue) return sortDirection === 'asc' ? 1 : -1;
    return 0;
  });

  return sorted;
}

export function filterUsers(users, searchQuery, filters) {
  const query = searchQuery.trim().toLowerCase();

  return users.filter((user) => {
    const matchesSearch =
      !query ||
      user.firstName.toLowerCase().includes(query) ||
      user.lastName.toLowerCase().includes(query) ||
      user.email.toLowerCase().includes(query) ||
      user.department.toLowerCase().includes(query);

    const matchesDepartment =
      !filters.department || user.department === filters.department;

    const matchesFirstName =
      !filters.firstName ||
      user.firstName.toLowerCase().includes(filters.firstName.toLowerCase());

    const matchesLastName =
      !filters.lastName ||
      user.lastName.toLowerCase().includes(filters.lastName.toLowerCase());

    return matchesSearch && matchesDepartment && matchesFirstName && matchesLastName;
  });
}

export function paginateUsers(users, page, pageSize) {
  const start = (page - 1) * pageSize;
  return users.slice(start, start + pageSize);
}
