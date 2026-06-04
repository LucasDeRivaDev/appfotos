import { useState, useMemo } from 'react';
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import Badge from '../../components/ui/Badge';
import Modal from '../../components/ui/Modal';
import SesionForm from '../../components/admin/SesionForm';
import { formatDate } from '../../utils/storage';

const DIAS = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
const MESES = ['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];

export default function Calendario() {
  const { state, addSesion, dispatch } = useApp();
  const now = new Date();
  const [año, setAño] = useState(now.getFullYear());
  const [mes, setMes] = useState(now.getMonth());
  const [modalOpen, setModalOpen] = useState(false);
  const [fechaSeleccionada, setFechaSeleccionada] = useState(null);
  const [diaDetalle, setDiaDetalle] = useState(null);
  const [vista, setVista] = useState('mes');

  const navMes = (dir) => {
    let m = mes + dir, a = año;
    if (m < 0) { m = 11; a--; }
    if (m > 11) { m = 0; a++; }
    setMes(m); setAño(a);
  };

  const primerDia = new Date(año, mes, 1).getDay();
  const diasEnMes = new Date(año, mes + 1, 0).getDate();
  const diasPrevio = new Date(año, mes, 0).getDate();

  const sesionesDelMes = useMemo(() => {
    return state.sesiones.filter(s => {
      const d = new Date(s.fecha + 'T00:00:00');
      return d.getFullYear() === año && d.getMonth() === mes;
    });
  }, [state.sesiones, año, mes]);

  const sesionesPorDia = useMemo(() => {
    const map = {};
    sesionesDelMes.forEach(s => {
      const d = parseInt(s.fecha.split('-')[2]);
      if (!map[d]) map[d] = [];
      map[d].push(s);
    });
    return map;
  }, [sesionesDelMes]);

  const bloqueosDia = useMemo(() => {
    const set = new Set();
    state.bloqueos.forEach(b => {
      const d = new Date(b.desde + 'T00:00:00');
      const hasta = new Date(b.hasta + 'T00:00:00');
      while (d <= hasta) {
        if (d.getFullYear() === año && d.getMonth() === mes) set.add(d.getDate());
        d.setDate(d.getDate() + 1);
      }
    });
    return set;
  }, [state.bloqueos, año, mes]);

  const colorEstado = { Consulta: 'bg-blue-400', Confirmada: 'bg-green-400', Realizada: 'bg-purple-400', Entregada: 'bg-gray-400', Cancelada: 'bg-red-400' };

  const celdas = [];
  for (let i = 0; i < primerDia; i++) celdas.push({ tipo: 'prev', n: diasPrevio - primerDia + 1 + i });
  for (let i = 1; i <= diasEnMes; i++) celdas.push({ tipo: 'cur', n: i });
  const restante = 42 - celdas.length;
  for (let i = 1; i <= restante; i++) celdas.push({ tipo: 'next', n: i });

  const handleClickDia = (n) => {
    const sesiones = sesionesPorDia[n] || [];
    if (sesiones.length > 0) setDiaDetalle({ dia: n, sesiones });
    else {
      const f = `${año}-${String(mes + 1).padStart(2, '0')}-${String(n).padStart(2, '0')}`;
      setFechaSeleccionada(f);
      setModalOpen(true);
    }
  };

  const handleSave = (data) => { addSesion(data); setModalOpen(false); };

  const sesionesToday = sesionesPorDia[now.getDate()] || [];
  const todayStr = now.toISOString().split('T')[0];

  return (
    <div className="space-y-5 max-w-6xl">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Calendario</h1>
        <button onClick={() => { setFechaSeleccionada(todayStr); setModalOpen(true); }}
          className="flex items-center gap-2 px-4 py-2.5 bg-fuchsia-600 hover:bg-fuchsia-700 text-white rounded-xl text-sm font-medium transition-colors">
          <Plus size={16} /> Nueva sesión
        </button>
      </div>

      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 overflow-hidden">
        {/* Nav */}
        <div className="flex items-center justify-between p-4 border-b border-gray-100 dark:border-gray-800">
          <button onClick={() => navMes(-1)} className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 transition-colors"><ChevronLeft size={18} /></button>
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">{MESES[mes]} {año}</h2>
          <button onClick={() => navMes(1)} className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 transition-colors"><ChevronRight size={18} /></button>
        </div>

        {/* Días de la semana */}
        <div className="grid grid-cols-7 border-b border-gray-100 dark:border-gray-800">
          {DIAS.map(d => (
            <div key={d} className="p-2 text-center text-xs font-medium text-gray-400 uppercase">{d}</div>
          ))}
        </div>

        {/* Grilla */}
        <div className="grid grid-cols-7">
          {celdas.map((c, i) => {
            const esHoy = c.tipo === 'cur' && c.n === now.getDate() && mes === now.getMonth() && año === now.getFullYear();
            const sesiones = c.tipo === 'cur' ? (sesionesPorDia[c.n] || []) : [];
            const bloqueado = c.tipo === 'cur' && bloqueosDia.has(c.n);
            return (
              <div key={i}
                onClick={() => c.tipo === 'cur' && handleClickDia(c.n)}
                className={`min-h-[72px] p-1.5 border-b border-r border-gray-50 dark:border-gray-800 transition-colors
                  ${c.tipo !== 'cur' ? 'opacity-30' : 'cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800/40'}
                  ${bloqueado ? 'bg-red-50 dark:bg-red-900/10' : ''}
                  ${i % 7 === 6 ? 'border-r-0' : ''}`}>
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-sm font-medium mb-1
                  ${esHoy ? 'bg-fuchsia-600 text-white' : 'text-gray-700 dark:text-gray-300'}`}>
                  {c.n}
                </div>
                <div className="space-y-0.5">
                  {sesiones.slice(0, 3).map(s => (
                    <div key={s.id} className={`${colorEstado[s.estado] || 'bg-gray-400'} bg-opacity-80 rounded px-1 py-0.5 text-white text-xs truncate`}>
                      {s.hora} {s.cliente.split(' ')[0]}
                    </div>
                  ))}
                  {sesiones.length > 3 && <p className="text-xs text-gray-400">+{sesiones.length - 3} más</p>}
                </div>
                {bloqueado && <div className="text-xs text-red-400 mt-0.5">Bloqueado</div>}
              </div>
            );
          })}
        </div>
      </div>

      {/* Leyenda */}
      <div className="flex flex-wrap gap-3">
        {Object.entries(colorEstado).map(([e, c]) => (
          <div key={e} className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400">
            <div className={`w-2.5 h-2.5 rounded-full ${c}`} />
            {e}
          </div>
        ))}
      </div>

      {/* Modal nueva sesión */}
      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Nueva sesión" size="lg">
        <SesionForm
          initial={fechaSeleccionada ? { fecha: fechaSeleccionada } : undefined}
          onSave={handleSave}
          onCancel={() => setModalOpen(false)}
        />
      </Modal>

      {/* Modal detalle día */}
      <Modal open={!!diaDetalle} onClose={() => setDiaDetalle(null)}
        title={diaDetalle ? `${diaDetalle.dia} de ${MESES[mes]}` : ''} size="md">
        <div className="space-y-3">
          {diaDetalle?.sesiones.map(s => (
            <div key={s.id} className="p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
              <div className="flex items-center justify-between mb-1">
                <p className="font-medium text-gray-900 dark:text-white">{s.cliente}</p>
                <Badge label={s.estado} />
              </div>
              <p className="text-sm text-gray-500">{s.hora} · {s.duracion}hs · {s.tipo}</p>
              <p className="text-sm text-gray-500">{s.ubicacion}</p>
            </div>
          ))}
          <button onClick={() => { const f = `${año}-${String(mes+1).padStart(2,'0')}-${String(diaDetalle.dia).padStart(2,'0')}`; setFechaSeleccionada(f); setDiaDetalle(null); setModalOpen(true); }}
            className="w-full py-2.5 rounded-xl border-2 border-dashed border-gray-200 dark:border-gray-700 text-sm text-gray-400 hover:text-fuchsia-600 hover:border-fuchsia-300 transition-colors flex items-center justify-center gap-2">
            <Plus size={14} /> Agregar sesión este día
          </button>
        </div>
      </Modal>
    </div>
  );
}
