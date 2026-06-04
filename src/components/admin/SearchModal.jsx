import { useState, useEffect } from 'react';
import { Search, Camera, Users } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useNavigate } from 'react-router-dom';
import { formatDate } from '../../utils/storage';
import Badge from '../ui/Badge';

export default function SearchModal({ open, onClose }) {
  const [q, setQ] = useState('');
  const { state } = useApp();
  const navigate = useNavigate();

  useEffect(() => {
    if (!open) { setQ(''); return; }
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [open, onClose]);

  useEffect(() => {
    const handler = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') { e.preventDefault(); open ? onClose() : null; }
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [open, onClose]);

  if (!open) return null;

  const ql = q.toLowerCase().trim();
  const sesiones = ql ? state.sesiones.filter(s =>
    s.cliente.toLowerCase().includes(ql) || s.telefono.includes(ql) || s.tipo?.toLowerCase().includes(ql)
  ).slice(0, 5) : [];
  const clientes = ql ? state.clientes.filter(c =>
    c.nombre.toLowerCase().includes(ql) || c.telefono.includes(ql) || c.instagram?.toLowerCase().includes(ql)
  ).slice(0, 5) : [];

  const hasResults = sesiones.length > 0 || clientes.length > 0;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-lg bg-white dark:bg-gray-900 rounded-2xl shadow-2xl overflow-hidden">
        <div className="flex items-center gap-3 p-4 border-b border-gray-100 dark:border-gray-800">
          <Search size={18} className="text-gray-400" />
          <input
            autoFocus
            value={q} onChange={e => setQ(e.target.value)}
            placeholder="Buscar sesiones, clientes..."
            className="flex-1 bg-transparent text-gray-900 dark:text-white placeholder:text-gray-400 text-sm outline-none"
          />
          <kbd className="text-xs text-gray-400 dark:text-gray-600 bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded-lg">ESC</kbd>
        </div>

        {q && !hasResults && (
          <p className="p-6 text-center text-sm text-gray-400">Sin resultados para "{q}"</p>
        )}

        {hasResults && (
          <div className="max-h-80 overflow-y-auto p-2">
            {sesiones.length > 0 && (
              <div className="mb-2">
                <p className="text-xs font-medium text-gray-400 uppercase tracking-wide px-2 py-1">Sesiones</p>
                {sesiones.map(s => (
                  <button key={s.id} onClick={() => { navigate('/admin/sesiones'); onClose(); }}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 text-left transition-colors">
                    <Camera size={15} className="text-fuchsia-500 shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{s.cliente}</p>
                      <p className="text-xs text-gray-400">{formatDate(s.fecha)} — {s.tipo}</p>
                    </div>
                    <Badge label={s.estado} />
                  </button>
                ))}
              </div>
            )}
            {clientes.length > 0 && (
              <div>
                <p className="text-xs font-medium text-gray-400 uppercase tracking-wide px-2 py-1">Clientes</p>
                {clientes.map(c => (
                  <button key={c.id} onClick={() => { navigate('/admin/clientes'); onClose(); }}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 text-left transition-colors">
                    <Users size={15} className="text-purple-500 shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{c.nombre}</p>
                      <p className="text-xs text-gray-400">{c.telefono}</p>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {!q && (
          <p className="p-6 text-center text-sm text-gray-400">Escribí para buscar sesiones o clientes</p>
        )}
      </div>
    </div>
  );
}
