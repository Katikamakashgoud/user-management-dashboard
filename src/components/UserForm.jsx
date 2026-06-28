import { useEffect, useState } from 'react';
import { DEPARTMENTS } from '../utils/constants';
import { hasValidationErrors, validateUserForm } from '../utils/validators';

const EMPTY_FORM = {
  firstName: '',
  lastName: '',
  email: '',
  department: '',
};

export default function UserForm({ isOpen, user, onSubmit, onClose }) {
  const [values, setValues] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const isEditing = Boolean(user);

  useEffect(() => {
    if (isOpen) {
      setValues(
        user
          ? {
              firstName: user.firstName,
              lastName: user.lastName,
              email: user.email,
              department: user.department,
            }
          : EMPTY_FORM
      );
      setErrors({});
      setSubmitting(false);
    }
  }, [isOpen, user]);

  if (!isOpen) return null;

  const handleChange = (field, value) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validateUserForm(values);
    if (hasValidationErrors(validationErrors)) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);

    try {
      await onSubmit(values);
      onClose();
    } catch {
      // Error handled by parent hook
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
      <div
        className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl"
        role="dialog"
        aria-modal="true"
        aria-labelledby="form-title"
      >
        <div className="mb-6 flex items-center justify-between">
          <h2 id="form-title" className="text-lg font-semibold text-slate-900">
            {isEditing ? 'Edit User' : 'Add New User'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
            aria-label="Close form"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="firstName" className="mb-1 block text-sm font-medium text-slate-700">
                First Name *
              </label>
              <input
                id="firstName"
                type="text"
                value={values.firstName}
                onChange={(e) => handleChange('firstName', e.target.value)}
                className={`w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 ${
                  errors.firstName ? 'border-red-300 focus:border-red-500' : 'border-slate-300 focus:border-indigo-500'
                }`}
              />
              {errors.firstName && (
                <p className="mt-1 text-xs text-red-600">{errors.firstName}</p>
              )}
            </div>

            <div>
              <label htmlFor="lastName" className="mb-1 block text-sm font-medium text-slate-700">
                Last Name *
              </label>
              <input
                id="lastName"
                type="text"
                value={values.lastName}
                onChange={(e) => handleChange('lastName', e.target.value)}
                className={`w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 ${
                  errors.lastName ? 'border-red-300 focus:border-red-500' : 'border-slate-300 focus:border-indigo-500'
                }`}
              />
              {errors.lastName && (
                <p className="mt-1 text-xs text-red-600">{errors.lastName}</p>
              )}
            </div>
          </div>

          <div>
            <label htmlFor="email" className="mb-1 block text-sm font-medium text-slate-700">
              Email *
            </label>
            <input
              id="email"
              type="email"
              value={values.email}
              onChange={(e) => handleChange('email', e.target.value)}
              className={`w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 ${
                errors.email ? 'border-red-300 focus:border-red-500' : 'border-slate-300 focus:border-indigo-500'
              }`}
            />
            {errors.email && (
              <p className="mt-1 text-xs text-red-600">{errors.email}</p>
            )}
          </div>

          <div>
            <label htmlFor="department" className="mb-1 block text-sm font-medium text-slate-700">
              Department *
            </label>
            <select
              id="department"
              value={values.department}
              onChange={(e) => handleChange('department', e.target.value)}
              className={`w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 ${
                errors.department ? 'border-red-300 focus:border-red-500' : 'border-slate-300 focus:border-indigo-500'
              }`}
            >
              <option value="">Select department</option>
              {DEPARTMENTS.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
            {errors.department && (
              <p className="mt-1 text-xs text-red-600">{errors.department}</p>
            )}
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              disabled={submitting}
              className="flex-1 rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="flex-1 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-500 disabled:opacity-50"
            >
              {submitting ? 'Saving...' : isEditing ? 'Update User' : 'Add User'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
