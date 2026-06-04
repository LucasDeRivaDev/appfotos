import Modal from './Modal';

export default function ConfirmDialog({ open, onClose, onConfirm, title = '¿Estás seguro?', message, danger = false }) {
  return (
    <Modal open={open} onClose={onClose} title={title} size="sm">
      <p className="text-gray-600 dark:text-gray-400 mb-6">{message}</p>
      <div className="flex gap-3 justify-end">
        <button onClick={onClose} className="px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors text-sm font-medium">
          Cancelar
        </button>
        <button
          onClick={() => { onConfirm(); onClose(); }}
          className={`px-4 py-2 rounded-xl text-white text-sm font-medium transition-colors ${danger ? 'bg-red-500 hover:bg-red-600' : 'bg-fuchsia-600 hover:bg-fuchsia-700'}`}
        >
          Confirmar
        </button>
      </div>
    </Modal>
  );
}
