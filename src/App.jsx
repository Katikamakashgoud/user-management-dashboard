import { useState } from 'react';
import ConfirmDelete from './components/ConfirmDelete';
import FilterPopup from './components/FilterPopup';
import Header from './components/Header';
import Pagination from './components/Pagination';
import SearchBar from './components/SearchBar';
import UserForm from './components/UserForm';
import UserTable from './components/UserTable';
import { useUsers } from './hooks/useUsers';

export default function App() {
  const {
    users,
    totalUsers,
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
    setPageSize,
    handleSort,
    handleSearchChange,
    handleFiltersChange,
    clearFilters,
    addUser,
    editUser,
    removeUser,
    retryLoad,
  } = useUsers();

  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  const handleAddUser = () => {
    setSelectedUser(null);
    setIsFormOpen(true);
  };

  const handleEditUser = (user) => {
    setSelectedUser(user);
    setIsFormOpen(true);
  };

  const handleDeleteUser = (user) => {
    setSelectedUser(user);
    setIsDeleteOpen(true);
  };

  const handleFormSubmit = async (formData) => {
    if (selectedUser) {
      await editUser(selectedUser.id, formData);
    } else {
      await addUser(formData);
    }
  };

  const activeFilterCount = Object.values(filters).filter(Boolean).length;

  return (
    <div className="min-h-screen">
      <Header onAddUser={handleAddUser} />

      <main className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
        {error && (
          <div
            className="flex items-start justify-between gap-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3"
            role="alert"
          >
            <div className="flex items-start gap-3">
              <svg className="mt-0.5 h-5 w-5 shrink-0 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <div>
                <p className="text-sm font-medium text-red-800">Something went wrong</p>
                <p className="mt-0.5 text-sm text-red-700">{error}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={retryLoad}
              className="shrink-0 rounded-lg bg-red-100 px-3 py-1.5 text-sm font-medium text-red-800 hover:bg-red-200"
            >
              Retry
            </button>
          </div>
        )}

        <div className="space-y-4">
          <SearchBar
            value={searchQuery}
            onChange={handleSearchChange}
            onFilterClick={() => setIsFilterOpen(true)}
          />

          {activeFilterCount > 0 && (
            <div className="flex items-center gap-2 text-sm text-slate-600">
              <span className="inline-flex items-center rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-medium text-indigo-700">
                {activeFilterCount} filter{activeFilterCount > 1 ? 's' : ''} active
              </span>
              <button
                type="button"
                onClick={clearFilters}
                className="text-indigo-600 hover:text-indigo-500"
              >
                Clear all
              </button>
            </div>
          )}
        </div>

        <UserTable
          users={users}
          loading={loading}
          sortField={sortField}
          sortDirection={sortDirection}
          onSort={handleSort}
          onEdit={handleEditUser}
          onDelete={handleDeleteUser}
        />

        {!loading && totalUsers > 0 && (
          <Pagination
            page={page}
            pageSize={pageSize}
            totalPages={totalPages}
            totalUsers={totalUsers}
            onPageChange={setPage}
            onPageSizeChange={setPageSize}
          />
        )}
      </main>

      <FilterPopup
        isOpen={isFilterOpen}
        filters={filters}
        onApply={handleFiltersChange}
        onClose={() => setIsFilterOpen(false)}
        onClear={clearFilters}
      />

      <UserForm
        isOpen={isFormOpen}
        user={selectedUser}
        onSubmit={handleFormSubmit}
        onClose={() => setIsFormOpen(false)}
      />

      <ConfirmDelete
        isOpen={isDeleteOpen}
        user={selectedUser}
        onConfirm={removeUser}
        onClose={() => setIsDeleteOpen(false)}
      />
    </div>
  );
}
