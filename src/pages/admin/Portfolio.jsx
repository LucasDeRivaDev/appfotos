import { useState, useRef } from 'react';
import { Plus, Trash2, Star, Upload, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { genId } from '../../utils/storage';
import { CATEGORIAS_PORTFOLIO } from '../../data/mockData';
import Modal from '../../components/ui/Modal';
import ConfirmDialog from '../../components/ui/ConfirmDialog';
import { Input } from '../../components/ui/Input';

export default function Portfolio() {
  const { state, dispatch } = useApp();
  const [cat, setCat] = useState('');
  const [lightbox, setLightbox] = useState(null);
  const [confirmId, setConfirmId] = useState(null);
  const [categorias, setCategorias] = useState(CATEGORIAS_PORTFOLIO);
  const [newCat, setNewCat] = useState('');
  const [modalCat, setModalCat] = useState(false);
  const fileRef = useRef();

  const fotos = cat ? state.portfolio.filter(f => f.categoria === cat) : state.portfolio;

  const handleUpload = (e) => {
    const files = Array.from(e.target.files);
    files.forEach(file => {
      const reader = new FileReader();
      reader.onload = (ev) => {
        dispatch({
          type: 'ADD_FOTO',
          payload: {
            id: genId('f'),
            url: ev.target.result,
            nombre: file.name,
            categoria: cat || categorias[0] || 'General',
            destacada: false,
            creadaEn: new Date().toISOString(),
          }
        });
      };
      reader.readAsDataURL(file);
    });
    e.target.value = '';
  };

  const toggleDestacada = (foto) => {
    dispatch({ type: 'UPDATE_FOTO', payload: { ...foto, destacada: !foto.destacada } });
  };

  const cambiarCategoria = (foto, cat) => {
    dispatch({ type: 'UPDATE_FOTO', payload: { ...foto, categoria: cat } });
  };

  return (
    <div className="space-y-5 max-w-6xl">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Portfolio</h1>
        <div className="flex gap-3">
          <button onClick={() => setModalCat(true)} className="px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
            Categorías
          </button>
          <button onClick={() => fileRef.current?.click()}
            className="flex items-center gap-2 px-4 py-2.5 bg-fuchsia-600 hover:bg-fuchsia-700 text-white rounded-xl text-sm font-medium transition-colors">
            <Upload size={16} /> Subir fotos
          </button>
          <input ref={fileRef} type="file" accept="image/*" multiple className="hidden" onChange={handleUpload} />
        </div>
      </div>

      {/* Filtro por categoría */}
      <div className="flex flex-wrap gap-2">
        <button onClick={() => setCat('')}
          className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${!cat ? 'bg-fuchsia-600 text-white' : 'bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800'}`}>
          Todas ({state.portfolio.length})
        </button>
        {categorias.map(c => {
          const n = state.portfolio.filter(f => f.categoria === c).length;
          return (
            <button key={c} onClick={() => setCat(c)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${cat === c ? 'bg-fuchsia-600 text-white' : 'bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800'}`}>
              {c} ({n})
            </button>
          );
        })}
      </div>

      {/* Galería */}
      {fotos.length === 0 ? (
        <div className="border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-2xl p-16 text-center">
          <Upload size={32} className="mx-auto text-gray-300 mb-3" />
          <p className="text-gray-400 text-sm">No hay fotos en esta categoría</p>
          <button onClick={() => fileRef.current?.click()} className="mt-3 text-fuchsia-600 text-sm font-medium hover:underline">
            Subir fotos
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {fotos.map(f => (
            <div key={f.id} className="group relative rounded-xl overflow-hidden aspect-square bg-gray-100 dark:bg-gray-800">
              <img src={f.url} alt={f.nombre} className="w-full h-full object-cover cursor-pointer" onClick={() => setLightbox(f)} />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-between p-2">
                <button onClick={() => toggleDestacada(f)}
                  className={`p-1.5 rounded-lg bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-colors ${f.destacada ? 'text-yellow-400' : 'text-white'}`}>
                  <Star size={14} fill={f.destacada ? 'currentColor' : 'none'} />
                </button>
                <button onClick={() => setConfirmId(f.id)}
                  className="p-1.5 rounded-lg bg-red-500/80 hover:bg-red-500 text-white transition-colors">
                  <Trash2 size={14} />
                </button>
              </div>
              {f.destacada && (
                <div className="absolute top-2 left-2 bg-yellow-400 rounded-full p-1">
                  <Star size={10} fill="white" className="text-white" />
                </div>
              )}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <select
                  value={f.categoria}
                  onChange={e => cambiarCategoria(f, e.target.value)}
                  onClick={e => e.stopPropagation()}
                  className="text-xs bg-white/20 backdrop-blur-sm text-white rounded-lg px-2 py-1 border-none outline-none w-full">
                  {categorias.map(c => <option key={c} className="text-gray-900">{c}</option>)}
                </select>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Lightbox */}
      {lightbox && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4" onClick={() => setLightbox(null)}>
          <button className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors">
            <X size={20} />
          </button>
          <img src={lightbox.url} alt={lightbox.nombre} className="max-w-full max-h-full rounded-xl object-contain" onClick={e => e.stopPropagation()} />
          <div className="absolute bottom-4 text-white text-sm text-center">
            <p>{lightbox.nombre}</p>
            <p className="text-white/60 text-xs">{lightbox.categoria}</p>
          </div>
        </div>
      )}

      {/* Modal categorías */}
      <Modal open={modalCat} onClose={() => setModalCat(false)} title="Gestionar categorías" size="sm">
        <div className="space-y-3">
          {categorias.map((c, i) => (
            <div key={c} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
              <span className="text-sm font-medium text-gray-900 dark:text-white">{c}</span>
              <button onClick={() => setCategorias(cats => cats.filter((_, j) => j !== i))}
                className="p-1 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-gray-400 hover:text-red-500 transition-colors">
                <X size={14} />
              </button>
            </div>
          ))}
          <div className="flex gap-2">
            <input value={newCat} onChange={e => setNewCat(e.target.value)}
              placeholder="Nueva categoría"
              onKeyDown={e => { if (e.key === 'Enter' && newCat.trim()) { setCategorias(c => [...c, newCat.trim()]); setNewCat(''); } }}
              className="flex-1 px-3 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-fuchsia-500 focus:border-transparent" />
            <button
              onClick={() => { if (newCat.trim()) { setCategorias(c => [...c, newCat.trim()]); setNewCat(''); } }}
              className="px-4 py-2 rounded-xl bg-fuchsia-600 hover:bg-fuchsia-700 text-white text-sm font-medium transition-colors">
              <Plus size={14} />
            </button>
          </div>
        </div>
      </Modal>

      <ConfirmDialog open={!!confirmId} onClose={() => setConfirmId(null)}
        onConfirm={() => dispatch({ type: 'DELETE_FOTO', id: confirmId })}
        title="Eliminar foto" message="¿Eliminás esta foto del portfolio?" danger />
    </div>
  );
}
