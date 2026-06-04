import { useState } from 'react';
import { Plus, Trash2, Clock, Ban } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { genId, formatDate } from '../../utils/storage';
import { Input } from '../../components/ui/Input';

const DIAS = [
  { key: 'lunes', label: 'Lunes' },
  { key: 'martes', label: 'Martes' },
  { key: 'miercoles', label: 'Miércoles' },
  { key: 'jueves', label: 'Jueves' },
  { key: 'viernes', label: 'Viernes' },
  { key: 'sabado', label: 'Sábado' },
  { key: 'domingo', label: 'Domingo' },
];

export default function Horario() {
  const { state, dispatch } = useApp();
  const horario = state.horarioLaboral;
  const bloqueos = state.bloqueos;

  const [nuevoBloqueo, setNuevoBloqueo] = useState({ desde: '', hasta: '', motivo: '' });

  const updateDia = (dia, campo, valor) => {
    dispatch({ type: 'UPDATE_HORARIO', payload: { ...horario, [dia]: { ...horario[dia], [campo]: valor } } });
  };

  const addBloqueo = () => {
    if (!nuevoBloqueo.desde) return;
    dispatch({ type: 'ADD_BLOQUEO', payload: { ...nuevoBloqueo, id: genId('b'), hasta: nuevoBloqueo.hasta || nuevoBloqueo.desde } });
    setNuevoBloqueo({ desde: '', hasta: '', motivo: '' });
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Horario laboral</h1>

      {/* Horario semanal */}
      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5">
        <h2 className="font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
          <Clock size={16} className="text-fuchsia-500" /> Días y horarios
        </h2>
        <div className="space-y-3">
          {DIAS.map(({ key, label }) => {
            const d = horario[key] || { activo: false, desde: '', hasta: '' };
            return (
              <div key={key} className={`flex items-center gap-4 p-3 rounded-xl transition-colors ${d.activo ? 'bg-fuchsia-50 dark:bg-fuchsia-900/10' : 'bg-gray-50 dark:bg-gray-800'}`}>
                <button
                  onClick={() => updateDia(key, 'activo', !d.activo)}
                  className={`w-10 h-6 rounded-full transition-colors shrink-0 relative ${d.activo ? 'bg-fuchsia-600' : 'bg-gray-300 dark:bg-gray-600'}`}>
                  <div className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${d.activo ? 'left-[18px]' : 'left-0.5'}`} />
                </button>
                <span className={`w-24 text-sm font-medium ${d.activo ? 'text-gray-900 dark:text-white' : 'text-gray-400'}`}>{label}</span>
                {d.activo && (
                  <div className="flex items-center gap-2 flex-1">
                    <input type="time" value={d.desde} onChange={e => updateDia(key, 'desde', e.target.value)}
                      className="px-2 py-1.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-fuchsia-500 focus:border-transparent" />
                    <span className="text-gray-400 text-sm">a</span>
                    <input type="time" value={d.hasta} onChange={e => updateDia(key, 'hasta', e.target.value)}
                      className="px-2 py-1.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-fuchsia-500 focus:border-transparent" />
                  </div>
                )}
                {!d.activo && <span className="text-sm text-gray-400">No trabajás este día</span>}
              </div>
            );
          })}
        </div>
      </div>

      {/* Bloqueos */}
      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5">
        <h2 className="font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
          <Ban size={16} className="text-red-500" /> Bloqueos y vacaciones
        </h2>

        {/* Agregar bloqueo */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 mb-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-gray-500">Desde</label>
            <input type="date" value={nuevoBloqueo.desde} onChange={e => setNuevoBloqueo(b => ({ ...b, desde: e.target.value }))}
              className="px-3 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-sm text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-fuchsia-500 focus:border-transparent" />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-gray-500">Hasta</label>
            <input type="date" value={nuevoBloqueo.hasta} onChange={e => setNuevoBloqueo(b => ({ ...b, hasta: e.target.value }))}
              className="px-3 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-sm text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-fuchsia-500 focus:border-transparent" />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-gray-500">Motivo</label>
            <input value={nuevoBloqueo.motivo} onChange={e => setNuevoBloqueo(b => ({ ...b, motivo: e.target.value }))}
              placeholder="Vacaciones, feriado..."
              className="px-3 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-sm text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-fuchsia-500 focus:border-transparent" />
          </div>
          <div className="flex items-end">
            <button onClick={addBloqueo} className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-red-500 hover:bg-red-600 text-white rounded-xl text-sm font-medium transition-colors">
              <Plus size={14} /> Bloquear
            </button>
          </div>
        </div>

        {/* Lista de bloqueos */}
        {bloqueos.length === 0 ? (
          <p className="text-center text-sm text-gray-400 py-4">No hay bloqueos configurados</p>
        ) : (
          <div className="space-y-2">
            {bloqueos.map(b => (
              <div key={b.id} className="flex items-center justify-between p-3 bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/30 rounded-xl">
                <div>
                  <p className="text-sm font-medium text-gray-900 dark:text-white">
                    {formatDate(b.desde)}{b.hasta !== b.desde ? ` → ${formatDate(b.hasta)}` : ''}
                  </p>
                  {b.motivo && <p className="text-xs text-gray-400">{b.motivo}</p>}
                </div>
                <button onClick={() => dispatch({ type: 'DELETE_BLOQUEO', id: b.id })}
                  className="p-1.5 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/30 text-red-400 hover:text-red-600 transition-colors">
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
