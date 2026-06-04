import { useState, useMemo } from 'react';
import { Package, CheckCircle, Edit2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { formatDate, formatCurrency } from '../../utils/storage';
import Badge from '../../components/ui/Badge';
import { ESTADOS_ENTREGA } from '../../data/mockData';
import { Select } from '../../components/ui/Input';

const ORDEN = { 'Pendiente': 0, 'Editando': 1, 'Lista para entregar': 2, 'Entregada': 3 };

export default function Entregas() {
  const { state, dispatch } = useApp();
  const [filtro, setFiltro] = useState('');

  const sesiones = useMemo(() => {
    return state.sesiones
      .filter(s => s.estado !== 'Cancelada' && s.estado !== 'Consulta')
      .filter(s => !filtro || s.estadoEntrega === filtro)
      .sort((a, b) => (ORDEN[a.estadoEntrega] || 0) - (ORDEN[b.estadoEntrega] || 0) || a.fecha.localeCompare(b.fecha));
  }, [state.sesiones, filtro]);

  const cambiarEstado = (sesion, nuevoEstado) => {
    dispatch({ type: 'UPDATE_SESION', payload: { ...sesion, estadoEntrega: nuevoEstado } });
  };

  const countsPorEstado = useMemo(() => {
    const counts = {};
    state.sesiones.forEach(s => {
      if (s.estado !== 'Cancelada' && s.estado !== 'Consulta') {
        counts[s.estadoEntrega] = (counts[s.estadoEntrega] || 0) + 1;
      }
    });
    return counts;
  }, [state.sesiones]);

  return (
    <div className="space-y-5 max-w-5xl">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Entregas</h1>
      </div>

      {/* Resumen por estado */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {Object.entries(ESTADOS_ENTREGA).map(([k, label]) => (
          <button key={k} onClick={() => setFiltro(filtro === label ? '' : label)}
            className={`p-4 rounded-2xl border text-left transition-all ${filtro === label ? 'border-fuchsia-400 bg-fuchsia-50 dark:bg-fuchsia-900/20' : 'border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 hover:border-gray-200 dark:hover:border-gray-700'}`}>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">{countsPorEstado[label] || 0}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{label}</p>
          </button>
        ))}
      </div>

      {/* Lista */}
      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 overflow-hidden">
        {sesiones.length === 0 ? (
          <div className="py-16 text-center text-sm text-gray-400">
            {filtro ? `No hay sesiones en estado "${filtro}"` : 'No hay sesiones'}
          </div>
        ) : (
          <div className="divide-y divide-gray-50 dark:divide-gray-800">
            {sesiones.map(s => (
              <div key={s.id} className="flex items-center gap-4 p-4 hover:bg-gray-50 dark:hover:bg-gray-800/40 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-fuchsia-100 dark:bg-fuchsia-900/30 flex items-center justify-center shrink-0">
                  <Package size={18} className="text-fuchsia-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-gray-900 dark:text-white">{s.cliente}</p>
                  <p className="text-xs text-gray-400">{formatDate(s.fecha)} · {s.tipo} · {formatCurrency(s.precio)}</p>
                </div>
                <div className="flex items-center gap-3">
                  <Badge label={s.estado} />
                  <select
                    value={s.estadoEntrega}
                    onChange={e => cambiarEstado(s, e.target.value)}
                    className="text-xs px-2 py-1.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 outline-none cursor-pointer">
                    {Object.values(ESTADOS_ENTREGA).map(e => <option key={e}>{e}</option>)}
                  </select>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
