import { useState } from 'react';
import { CheckCircle, XCircle, Clock, Globe } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { formatDate } from '../../utils/storage';
import Badge from '../../components/ui/Badge';
import ConfirmDialog from '../../components/ui/ConfirmDialog';

export default function Reservas() {
  const { state, dispatch, aprobarReserva } = useApp();
  const [confirmAprobar, setConfirmAprobar] = useState(null);
  const [confirmRechazar, setConfirmRechazar] = useState(null);

  const reservas = [...state.reservasSolicitudes].sort((a, b) => b.creadaEn?.localeCompare(a.creadaEn));
  const pendientes = reservas.filter(r => r.estado === 'Pendiente');
  const procesadas = reservas.filter(r => r.estado !== 'Pendiente');

  return (
    <div className="space-y-5 max-w-4xl">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Reservas online</h1>
        {pendientes.length > 0 && (
          <span className="bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 text-sm font-medium px-3 py-1.5 rounded-xl">
            {pendientes.length} pendiente{pendientes.length > 1 ? 's' : ''}
          </span>
        )}
      </div>

      {pendientes.length > 0 && (
        <div>
          <h2 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-3">Esperando aprobación</h2>
          <div className="space-y-3">
            {pendientes.map(r => (
              <div key={r.id} className="bg-white dark:bg-gray-900 border border-amber-200 dark:border-amber-800 rounded-2xl p-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold text-gray-900 dark:text-white">{r.nombre}</h3>
                      <Badge label="Pendiente" />
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-sm text-gray-500 dark:text-gray-400 mt-2">
                      <span>📅 {formatDate(r.fecha)}</span>
                      <span>🕐 {r.hora}</span>
                      <span>📱 {r.telefono}</span>
                      {r.tipo && <span>📷 {r.tipo}</span>}
                    </div>
                    {r.mensaje && <p className="mt-2 text-sm text-gray-600 dark:text-gray-400 bg-gray-50 dark:bg-gray-800 p-3 rounded-xl">{r.mensaje}</p>}
                  </div>
                  <div className="flex gap-2 shrink-0">
                    <button onClick={() => setConfirmAprobar(r)}
                      className="flex items-center gap-1.5 px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-xl text-sm font-medium transition-colors">
                      <CheckCircle size={14} /> Aprobar
                    </button>
                    <button onClick={() => setConfirmRechazar(r)}
                      className="flex items-center gap-1.5 px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-xl text-sm font-medium transition-colors">
                      <XCircle size={14} /> Rechazar
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {procesadas.length > 0 && (
        <div>
          <h2 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-3">Historial</h2>
          <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 overflow-hidden">
            <div className="divide-y divide-gray-50 dark:divide-gray-800">
              {procesadas.map(r => (
                <div key={r.id} className="flex items-center gap-4 p-4">
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-900 dark:text-white">{r.nombre}</p>
                    <p className="text-xs text-gray-400">{formatDate(r.fecha)} · {r.hora} · {r.telefono}</p>
                  </div>
                  <Badge label={r.estado} />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {reservas.length === 0 && (
        <div className="py-16 text-center">
          <Globe size={32} className="mx-auto text-gray-200 dark:text-gray-700 mb-3" />
          <p className="text-gray-400 text-sm">No hay reservas online todavía</p>
          <p className="text-gray-400 text-xs mt-1">Las reservas del sitio web aparecerán acá</p>
        </div>
      )}

      <ConfirmDialog
        open={!!confirmAprobar} onClose={() => setConfirmAprobar(null)}
        onConfirm={() => aprobarReserva(confirmAprobar)}
        title="Aprobar reserva"
        message={`¿Aprobás la reserva de ${confirmAprobar?.nombre}? Se creará una sesión en el calendario.`}
      />
      <ConfirmDialog
        open={!!confirmRechazar} onClose={() => setConfirmRechazar(null)}
        onConfirm={() => dispatch({ type: 'UPDATE_RESERVA', payload: { ...confirmRechazar, estado: 'Rechazada' } })}
        title="Rechazar reserva"
        message={`¿Rechazás la reserva de ${confirmRechazar?.nombre}?`}
        danger
      />
    </div>
  );
}
