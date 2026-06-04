import { Link } from 'react-router-dom';
import { Camera, Clock, ArrowRight, MessageCircle } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { formatCurrency } from '../../utils/storage';

export default function Servicios() {
  const { state } = useApp();
  const cfg = state.configuracion;
  const servicios = state.servicios.filter(s => s.activo).sort((a, b) => a.orden - b.orden);

  const waUrl = `https://wa.me/${cfg.whatsapp}?text=${encodeURIComponent('Hola! Me interesa consultar sobre los servicios 📸')}`;

  return (
    <div>
      {/* Hero */}
      <div className="bg-gradient-to-br from-gray-950 via-purple-950 to-gray-950 py-20 px-4 text-center">
        <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">Nuestros servicios</h1>
        <p className="text-white/70 text-lg max-w-xl mx-auto">
          Cada sesión es única. Trabajamos para que tus fotos cuenten tu historia.
        </p>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-16 space-y-6">
        {servicios.map((s, i) => (
          <div key={s.id} className={`flex flex-col sm:flex-row items-stretch gap-0 rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 hover:shadow-xl transition-shadow ${i % 2 !== 0 ? 'sm:flex-row-reverse' : ''}`}>
            <div className="sm:w-48 bg-gradient-to-br from-fuchsia-500/20 to-purple-600/20 flex items-center justify-center p-8">
              <Camera size={48} className="text-fuchsia-500" />
            </div>
            <div className="flex-1 p-6 sm:p-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">{s.nombre}</h2>
              <p className="text-gray-500 dark:text-gray-400 leading-relaxed mb-4">{s.descripcion}</p>
              <div className="flex items-center gap-4 mb-5">
                <div className="flex items-center gap-1.5 text-sm text-gray-500 dark:text-gray-400">
                  <Clock size={14} /> {s.duracion}hs aprox.
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-gray-400">Precio base</p>
                  <p className="text-2xl font-bold text-fuchsia-600">{formatCurrency(s.precio)}</p>
                </div>
                <div className="flex gap-3">
                  <a href={waUrl} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2.5 bg-green-500 hover:bg-green-600 text-white rounded-xl text-sm font-medium transition-colors">
                    <MessageCircle size={14} /> Consultar
                  </a>
                  <Link to="/reservar" className="flex items-center gap-2 px-4 py-2.5 bg-fuchsia-600 hover:bg-fuchsia-700 text-white rounded-xl text-sm font-medium transition-colors">
                    Reservar <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
