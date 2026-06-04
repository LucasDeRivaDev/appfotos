import { useMemo, useState } from 'react';
import { DollarSign, TrendingUp, Clock, CheckCircle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { useApp } from '../../context/AppContext';
import { formatCurrency } from '../../utils/storage';

const MESES = ['Ene','Feb','Mar','Abr','May','Jun','Jul','Ago','Sep','Oct','Nov','Dic'];
const MESES_FULL = ['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];

export default function Finanzas() {
  const { state } = useApp();
  const now = new Date();
  const [año, setAño] = useState(now.getFullYear());

  const stats = useMemo(() => {
    const sesiones = state.sesiones.filter(s => s.estado !== 'Cancelada');

    const porMes = MESES.map((m, i) => {
      const del = sesiones.filter(s => {
        const d = new Date(s.fecha + 'T00:00:00');
        return d.getFullYear() === año && d.getMonth() === i;
      });
      return {
        mes: m,
        total: del.reduce((a, s) => a + (s.precio || 0), 0),
        cobrado: del.reduce((a, s) => a + (s.seña || 0), 0),
        sesiones: del.length,
      };
    });

    const añoTotal = porMes.reduce((a, m) => a + m.total, 0);
    const añoCobrado = porMes.reduce((a, m) => a + m.cobrado, 0);

    const mesActual = porMes[now.getMonth()];
    const pendienteTotal = sesiones
      .filter(s => {
        const d = new Date(s.fecha + 'T00:00:00');
        return d.getFullYear() === año;
      })
      .reduce((a, s) => a + Math.max(0, (s.precio || 0) - (s.seña || 0)), 0);

    return { porMes, añoTotal, añoCobrado, pendienteTotal, mesActual };
  }, [state.sesiones, año]);

  const cards = [
    { label: `Total ${año}`, value: formatCurrency(stats.añoTotal), icon: DollarSign, color: 'from-fuchsia-500 to-purple-600' },
    { label: 'Cobrado', value: formatCurrency(stats.añoCobrado), icon: TrendingUp, color: 'from-green-500 to-emerald-600' },
    { label: 'Pendiente de cobro', value: formatCurrency(stats.pendienteTotal), icon: Clock, color: 'from-orange-500 to-amber-600' },
    { label: `Mes actual (${MESES_FULL[now.getMonth()]})`, value: formatCurrency(stats.mesActual?.total || 0), icon: CheckCircle, color: 'from-blue-500 to-indigo-600' },
  ];

  const CustomTooltip = ({ active, payload, label }) => {
    if (!active || !payload?.length) return null;
    return (
      <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-xl p-3 shadow-lg text-sm">
        <p className="font-semibold text-gray-900 dark:text-white mb-1">{label}</p>
        <p className="text-fuchsia-600">Total: {formatCurrency(payload[0]?.value)}</p>
        <p className="text-green-600">Cobrado: {formatCurrency(payload[1]?.value)}</p>
      </div>
    );
  };

  return (
    <div className="space-y-6 max-w-5xl">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Finanzas</h1>
        <select value={año} onChange={e => setAño(Number(e.target.value))}
          className="px-3 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-sm text-gray-700 dark:text-gray-300 outline-none">
          {[now.getFullYear() - 1, now.getFullYear(), now.getFullYear() + 1].map(y => <option key={y}>{y}</option>)}
        </select>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map(c => (
          <div key={c.label} className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5">
            <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${c.color} flex items-center justify-center mb-3`}>
              <c.icon size={18} className="text-white" />
            </div>
            <p className="text-xl font-bold text-gray-900 dark:text-white">{c.value}</p>
            <p className="text-xs text-gray-400 mt-0.5">{c.label}</p>
          </div>
        ))}
      </div>

      {/* Gráfico */}
      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5">
        <h2 className="font-semibold text-gray-900 dark:text-white mb-5">Ingresos mensuales {año}</h2>
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={stats.porMes} barGap={4}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" className="dark:opacity-10" />
            <XAxis dataKey="mes" tick={{ fontSize: 12, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false}
              tickFormatter={v => `$${(v/1000).toFixed(0)}k`} />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="total" fill="#d946ef" radius={[6, 6, 0, 0]} maxBarSize={40} />
            <Bar dataKey="cobrado" fill="#10b981" radius={[6, 6, 0, 0]} maxBarSize={40} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Tabla mensual */}
      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100 dark:border-gray-800">
              {['Mes', 'Sesiones', 'Total', 'Cobrado', 'Pendiente'].map(h => (
                <th key={h} className="text-left px-4 py-3 text-xs font-medium text-gray-400 uppercase tracking-wide">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50 dark:divide-gray-800">
            {stats.porMes.map((m, i) => {
              const pendiente = m.total - m.cobrado;
              const esActual = i === now.getMonth() && año === now.getFullYear();
              return (
                <tr key={m.mes} className={`hover:bg-gray-50 dark:hover:bg-gray-800/40 transition-colors ${esActual ? 'bg-fuchsia-50/50 dark:bg-fuchsia-900/10' : ''}`}>
                  <td className="px-4 py-3 font-medium text-gray-900 dark:text-white">
                    {MESES_FULL[i]} {esActual && <span className="ml-1 text-xs text-fuchsia-500">(actual)</span>}
                  </td>
                  <td className="px-4 py-3 text-gray-500 dark:text-gray-400">{m.sesiones}</td>
                  <td className="px-4 py-3 font-semibold text-gray-900 dark:text-white">{formatCurrency(m.total)}</td>
                  <td className="px-4 py-3 text-green-600 dark:text-green-400 font-medium">{formatCurrency(m.cobrado)}</td>
                  <td className={`px-4 py-3 font-medium ${pendiente > 0 ? 'text-orange-600 dark:text-orange-400' : 'text-gray-400'}`}>
                    {formatCurrency(pendiente)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
