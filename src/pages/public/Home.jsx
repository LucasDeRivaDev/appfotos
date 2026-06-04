import { Link } from 'react-router-dom';
import { ArrowRight, Star, Camera, Heart, Award } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { formatCurrency } from '../../utils/storage';

export default function Home() {
  const { state } = useApp();
  const cfg = state.configuracion;
  const testimonios = state.testimonios.filter(t => t.aprobado);
  const servicios = state.servicios.filter(s => s.activo).slice(0, 3);
  const fotosDestacadas = state.portfolio.filter(f => f.destacada).slice(0, 6);

  return (
    <div>
      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center bg-gradient-to-br from-gray-950 via-purple-950 to-gray-950 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-10 w-72 h-72 bg-fuchsia-500 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-600 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-20 text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 text-sm text-white/80 mb-6">
            <Camera size={14} />
            {cfg.nombreEstudio}
          </div>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6">
            Cada momento
            <span className="block bg-gradient-to-r from-fuchsia-400 to-purple-400 bg-clip-text text-transparent">
              merece ser eterno
            </span>
          </h1>
          <p className="text-xl text-white/70 mb-10 max-w-2xl mx-auto leading-relaxed">
            {cfg.descripcion}
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/reservar" className="flex items-center gap-2 px-8 py-4 bg-fuchsia-600 hover:bg-fuchsia-700 text-white rounded-2xl font-semibold text-lg transition-all hover:scale-105 shadow-lg shadow-fuchsia-500/30">
              Reservar sesión <ArrowRight size={20} />
            </Link>
            <Link to="/portfolio" className="flex items-center gap-2 px-8 py-4 bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-2xl font-semibold text-lg transition-all backdrop-blur-sm">
              Ver portfolio
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 py-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
          {[
            { n: state.sesiones.filter(s => s.estado === 'Entregada').length + '+', l: 'Sesiones realizadas' },
            { n: state.clientes.length + '+', l: 'Clientes felices' },
            { n: '5★', l: 'Calificación promedio' },
            { n: state.servicios.filter(s => s.activo).length, l: 'Servicios disponibles' },
          ].map(s => (
            <div key={s.l}>
              <p className="text-3xl font-bold text-fuchsia-600">{s.n}</p>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{s.l}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Servicios */}
      <section className="py-20 px-4 sm:px-6 max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">Nuestros servicios</h2>
          <p className="text-gray-500 dark:text-gray-400">Sesiones fotográficas para cada momento especial</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {servicios.map(s => (
            <div key={s.id} className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-6 hover:shadow-xl hover:-translate-y-1 transition-all">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-fuchsia-500 to-purple-600 flex items-center justify-center mb-4">
                <Camera size={22} className="text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{s.nombre}</h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed mb-4">{s.descripcion}</p>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-gray-400">Desde</p>
                  <p className="text-lg font-bold text-fuchsia-600">{formatCurrency(s.precio)}</p>
                </div>
                <Link to="/reservar" className="px-4 py-2 bg-fuchsia-50 dark:bg-fuchsia-900/20 text-fuchsia-600 rounded-xl text-sm font-medium hover:bg-fuchsia-100 dark:hover:bg-fuchsia-900/30 transition-colors">
                  Reservar
                </Link>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-8">
          <Link to="/servicios" className="inline-flex items-center gap-2 text-fuchsia-600 font-medium hover:text-fuchsia-700 transition-colors">
            Ver todos los servicios <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* Portfolio preview */}
      {fotosDestacadas.length > 0 && (
        <section className="py-20 px-4 sm:px-6 bg-gray-50 dark:bg-gray-900/50">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">Portfolio</h2>
              <p className="text-gray-500 dark:text-gray-400">Una muestra de nuestro trabajo</p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {fotosDestacadas.map(f => (
                <div key={f.id} className="aspect-square rounded-2xl overflow-hidden">
                  <img src={f.url} alt="" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                </div>
              ))}
            </div>
            <div className="text-center mt-8">
              <Link to="/portfolio" className="inline-flex items-center gap-2 px-6 py-3 bg-fuchsia-600 hover:bg-fuchsia-700 text-white rounded-xl font-medium transition-colors">
                Ver portfolio completo <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Testimonios */}
      {testimonios.length > 0 && (
        <section className="py-20 px-4 sm:px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">Lo que dicen nuestros clientes</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {testimonios.slice(0, 3).map(t => (
                <div key={t.id} className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-6">
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} size={14} fill="currentColor" className="text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed mb-4">"{t.texto}"</p>
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white text-sm">{t.nombre}</p>
                    {t.tipo && <p className="text-xs text-gray-400">{t.tipo}</p>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="py-20 px-4 sm:px-6 bg-gradient-to-r from-fuchsia-600 to-purple-700">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">¿Listo para capturar tu momento?</h2>
          <p className="text-white/80 mb-8 text-lg">Reservá tu sesión online en minutos</p>
          <Link to="/reservar" className="inline-flex items-center gap-2 px-8 py-4 bg-white text-fuchsia-600 rounded-2xl font-bold text-lg hover:bg-gray-50 transition-colors">
            Reservar ahora <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </div>
  );
}
