import { useEffect, useState } from 'react';
import { DEPARTMENTS } from '../utils/constants';

export default function FilterPopup({ isOpen, filters, onApply, onClose, onClear }) {
  const [localFilters, setLocalFilters] = useState(filters);

  useEffect(() => {
    if (isOpen) {
      setLocalFilters(filters);
    }
  }, [isOpen, filters]);

  if (!isOpen) return null;

  const handleChange = (field, value) => {
    setLocalFilters((prev) => ({ ...prev, [field]: value }));
  };

  const handleApply = () => {
    onApply(localFilters);
    onClose();
  };

  const handleClear = () => {
    const cleared = { firstName: '', lastName: '', department: '' };
    setLocalFilters(cleared);
    onClear();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-slate-900/50 p-4 pt-20">
      <div
        className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl"
        role="dialog"
        aria-modal="true"
        aria-labelledby="filter-title"
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 id="filter-title" className="text-lg font-semibold text-slate-900">
            Filter Users
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
            aria-label="Close filters"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label htmlFor="filter-firstName" className="mb-1 block text-sm font-medium text-slate-700">
              First Name
            </label>
            <input
              id="filter-firstName"
              type="text"
              value={localFilters.firstName}
              onChange={(e) => handleChange('firstName', e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              placeholder="Filter by first name"
            />
          </div>

          <div>
            <label htmlFor="filter-lastName" className="mb-1 block text-sm font-medium text-slate-700">
              Last Name
            </label>
            <input
              id="filter-lastName"
              type="text"
              value={localFilters.lastName}
              onChange={(e) => handleChange('lastName', e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              placeholder="Filter by last name"
            />
          </div>

          <div>
            <label htmlFor="filter-department" className="mb-1 block text-sm font-medium text-slate-700">
              Department
            </label>
            <select
              id="filter-department"
              value={localFilters.department}
              onChange={(e) => handleChange('department', e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            >
              <option value="">All Departments</option>
              {DEPARTMENTS.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-6 flex gap-3">
          <button
            type="button"
            onClick={handleClear}
            className="flex-1 rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Clear
          </button>
          <button
            type="button"
            onClick={handleApply}
            className="flex-1 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-500"
          >
            Apply Filters
          </button>
        </div>
      </div>
    </div>
  );
}
