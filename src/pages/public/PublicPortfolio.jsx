import { useState } from 'react';
import { X } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function PublicPortfolio() {
  const { state } = useApp();
  const [cat, setCat] = useState('');
  const [lightbox, setLightbox] = useState(null);

  const categorias = [...new Set(state.portfolio.map(f => f.categoria))];
  const fotos = cat ? state.portfolio.filter(f => f.categoria === cat) : state.portfolio;

  return (
    <div>
      <div className="bg-gradient-to-br from-gray-950 via-purple-950 to-gray-950 py-20 px-4 text-center">
        <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">Portfolio</h1>
        <p className="text-white/70 text-lg">Una selección de nuestros trabajos favoritos</p>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        {/* Filtros */}
        {categorias.length > 1 && (
          <div className="flex flex-wrap gap-2 mb-8 justify-center">
            <button onClick={() => setCat('')}
              className={`px-5 py-2 rounded-xl text-sm font-medium transition-colors ${!cat ? 'bg-fuchsia-600 text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'}`}>
              Todos
            </button>
            {categorias.map(c => (
              <button key={c} onClick={() => setCat(c)}
                className={`px-5 py-2 rounded-xl text-sm font-medium transition-colors ${cat === c ? 'bg-fuchsia-600 text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'}`}>
                {c}
              </button>
            ))}
          </div>
        )}

        {fotos.length === 0 ? (
          <div className="py-20 text-center text-gray-400">
            <p>El portfolio está siendo actualizado. ¡Volvé pronto!</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {fotos.map(f => (
              <div key={f.id} className="aspect-square rounded-xl overflow-hidden cursor-pointer group" onClick={() => setLightbox(f)}>
                <img src={f.url} alt="" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4" onClick={() => setLightbox(null)}>
          <button className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors">
            <X size={20} />
          </button>
          <img src={lightbox.url} alt="" className="max-w-full max-h-[85vh] object-contain rounded-xl" onClick={e => e.stopPropagation()} />
          <p className="absolute bottom-4 text-white/60 text-sm">{lightbox.categoria}</p>
        </div>
      )}
    </div>
  );
}
