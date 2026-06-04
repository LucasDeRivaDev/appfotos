import { useState, useMemo } from 'react';
import { Plus, Search, Edit2, Trash2, Phone, AtSign, Mail, Camera } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { formatCurrency, formatDate, genId } from '../../utils/storage';
import Modal from '../../components/ui/Modal';
import ConfirmDialog from '../../components/ui/ConfirmDialog';
import { Input, Textarea } from '../../components/ui/Input';
import Badge from '../../components/ui/Badge';

const emptyCliente = { nombre: '', telefono: '', instagram: '', email: '', notas: '' };

export default function Clientes() {
  const { state, dispatch } = useApp();
  const [q, setQ] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editando, setEditando] = useState(null);
  const [confirmId, setConfirmId] = useState(null);
  const [detalleId, setDetalleId] = useState(null);
  const [form, setForm] = useState(emptyCliente);

  const clientes = useMemo(() => {
    const ql = q.toLowerCase();
    return state.clientes.filter(c =>
      !q || c.nombre.toLowerCase().includes(ql) || c.telefono.includes(q) || c.instagram?.toLowerCase().includes(ql)
    ).sort((a, b) => a.nombre.localeCompare(b.nombre));
  }, [state.clientes, q]);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const openEdit = (c) => { setEditando(c); setForm(c); setModalOpen(true); };
  const openNew = () => { setEditando(null); setForm(emptyCliente); setModalOpen(true); };

  const handleSave = () => {
    if (!form.nombre.trim()) return;
    if (editando) {
      dispatch({ type: 'UPDATE_CLIENTE', payload: { ...editando, ...form } });
    } else {
      dispatch({ type: 'ADD_CLIENTE', payload: { ...form, id: genId('c'), creadoEn: new Date().toISOString() } });
    }
    setModalOpen(false);
  };

  const sesionesDeCliente = (clienteId) => state.sesiones.filter(s => s.clienteId === clienteId || s.cliente === state.clientes.find(c => c.id === clienteId)?.nombre);
  const detalleCliente = state.clientes.find(c => c.id === detalleId);
  const sesionesDetalle = detalleId ? sesionesDeCliente(detalleId) : [];

  return (
    <div className="space-y-5 max-w-5xl">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Clientes</h1>
        <button onClick={openNew} className="flex items-center gap-2 px-4 py-2.5 bg-fuchsia-600 hover:bg-fuchsia-700 text-white rounded-xl text-sm font-medium transition-colors">
          <Plus size={16} /> Nuevo cliente
        </button>
      </div>

      <div className="flex items-center gap-2 px-3 py-2 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl max-w-sm">
        <Search size={14} className="text-gray-400" />
        <input value={q} onChange={e => setQ(e.target.value)} placeholder="Buscar por nombre, teléfono..."
          className="flex-1 text-sm bg-transparent outline-none text-gray-900 dark:text-white placeholder:text-gray-400" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {clientes.map(c => {
          const sesiones = sesionesDeCliente(c.id);
          const total = sesiones.reduce((a, s) => a + (s.precio || 0), 0);
          return (
            <div key={c.id} className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-fuchsia-400 to-purple-600 flex items-center justify-center text-white font-bold text-sm">
                  {c.nombre.charAt(0).toUpperCase()}
                </div>
                <div className="flex gap-1">
                  <button onClick={() => openEdit(c)} className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-400 hover:text-fuchsia-600 transition-colors">
                    <Edit2 size={13} />
                  </button>
                  <button onClick={() => setConfirmId(c.id)} className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-gray-400 hover:text-red-500 transition-colors">
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">{c.nombre}</h3>
              <div className="space-y-1 text-xs text-gray-400">
                {c.telefono && <p className="flex items-center gap-1.5"><Phone size={11} />{c.telefono}</p>}
                {c.instagram && <p className="flex items-center gap-1.5"><AtSign size={11} />{c.instagram}</p>}
                {c.email && <p className="flex items-center gap-1.5"><Mail size={11} />{c.email}</p>}
              </div>
              <div className="mt-3 pt-3 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between">
                <button onClick={() => setDetalleId(c.id)} className="flex items-center gap-1.5 text-xs text-fuchsia-600 hover:text-fuchsia-700 font-medium">
                  <Camera size={12} />{sesiones.length} sesion{sesiones.length !== 1 ? 'es' : ''}
                </button>
                <span className="text-xs font-semibold text-gray-700 dark:text-gray-300">{formatCurrency(total)}</span>
              </div>
            </div>
          );
        })}
        {clientes.length === 0 && (
          <div className="col-span-full py-16 text-center text-gray-400 text-sm">No hay clientes</div>
        )}
      </div>

      {/* Modal form */}
      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editando ? 'Editar cliente' : 'Nuevo cliente'} size="md">
        <div className="space-y-4">
          <Input label="Nombre *" value={form.nombre} onChange={e => set('nombre', e.target.value)} placeholder="Nombre completo" />
          <div className="grid grid-cols-2 gap-3">
            <Input label="Teléfono" value={form.telefono} onChange={e => set('telefono', e.target.value)} placeholder="+54 342..." type="tel" />
            <Input label="Instagram" value={form.instagram} onChange={e => set('instagram', e.target.value)} placeholder="@usuario" />
          </div>
          <Input label="Email" value={form.email} onChange={e => set('email', e.target.value)} placeholder="email@ejemplo.com" type="email" />
          <Textarea label="Notas" value={form.notas} onChange={e => set('notas', e.target.value)} placeholder="Observaciones..." rows={2} />
          <div className="flex gap-3 justify-end">
            <button onClick={() => setModalOpen(false)} className="px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">Cancelar</button>
            <button onClick={handleSave} className="px-5 py-2 rounded-xl bg-fuchsia-600 hover:bg-fuchsia-700 text-white text-sm font-medium transition-colors">Guardar</button>
          </div>
        </div>
      </Modal>

      {/* Modal historial */}
      <Modal open={!!detalleId} onClose={() => setDetalleId(null)} title={`Historial — ${detalleCliente?.nombre}`} size="lg">
        <div className="space-y-3">
          {sesionesDetalle.length === 0 ? (
            <p className="text-center text-gray-400 py-6">Sin sesiones registradas</p>
          ) : sesionesDetalle.map(s => (
            <div key={s.id} className="flex items-center gap-4 p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
              <div className="text-center min-w-[48px]">
                <p className="font-bold text-fuchsia-600">{s.fecha.split('-')[2]}</p>
                <p className="text-xs text-gray-400">{['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'][parseInt(s.fecha.split('-')[1])-1]}</p>
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900 dark:text-white">{s.tipo}</p>
                <p className="text-xs text-gray-400">{s.hora} · {s.ubicacion}</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold text-gray-900 dark:text-white">{formatCurrency(s.precio)}</p>
                <Badge label={s.estado} />
              </div>
            </div>
          ))}
        </div>
      </Modal>

      <ConfirmDialog open={!!confirmId} onClose={() => setConfirmId(null)} onConfirm={() => dispatch({ type: 'DELETE_CLIENTE', id: confirmId })}
        title="Eliminar cliente" message="¿Eliminás este cliente?" danger />
    </div>
  );
}
