import { useMemo } from 'react';
import { Camera, DollarSign, Clock, AlertCircle, TrendingUp, Users, Package, Calendar } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { formatCurrency, formatDate } from '../../utils/storage';
import Badge from '../../components/ui/Badge';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const { state } = useApp();
  const navigate = useNavigate();
  const now = new Date();
  const todayStr = now.toISOString().split('T')[0];
  const mesActual = now.getMonth();
  const añoActual = now.getFullYear();

  const stats = useMemo(() => {
    const sesiones = state.sesiones;
    const hoy = sesiones.filter(s => s.fecha === todayStr && s.estado !== 'Cancelada');
    const proximas = sesiones
      .filter(s => s.fecha >= todayStr && s.estado !== 'Cancelada' && s.estado !== 'Entregada')
      .sort((a, b) => a.fecha.localeCompare(b.fecha) || a.hora.localeCompare(b.hora))
      .slice(0, 5);

    const delMes = sesiones.filter(s => {
      const d = new Date(s.fecha + 'T00:00:00');
      return d.getMonth() === mesActual && d.getFullYear() === añoActual && s.estado !== 'Cancelada';
    });

    const ingresosMes = delMes.reduce((acc, s) => acc + (s.precio || 0), 0);
    const cobradoMes = delMes.reduce((acc, s) => acc + (s.seña || 0), 0);
    const pendienteMes = ingresosMes - cobradoMes;

    const entregasPendientes = sesiones.filter(s =>
      s.estado === 'Realizada' && s.estadoEntrega !== 'Entregada'
    ).length;

    const reservasPendientes = state.reservasSolicitudes.filter(r => r.estado === 'Pendiente').length;

    return { hoy, proximas, ingresosMes, cobradoMes, pendienteMes, entregasPendientes, reservasPendientes };
  }, [state, todayStr, mesActual, añoActual]);

  const hora = now.getHours();
  const saludo = hora < 12 ? 'Buenos días' : hora < 18 ? 'Buenas tardes' : 'Buenas noches';
  const meses = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
  const dias = ['Domingo','Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'];

  const cards = [
    { label: 'Ingresos del mes', value: formatCurrency(stats.ingresosMes), icon: DollarSign, color: 'from-fuchsia-500 to-purple-600', sub: `${state.sesiones.filter(s => { const d = new Date(s.fecha+'T00:00:00'); return d.getMonth()===mesActual && d.getFullYear()===añoActual && s.estado!=='Cancelada'; }).length} sesiones` },
    { label: 'Cobrado', value: formatCurrency(stats.cobradoMes), icon: TrendingUp, color: 'from-green-500 to-emerald-600', sub: 'Señas + pagos' },
    { label: 'Pendiente de cobro', value: formatCurrency(stats.pendienteMes), icon: Clock, color: 'from-orange-500 to-amber-600', sub: 'Saldo restante' },
    { label: 'Entregas pendientes', value: stats.entregasPendientes, icon: Package, color: 'from-blue-500 to-indigo-600', sub: 'Por editar/entregar', onClick: () => navigate('/admin/entregas') },
  ];

  return (
    <div className="space-y-6 max-w-6xl">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{saludo}, {state.configuracion.fotogrago} 👋</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">
          {dias[now.getDay()]}, {now.getDate()} de {meses[mesActual]} de {añoActual}
        </p>
      </div>

      {/* Alertas */}
      {(stats.reservasPendientes > 0 || stats.entregasPendientes > 0) && (
        <div className="flex flex-wrap gap-3">
          {stats.reservasPendientes > 0 && (
            <button onClick={() => navigate('/admin/reservas')} className="flex items-center gap-2 px-4 py-2.5 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-xl text-amber-700 dark:text-amber-400 text-sm font-medium hover:bg-amber-100 dark:hover:bg-amber-900/30 transition-colors">
              <AlertCircle size={15} />
              {stats.reservasPendientes} reserva{stats.reservasPendientes > 1 ? 's' : ''} esperando aprobación
            </button>
          )}
          {stats.entregasPendientes > 0 && (
            <button onClick={() => navigate('/admin/entregas')} className="flex items-center gap-2 px-4 py-2.5 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl text-blue-700 dark:text-blue-400 text-sm font-medium hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors">
              <Package size={15} />
              {stats.entregasPendientes} entrega{stats.entregasPendientes > 1 ? 's' : ''} pendiente{stats.entregasPendientes > 1 ? 's' : ''}
            </button>
          )}
        </div>
      )}

      {/* Stats cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map(c => (
          <button key={c.label} onClick={c.onClick} className={`bg-white dark:bg-gray-900 rounded-2xl p-5 border border-gray-100 dark:border-gray-800 text-left hover:shadow-md transition-shadow ${c.onClick ? 'cursor-pointer' : 'cursor-default'}`}>
            <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${c.color} flex items-center justify-center mb-3`}>
              <c.icon size={18} className="text-white" />
            </div>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">{c.value}</p>
            <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mt-0.5">{c.label}</p>
            <p className="text-xs text-gray-400 mt-0.5">{c.sub}</p>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Sesiones de hoy */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-gray-900 dark:text-white flex items-center gap-2">
              <Calendar size={16} className="text-fuchsia-500" />
              Hoy
            </h2>
            <span className="bg-fuchsia-100 dark:bg-fuchsia-900/30 text-fuchsia-700 dark:text-fuchsia-400 text-xs font-bold px-2 py-0.5 rounded-full">
              {stats.hoy.length}
            </span>
          </div>
          {stats.hoy.length === 0 ? (
            <p className="text-sm text-gray-400 text-center py-6">Sin sesiones hoy</p>
          ) : (
            <div className="space-y-3">
              {stats.hoy.map(s => (
                <div key={s.id} className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-fuchsia-500 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{s.cliente}</p>
                    <p className="text-xs text-gray-400">{s.hora} · {s.tipo}</p>
                  </div>
                  <Badge label={s.estado} />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Próximas sesiones */}
        <div className="lg:col-span-2 bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-gray-900 dark:text-white flex items-center gap-2">
              <Camera size={16} className="text-purple-500" />
              Próximas sesiones
            </h2>
            <button onClick={() => navigate('/admin/sesiones')} className="text-xs text-fuchsia-600 hover:text-fuchsia-700 font-medium">Ver todas →</button>
          </div>
          {stats.proximas.length === 0 ? (
            <p className="text-sm text-gray-400 text-center py-6">No hay sesiones próximas</p>
          ) : (
            <div className="space-y-3">
              {stats.proximas.map(s => (
                <div key={s.id} className="flex items-center gap-4 p-3 rounded-xl bg-gray-50 dark:bg-gray-800/50">
                  <div className="text-center min-w-[48px]">
                    <p className="text-lg font-bold text-fuchsia-600">{s.fecha.split('-')[2]}</p>
                    <p className="text-xs text-gray-400">{['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'][parseInt(s.fecha.split('-')[1])-1]}</p>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{s.cliente}</p>
                    <p className="text-xs text-gray-400">{s.hora} · {s.duracion}hs · {s.ubicacion}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-sm font-semibold text-gray-900 dark:text-white">{formatCurrency(s.precio)}</p>
                    <Badge label={s.estado} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
