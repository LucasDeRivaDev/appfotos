export function Input({ label, error, className = '', ...props }) {
  return (
    <div className={`flex flex-col gap-1 ${className}`}>
      {label && <label className="text-sm font-medium text-gray-700 dark:text-gray-300">{label}</label>}
      <input
        {...props}
        className={`w-full px-3 py-2.5 rounded-xl border text-sm transition-colors
          ${error
            ? 'border-red-400 dark:border-red-500 focus:ring-red-400'
            : 'border-gray-200 dark:border-gray-700 focus:ring-fuchsia-500'
          }
          bg-white dark:bg-gray-800 text-gray-900 dark:text-white
          placeholder:text-gray-400 dark:placeholder:text-gray-500
          focus:outline-none focus:ring-2 focus:border-transparent`}
      />
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}

export function Textarea({ label, error, className = '', rows = 3, ...props }) {
  return (
    <div className={`flex flex-col gap-1 ${className}`}>
      {label && <label className="text-sm font-medium text-gray-700 dark:text-gray-300">{label}</label>}
      <textarea
        rows={rows}
        {...props}
        className={`w-full px-3 py-2.5 rounded-xl border text-sm resize-none transition-colors
          ${error
            ? 'border-red-400 dark:border-red-500 focus:ring-red-400'
            : 'border-gray-200 dark:border-gray-700 focus:ring-fuchsia-500'
          }
          bg-white dark:bg-gray-800 text-gray-900 dark:text-white
          placeholder:text-gray-400 dark:placeholder:text-gray-500
          focus:outline-none focus:ring-2 focus:border-transparent`}
      />
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}

export function Select({ label, error, children, className = '', ...props }) {
  return (
    <div className={`flex flex-col gap-1 ${className}`}>
      {label && <label className="text-sm font-medium text-gray-700 dark:text-gray-300">{label}</label>}
      <select
        {...props}
        className={`w-full px-3 py-2.5 rounded-xl border text-sm transition-colors
          ${error
            ? 'border-red-400 dark:border-red-500 focus:ring-red-400'
            : 'border-gray-200 dark:border-gray-700 focus:ring-fuchsia-500'
          }
          bg-white dark:bg-gray-800 text-gray-900 dark:text-white
          focus:outline-none focus:ring-2 focus:border-transparent`}
      >
        {children}
      </select>
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}
