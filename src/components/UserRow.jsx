export default function UserRow({ user, onEdit, onDelete }) {
  return (
    <tr className="transition hover:bg-slate-50">
      <td className="whitespace-nowrap px-4 py-4 text-sm font-medium text-slate-900 sm:px-6">
        {user.firstName}
      </td>
      <td className="whitespace-nowrap px-4 py-4 text-sm text-slate-700 sm:px-6">
        {user.lastName}
      </td>
      <td className="hidden whitespace-nowrap px-4 py-4 text-sm text-slate-600 md:table-cell sm:px-6">
        {user.email}
      </td>
      <td className="whitespace-nowrap px-4 py-4 sm:px-6">
        <span className="inline-flex rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-medium text-indigo-700">
          {user.department}
        </span>
      </td>
      <td className="whitespace-nowrap px-4 py-4 text-right text-sm sm:px-6">
        <div className="flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={() => onEdit(user)}
            className="rounded-lg p-1.5 text-slate-500 transition hover:bg-indigo-50 hover:text-indigo-600"
            aria-label={`Edit ${user.firstName} ${user.lastName}`}
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
              />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => onDelete(user)}
            className="rounded-lg p-1.5 text-slate-500 transition hover:bg-red-50 hover:text-red-600"
            aria-label={`Delete ${user.firstName} ${user.lastName}`}
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
              />
            </svg>
          </button>
        </div>
      </td>
    </tr>
  );
}
