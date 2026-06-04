import { useState, useMemo } from 'react';
import { CheckCircle, Calendar, Clock } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { genId } from '../../utils/storage';
import { TIPO_SESION } from '../../data/mockData';

const HORAS = ['09:00','10:00','11:00','12:00','14:00','15:00','16:00','17:00','18:00'];

export default function Reservar() {
  const { state, dispatch } = useApp();
  const [form, setForm] = useState({ nombre: '', telefono: '', instagram: '', tipo: '', fecha: '', hora: '', mensaje: '' });
  const [enviado, setEnviado] = useState(false);
  const [errors, setErrors] = useState({});

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const horasDisponibles = useMemo(() => {
    if (!form.fecha) return HORAS;
    // Filtrar horas ya ocupadas
    const ocupadas = state.sesiones
      .filter(s => s.fecha === form.fecha && s.estado !== 'Cancelada')
      .map(s => s.hora);
    // Verificar bloqueos
    const bloqueado = state.bloqueos.some(b => form.fecha >= b.desde && form.fecha <= b.hasta);
    if (bloqueado) return [];
    return HORAS.filter(h => !ocupadas.includes(h));
  }, [form.fecha, state.sesiones, state.bloqueos]);

  const esDiaLaboral = useMemo(() => {
    if (!form.fecha) return true;
    const d = new Date(form.fecha + 'T00:00:00');
    const diasMap = [0, 1, 2, 3, 4, 5, 6]; // dom=0
    const keys = ['domingo', 'lunes', 'martes', 'miercoles', 'jueves', 'viernes', 'sabado'];
    const key = keys[d.getDay()];
    return state.horarioLaboral[key]?.activo ?? false;
  }, [form.fecha, state.horarioLaboral]);

  const validate = () => {
    const e = {};
    if (!form.nombre.trim()) e.nombre = 'Requerido';
    if (!form.telefono.trim()) e.telefono = 'Requerido';
    if (!form.fecha) e.fecha = 'Requerido';
    if (!form.hora) e.hora = 'Requerido';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    dispatch({
      type: 'ADD_RESERVA',
      payload: { ...form, id: genId('r'), estado: 'Pendiente', creadaEn: new Date().toISOString() }
    });
    setEnviado(true);
  };

  if (enviado) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <div className="w-20 h-20 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center mx-auto mb-5">
            <CheckCircle size={40} className="text-green-500" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">¡Solicitud enviada!</h2>
          <p className="text-gray-500 dark:text-gray-400 mb-6">
            Tu solicitud para el <strong>{form.fecha}</strong> a las <strong>{form.hora}</strong> fue recibida.
            Te contactaremos a la brevedad para confirmar.
          </p>
          <button onClick={() => { setEnviado(false); setForm({ nombre: '', telefono: '', instagram: '', tipo: '', fecha: '', hora: '', mensaje: '' }); }}
            className="px-6 py-3 bg-fuchsia-600 hover:bg-fuchsia-700 text-white rounded-xl font-medium transition-colors">
            Hacer otra reserva
          </button>
        </div>
      </div>
    );
  }

  const today = new Date().toISOString().split('T')[0];

  return (
    <div>
      <div className="bg-gradient-to-br from-gray-950 via-purple-950 to-gray-950 py-20 px-4 text-center">
        <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">Reservar sesión</h1>
        <p className="text-white/70 text-lg">Completá el formulario y te confirmamos a la brevedad</p>
      </div>

      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-16">
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Datos personales */}
          <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-6 space-y-4">
            <h2 className="font-semibold text-gray-900 dark:text-white">Tus datos</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Nombre *</label>
                <input value={form.nombre} onChange={e => set('nombre', e.target.value)}
                  placeholder="Tu nombre completo"
                  className={`px-3 py-2.5 rounded-xl border text-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-white outline-none focus:ring-2 focus:border-transparent ${errors.nombre ? 'border-red-400 focus:ring-red-400' : 'border-gray-200 dark:border-gray-700 focus:ring-fuchsia-500'}`} />
                {errors.nombre && <p className="text-xs text-red-500">{errors.nombre}</p>}
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Teléfono *</label>
                <input value={form.telefono} onChange={e => set('telefono', e.target.value)} type="tel"
                  placeholder="+54 342 000-0000"
                  className={`px-3 py-2.5 rounded-xl border text-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-white outline-none focus:ring-2 focus:border-transparent ${errors.telefono ? 'border-red-400 focus:ring-red-400' : 'border-gray-200 dark:border-gray-700 focus:ring-fuchsia-500'}`} />
                {errors.telefono && <p className="text-xs text-red-500">{errors.telefono}</p>}
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Instagram</label>
                <input value={form.instagram} onChange={e => set('instagram', e.target.value)}
                  placeholder="@usuario"
                  className="px-3 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 text-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-fuchsia-500 focus:border-transparent" />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Tipo de sesión</label>
                <select value={form.tipo} onChange={e => set('tipo', e.target.value)}
                  className="px-3 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 text-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-fuchsia-500 focus:border-transparent">
                  <option value="">Seleccioná...</option>
                  {TIPO_SESION.map(t => <option key={t}>{t}</option>)}
                </select>
              </div>
            </div>
          </div>

          {/* Fecha y hora */}
          <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-6 space-y-4">
            <h2 className="font-semibold text-gray-900 dark:text-white flex items-center gap-2">
              <Calendar size={16} className="text-fuchsia-500" /> Fecha y hora
            </h2>
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Fecha *</label>
              <input type="date" min={today} value={form.fecha} onChange={e => { set('fecha', e.target.value); set('hora', ''); }}
                className={`px-3 py-2.5 rounded-xl border text-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-white outline-none focus:ring-2 focus:border-transparent ${errors.fecha ? 'border-red-400 focus:ring-red-400' : 'border-gray-200 dark:border-gray-700 focus:ring-fuchsia-500'}`} />
              {errors.fecha && <p className="text-xs text-red-500">{errors.fecha}</p>}
            </div>

            {form.fecha && !esDiaLaboral && (
              <div className="bg-red-50 dark:bg-red-900/10 border border-red-200 dark:border-red-800 rounded-xl p-3 text-sm text-red-600 dark:text-red-400">
                Este día no está disponible. Por favor elegí otra fecha.
              </div>
            )}

            {form.fecha && esDiaLaboral && (
              <div>
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300 block mb-2">
                  <Clock size={13} className="inline mr-1" /> Horario disponible *
                </label>
                {horasDisponibles.length === 0 ? (
                  <p className="text-sm text-red-500">No hay horarios disponibles para este día. Elegí otra fecha.</p>
                ) : (
                  <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                    {horasDisponibles.map(h => (
                      <button key={h} type="button" onClick={() => set('hora', h)}
                        className={`py-2.5 rounded-xl text-sm font-medium transition-colors ${form.hora === h ? 'bg-fuchsia-600 text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-fuchsia-50 dark:hover:bg-fuchsia-900/20 hover:text-fuchsia-600'}`}>
                        {h}
                      </button>
                    ))}
                  </div>
                )}
                {errors.hora && <p className="text-xs text-red-500 mt-1">{errors.hora}</p>}
              </div>
            )}
          </div>

          {/* Mensaje */}
          <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-6">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300 block mb-2">Mensaje / Descripción (opcional)</label>
            <textarea value={form.mensaje} onChange={e => set('mensaje', e.target.value)} rows={3}
              placeholder="Contanos más sobre la sesión que tenés en mente..."
              className="w-full px-3 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 text-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-white resize-none outline-none focus:ring-2 focus:ring-fuchsia-500 focus:border-transparent placeholder:text-gray-400" />
          </div>

          <button type="submit"
            className="w-full py-4 bg-fuchsia-600 hover:bg-fuchsia-700 text-white rounded-2xl font-semibold text-lg transition-colors shadow-lg shadow-fuchsia-500/20">
            Enviar solicitud de reserva
          </button>

          <p className="text-center text-xs text-gray-400">
            Una vez que recibamos tu solicitud, te confirmaremos la sesión lo antes posible.
          </p>
        </form>
      </div>
    </div>
  );
}
