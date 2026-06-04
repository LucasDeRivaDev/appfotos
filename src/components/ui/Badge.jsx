const colors = {
  Consulta:   'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300',
  Confirmada: 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300',
  Realizada:  'bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300',
  Entregada:  'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400',
  Cancelada:  'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300',
  Pendiente:  'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-300',
  Editando:   'bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-300',
  'Lista para entregar': 'bg-teal-100 text-teal-700 dark:bg-teal-900/40 dark:text-teal-300',
  Aprobada:   'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300',
  Rechazada:  'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300',
};

export default function Badge({ label, className = '' }) {
  const cls = colors[label] || 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400';
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${cls} ${className}`}>
      {label}
    </span>
  );
}
