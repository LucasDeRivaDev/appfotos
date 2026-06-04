import { useState, useMemo } from 'react';
import { CheckCircle, Calendar, Clock, ChevronLeft, ChevronRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { genId } from '../../utils/storage';
import { TIPO_SESION } from '../../data/mockData';

const HORAS = ['09:00','10:00','11:00','12:00','14:00','15:00','16:00','17:00','18:00'];
const DIAS_LABEL = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
const DIAS_LARGO = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
const MESES = ['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];

// Verifica si una hora (ej "10:00") cae dentro de un turno de trabajo principal
function horaEnTurno(hora, turnos, fecha) {
  return turnos
    .filter(t => t.fecha === fecha)
    .some(t => hora >= t.desde && hora < t.hasta);
}

// Obtiene el lunes de la semana de una fecha dada
function lunesDeLaSemana(fecha) {
  const d = new Date(fecha + 'T00:00:00');
  const dia = d.getDay(); // 0=dom, 1=lun...
  const diff = dia === 0 ? -6 : 1 - dia;
  d.setDate(d.getDate() + diff);
  return d;
}

function fechaStr(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
}

export default function Reservar() {
  const { state, dispatch } = useApp();
  const today = new Date().toISOString().split('T')[0];
  const [form, setForm] = useState({ nombre: '', telefono: '', instagram: '', tipo: '', fecha: '', hora: '', mensaje: '' });
  const [enviado, setEnviado] = useState(false);
  const [errors, setErrors] = useState({});

  // Semana mostrada en el calendario de disponibilidad
  const [semanaBase, setSemanaBase] = useState(() => lunesDeLaSemana(today));

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  // Los 7 días de la semana visible
  const diasSemana = useMemo(() => {
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(semanaBase);
      d.setDate(semanaBase.getDate() + i);
      return { fecha: fechaStr(d), label: DIAS_LABEL[d.getDay()], num: d.getDate(), mes: d.getMonth() };
    });
  }, [semanaBase]);

  const navSemana = (dir) => {
    setSemanaBase(prev => {
      const d = new Date(prev);
      d.setDate(d.getDate() + dir * 7);
      return d;
    });
  };

  // Para una fecha, calcula las horas disponibles
  const calcHorasDisponibles = (fecha) => {
    if (!fecha) return HORAS;
    const keys = ['domingo','lunes','martes','miercoles','jueves','viernes','sabado'];
    const d = new Date(fecha + 'T00:00:00');
    const key = keys[d.getDay()];
    const diaLaboral = state.horarioLaboral[key];
    if (!diaLaboral?.activo) return [];
    const bloqueado = (state.bloqueos || []).some(b => fecha >= b.desde && fecha <= b.hasta);
    if (bloqueado) return [];
    const ocupadas = state.sesiones
      .filter(s => s.fecha === fecha && s.estado !== 'Cancelada')
      .map(s => s.hora);
    const turnos = state.turnosPrincipal || [];
    return HORAS.filter(h => {
      if (ocupadas.includes(h)) return false;
      if (horaEnTurno(h, turnos, fecha)) return false;
      if (diaLaboral.desde && h < diaLaboral.desde) return false;
      if (diaLaboral.hasta && h >= diaLaboral.hasta) return false;
      return true;
    });
  };

  const horasDisponibles = useMemo(() => calcHorasDisponibles(form.fecha), [form.fecha, state]);

  // Info de disponibilidad de cada día de la semana visible
  const disponibilidadSemana = useMemo(() => {
    return diasSemana.map(({ fecha, label, num, mes }) => {
      const horas = calcHorasDisponibles(fecha);
      const pasado = fecha < today;
      return { fecha, label, num, mes, horas, pasado, disponible: !pasado && horas.length > 0 };
    });
  }, [diasSemana, state, today]);

  const handleSeleccionarSlot = (fecha, hora) => {
    setForm(f => ({ ...f, fecha, hora }));
    // Scroll al formulario
    document.getElementById('formulario-reserva')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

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

  const semanaLabel = (() => {
    const inicio = diasSemana[0];
    const fin = diasSemana[6];
    if (inicio.mes === fin.mes) return `${inicio.num} al ${fin.num} de ${MESES[inicio.mes]}`;
    return `${inicio.num} de ${MESES[inicio.mes]} al ${fin.num} de ${MESES[fin.mes]}`;
  })();

  return (
    <div>
      <div className="bg-gradient-to-br from-gray-950 via-purple-950 to-gray-950 py-20 px-4 text-center">
        <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">Reservar sesión</h1>
        <p className="text-white/70 text-lg">Elegí un horario disponible o completá el formulario</p>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 space-y-8">

        {/* Disponibilidad semanal */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 overflow-hidden">
          <div className="flex items-center justify-between p-4 border-b border-gray-100 dark:border-gray-800">
            <button onClick={() => navSemana(-1)}
              className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 transition-colors">
              <ChevronLeft size={18} />
            </button>
            <div className="text-center">
              <p className="text-xs text-gray-400 uppercase tracking-wide mb-0.5">Disponibilidad</p>
              <h2 className="text-sm font-semibold text-gray-900 dark:text-white">{semanaLabel}</h2>
            </div>
            <button onClick={() => navSemana(1)}
              className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 transition-colors">
              <ChevronRight size={18} />
            </button>
          </div>

          <div className="grid grid-cols-7 divide-x divide-gray-50 dark:divide-gray-800">
            {disponibilidadSemana.map(({ fecha, label, num, horas, pasado, disponible }) => {
              const esSeleccionado = form.fecha === fecha;
              return (
                <div key={fecha}
                  className={`flex flex-col items-center py-3 px-1 ${pasado ? 'opacity-40' : ''}`}>
                  <span className="text-xs text-gray-400 uppercase mb-1">{label}</span>
                  <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold mb-2
                    ${esSeleccionado ? 'bg-fuchsia-600 text-white' : 'text-gray-700 dark:text-gray-300'}`}>
                    {num}
                  </span>
                  {!pasado && horas.length === 0 && (
                    <span className="text-[10px] text-gray-400 text-center leading-tight">Sin<br/>disp.</span>
                  )}
                  {!pasado && horas.length > 0 && (
                    <div className="flex flex-col gap-1 w-full">
                      {horas.slice(0, 4).map(h => (
                        <button key={h}
                          onClick={() => handleSeleccionarSlot(fecha, h)}
                          className={`text-[11px] rounded-lg py-1 font-medium transition-colors w-full
                            ${esSeleccionado && form.hora === h
                              ? 'bg-fuchsia-600 text-white'
                              : 'bg-fuchsia-50 dark:bg-fuchsia-900/20 text-fuchsia-700 dark:text-fuchsia-300 hover:bg-fuchsia-100 dark:hover:bg-fuchsia-900/40'
                            }`}>
                          {h}
                        </button>
                      ))}
                      {horas.length > 4 && (
                        <button
                          onClick={() => setForm(f => ({ ...f, fecha, hora: '' }))}
                          className="text-[10px] text-gray-400 hover:text-fuchsia-600 transition-colors">
                          +{horas.length - 4} más
                        </button>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="px-4 pb-3 pt-1 flex items-center gap-4 border-t border-gray-50 dark:border-gray-800">
            <div className="flex items-center gap-1.5 text-xs text-gray-400">
              <div className="w-3 h-3 rounded bg-fuchsia-100 dark:bg-fuchsia-900/30" /> Disponible
            </div>
            <div className="flex items-center gap-1.5 text-xs text-gray-400">
              <div className="w-3 h-3 rounded bg-fuchsia-600" /> Seleccionado
            </div>
          </div>
        </div>

        {/* Formulario */}
        <form id="formulario-reserva" onSubmit={handleSubmit} className="space-y-5">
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

            {form.fecha && form.hora ? (
              <div className="flex items-center justify-between bg-fuchsia-50 dark:bg-fuchsia-900/20 rounded-xl p-3">
                <div>
                  <p className="text-sm font-semibold text-fuchsia-800 dark:text-fuchsia-200">
                    {DIAS_LARGO[new Date(form.fecha + 'T00:00:00').getDay()]} {form.fecha.split('-').reverse().join('/')} · {form.hora}hs
                  </p>
                  <p className="text-xs text-fuchsia-500">Turno seleccionado</p>
                </div>
                <button type="button" onClick={() => set('hora', '')}
                  className="text-xs text-fuchsia-400 hover:text-fuchsia-600 underline">Cambiar</button>
              </div>
            ) : (
              <>
                <div className="flex flex-col gap-1">
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Fecha *</label>
                  <input type="date" min={today} value={form.fecha} onChange={e => { set('fecha', e.target.value); set('hora', ''); }}
                    className={`px-3 py-2.5 rounded-xl border text-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-white outline-none focus:ring-2 focus:border-transparent ${errors.fecha ? 'border-red-400 focus:ring-red-400' : 'border-gray-200 dark:border-gray-700 focus:ring-fuchsia-500'}`} />
                  {errors.fecha && <p className="text-xs text-red-500">{errors.fecha}</p>}
                </div>

                {form.fecha && horasDisponibles.length === 0 && (
                  <div className="bg-red-50 dark:bg-red-900/10 border border-red-200 dark:border-red-800 rounded-xl p-3 text-sm text-red-600 dark:text-red-400">
                    Este día no tiene horarios disponibles. Por favor elegí otra fecha.
                  </div>
                )}

                {form.fecha && horasDisponibles.length > 0 && (
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300 block mb-2">
                      <Clock size={13} className="inline mr-1" /> Horario disponible *
                    </label>
                    <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                      {horasDisponibles.map(h => (
                        <button key={h} type="button" onClick={() => set('hora', h)}
                          className={`py-2.5 rounded-xl text-sm font-medium transition-colors ${form.hora === h ? 'bg-fuchsia-600 text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-fuchsia-50 dark:hover:bg-fuchsia-900/20 hover:text-fuchsia-600'}`}>
                          {h}
                        </button>
                      ))}
                    </div>
                    {errors.hora && <p className="text-xs text-red-500 mt-1">{errors.hora}</p>}
                  </div>
                )}
              </>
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
