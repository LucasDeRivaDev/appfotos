import { useState, useMemo } from 'react';
import { Plus, Search, Filter, Edit2, Trash2, Phone, AtSign } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { formatCurrency, formatDate, genId } from '../../utils/storage';
import Badge from '../../components/ui/Badge';
import Modal from '../../components/ui/Modal';
import ConfirmDialog from '../../components/ui/ConfirmDialog';
import SesionForm from '../../components/admin/SesionForm';
import { ESTADOS_SESION } from '../../data/mockData';

export default function Sesiones() {
  const { state, dispatch, addSesion } = useApp();
  const [q, setQ] = useState('');
  const [filtroEstado, setFiltroEstado] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editando, setEditando] = useState(null);
  const [confirmId, setConfirmId] = useState(null);

  const sesiones = useMemo(() => {
    return state.sesiones
      .filter(s => {
        const ql = q.toLowerCase();
        const matchQ = !q || s.cliente.toLowerCase().includes(ql) || s.telefono.includes(q) || s.tipo?.toLowerCase().includes(ql);
        const matchE = !filtroEstado || s.estado === filtroEstado;
        return matchQ && matchE;
      })
      .sort((a, b) => b.fecha.localeCompare(a.fecha) || b.hora.localeCompare(a.hora));
  }, [state.sesiones, q, filtroEstado]);

  const handleSave = (data) => {
    if (editando) {
      dispatch({ type: 'UPDATE_SESION', payload: { ...editando, ...data } });
    } else {
      addSesion(data);
    }
    setModalOpen(false);
    setEditando(null);
  };

  const handleEdit = (s) => { setEditando(s); setModalOpen(true); };
  const handleDelete = (id) => { dispatch({ type: 'DELETE_SESION', id }); };

  return (
    <div className="space-y-5 max-w-6xl">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Sesiones</h1>
        <button onClick={() => { setEditando(null); setModalOpen(true); }}
          className="flex items-center gap-2 px-4 py-2.5 bg-fuchsia-600 hover:bg-fuchsia-700 text-white rounded-xl text-sm font-medium transition-colors shadow-sm">
          <Plus size={16} /> Nueva sesión
        </button>
      </div>

      {/* Filtros */}
      <div className="flex flex-wrap gap-3">
        <div className="flex items-center gap-2 flex-1 min-w-48 px-3 py-2 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl">
          <Search size={14} className="text-gray-400" />
          <input value={q} onChange={e => setQ(e.target.value)} placeholder="Buscar cliente, teléfono, tipo..."
            className="flex-1 text-sm bg-transparent outline-none text-gray-900 dark:text-white placeholder:text-gray-400" />
        </div>
        <select value={filtroEstado} onChange={e => setFiltroEstado(e.target.value)}
          className="px-3 py-2 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl text-sm text-gray-700 dark:text-gray-300 outline-none">
          <option value="">Todos los estados</option>
          {Object.values(ESTADOS_SESION).map(e => <option key={e}>{e}</option>)}
        </select>
      </div>

      {/* Tabla / Lista */}
      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 overflow-hidden">
        {sesiones.length === 0 ? (
          <div className="py-16 text-center">
            <p className="text-gray-400 text-sm">No hay sesiones</p>
            <button onClick={() => setModalOpen(true)} className="mt-3 text-fuchsia-600 text-sm font-medium hover:underline">
              Crear primera sesión
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100 dark:border-gray-800">
                  {['Fecha', 'Cliente', 'Tipo', 'Precio', 'Saldo', 'Estado', 'Entrega', ''].map(h => (
                    <th key={h} className="text-left px-4 py-3 text-xs font-medium text-gray-400 uppercase tracking-wide">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50 dark:divide-gray-800">
                {sesiones.map(s => {
                  const saldo = (s.precio || 0) - (s.seña || 0);
                  return (
                    <tr key={s.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                      <td className="px-4 py-3 font-medium text-gray-900 dark:text-white whitespace-nowrap">
                        {formatDate(s.fecha)}
                        <span className="text-gray-400 ml-1 text-xs">{s.hora}</span>
                      </td>
                      <td className="px-4 py-3">
                        <p className="font-medium text-gray-900 dark:text-white">{s.cliente}</p>
                        <div className="flex items-center gap-2 mt-0.5">
                          {s.telefono && <span className="text-xs text-gray-400 flex items-center gap-1"><Phone size={10} />{s.telefono}</span>}
                          {s.instagram && <span className="text-xs text-gray-400 flex items-center gap-1"><AtSign size={10} />{s.instagram}</span>}
                        </div>
                      </td>
                      <td className="px-4 py-3 text-gray-500 dark:text-gray-400">{s.tipo}</td>
                      <td className="px-4 py-3 font-medium text-gray-900 dark:text-white">{formatCurrency(s.precio)}</td>
                      <td className="px-4 py-3">
                        <span className={saldo > 0 ? 'text-orange-600 dark:text-orange-400 font-medium' : 'text-green-600 dark:text-green-400 font-medium'}>
                          {formatCurrency(saldo)}
                        </span>
                      </td>
                      <td className="px-4 py-3"><Badge label={s.estado} /></td>
                      <td className="px-4 py-3"><Badge label={s.estadoEntrega} /></td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1">
                          <button onClick={() => handleEdit(s)} className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-400 hover:text-fuchsia-600 transition-colors">
                            <Edit2 size={14} />
                          </button>
                          <button onClick={() => setConfirmId(s.id)} className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-gray-400 hover:text-red-500 transition-colors">
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <Modal open={modalOpen} onClose={() => { setModalOpen(false); setEditando(null); }}
        title={editando ? 'Editar sesión' : 'Nueva sesión'} size="lg">
        <SesionForm initial={editando} onSave={handleSave} onCancel={() => { setModalOpen(false); setEditando(null); }} />
      </Modal>

      <ConfirmDialog
        open={!!confirmId} onClose={() => setConfirmId(null)}
        onConfirm={() => handleDelete(confirmId)}
        title="Eliminar sesión" message="¿Eliminás esta sesión? No se puede deshacer." danger
      />
    </div>
  );
}
