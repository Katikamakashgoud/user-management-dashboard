import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  createUser,
  deleteUser as deleteUserApi,
  fetchUsers,
  updateUser as updateUserApi,
} from '../api/userService';
import { SORT_DIRECTIONS } from '../utils/constants';
import {
  filterUsers,
  generateLocalId,
  paginateUsers,
  sortUsers,
} from '../utils/helpers';

const INITIAL_FILTERS = {
  firstName: '',
  lastName: '',
  department: '',
};

export function useUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [sortField, setSortField] = useState('firstName');
  const [sortDirection, setSortDirection] = useState(SORT_DIRECTIONS.ASC);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const loadUsers = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const data = await fetchUsers();
      setUsers(data);
    } catch (err) {
      setError(err.message || 'Failed to load users');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  const processedUsers = useMemo(() => {
    const filtered = filterUsers(users, searchQuery, filters);
    return sortUsers(filtered, sortField, sortDirection);
  }, [users, searchQuery, filters, sortField, sortDirection]);

  const totalPages = useMemo(
    () => Math.max(1, Math.ceil(processedUsers.length / pageSize)),
    [processedUsers.length, pageSize]
  );

  const paginatedUsers = useMemo(
    () => paginateUsers(processedUsers, page, pageSize),
    [processedUsers, page, pageSize]
  );

  useEffect(() => {
    if (page > totalPages) {
      setPage(totalPages);
    }
  }, [page, totalPages]);

  const handleSort = useCallback(
    (field) => {
      if (sortField === field) {
        setSortDirection((prev) =>
          prev === SORT_DIRECTIONS.ASC ? SORT_DIRECTIONS.DESC : SORT_DIRECTIONS.ASC
        );
      } else {
        setSortField(field);
        setSortDirection(SORT_DIRECTIONS.ASC);
      }
    },
    [sortField]
  );

  const handleSearchChange = useCallback((value) => {
    setSearchQuery(value);
    setPage(1);
  }, []);

  const handleFiltersChange = useCallback((newFilters) => {
    setFilters(newFilters);
    setPage(1);
  }, []);

  const handlePageSizeChange = useCallback((size) => {
    setPageSize(size);
    setPage(1);
  }, []);

  const addUser = useCallback(async (userData) => {
    setError(null);

    try {
      const created = await createUser(userData);
      const userWithId = { ...created, id: generateLocalId(users) };
      setUsers((prev) => [...prev, userWithId]);
      return userWithId;
    } catch (err) {
      setError(err.message || 'Failed to add user');
      throw err;
    }
  }, [users]);

  const editUser = useCallback(async (id, userData) => {
    setError(null);

    try {
      await updateUserApi(id, userData);
      setUsers((prev) =>
        prev.map((user) => (user.id === id ? { ...user, ...userData } : user))
      );
    } catch (err) {
      setError(err.message || 'Failed to update user');
      throw err;
    }
  }, []);

  const removeUser = useCallback(async (id) => {
    setError(null);

    try {
      await deleteUserApi(id);
      setUsers((prev) => prev.filter((user) => user.id !== id));
    } catch (err) {
      setError(err.message || 'Failed to delete user');
      throw err;
    }
  }, []);

  return {
    users: paginatedUsers,
    totalUsers: processedUsers.length,
    loading,
    error,
    searchQuery,
    filters,
    sortField,
    sortDirection,
    page,
    pageSize,
    totalPages,
    setPage,
    setPageSize: handlePageSizeChange,
    handleSort,
    handleSearchChange,
    handleFiltersChange,
    clearFilters: () => handleFiltersChange(INITIAL_FILTERS),
    addUser,
    editUser,
    removeUser,
    retryLoad: loadUsers,
  };
}
