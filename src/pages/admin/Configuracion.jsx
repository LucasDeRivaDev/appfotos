import { useState } from 'react';
import { Save, Camera, MessageCircle, Download } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Input, Textarea } from '../../components/ui/Input';

export default function Configuracion() {
  const { state, dispatch } = useApp();
  const [form, setForm] = useState(state.configuracion);
  const [saved, setSaved] = useState(false);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSave = () => {
    dispatch({ type: 'UPDATE_CONFIG', payload: form });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const exportar = () => {
    const data = JSON.stringify(state, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `backup_estudio_${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const importar = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const data = JSON.parse(ev.target.result);
        if (data.sesiones && data.clientes) {
          localStorage.setItem('estudio_foto_data', ev.target.result);
          window.location.reload();
        }
      } catch { alert('Archivo inválido'); }
    };
    reader.readAsText(file);
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Configuración</h1>

      {/* Info del estudio */}
      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5">
        <h2 className="font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
          <Camera size={16} className="text-fuchsia-500" /> Información del estudio
        </h2>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Input label="Nombre del estudio" value={form.nombreEstudio} onChange={e => set('nombreEstudio', e.target.value)} />
            <Input label="Tu nombre" value={form.fotogrago} onChange={e => set('fotogrago', e.target.value)} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Input label="Teléfono" value={form.telefono} onChange={e => set('telefono', e.target.value)} type="tel" />
            <Input label="Email" value={form.email} onChange={e => set('email', e.target.value)} type="email" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Input label="Instagram" value={form.instagram} onChange={e => set('instagram', e.target.value)} placeholder="@estudio" />
            <Input label="Dirección" value={form.direccion} onChange={e => set('direccion', e.target.value)} />
          </div>
          <Textarea label="Descripción del estudio" value={form.descripcion} onChange={e => set('descripcion', e.target.value)} rows={3} />
        </div>
      </div>

      {/* WhatsApp */}
      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5">
        <h2 className="font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
          <MessageCircle size={16} className="text-green-500" /> WhatsApp
        </h2>
        <div className="space-y-4">
          <Input label="Número de WhatsApp (solo números)" value={form.whatsapp} onChange={e => set('whatsapp', e.target.value)}
            placeholder="5493420000000" />
          <Textarea label="Mensaje automático" value={form.mensajeWhatsapp} onChange={e => set('mensajeWhatsapp', e.target.value)} rows={2} />
          <div className="bg-green-50 dark:bg-green-900/10 p-3 rounded-xl">
            <p className="text-xs text-green-700 dark:text-green-400">
              Link generado: <code className="bg-green-100 dark:bg-green-900/30 px-1 rounded">
                wa.me/{form.whatsapp}?text={encodeURIComponent(form.mensajeWhatsapp).slice(0, 30)}...
              </code>
            </p>
          </div>
        </div>
      </div>

      {/* Backup */}
      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5">
        <h2 className="font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
          <Download size={16} className="text-blue-500" /> Backup de datos
        </h2>
        <div className="flex gap-3">
          <button onClick={exportar} className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-medium transition-colors">
            <Download size={14} /> Exportar backup
          </button>
          <label className="flex items-center gap-2 px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-xl text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors cursor-pointer">
            <Download size={14} className="rotate-180" /> Importar backup
            <input type="file" accept=".json" className="hidden" onChange={importar} />
          </label>
        </div>
        <p className="text-xs text-gray-400 mt-2">Los backups incluyen todas tus sesiones, clientes y configuración.</p>
      </div>

      <button onClick={handleSave}
        className={`flex items-center gap-2 px-6 py-3 rounded-xl text-white text-sm font-medium transition-all ${saved ? 'bg-green-500' : 'bg-fuchsia-600 hover:bg-fuchsia-700'}`}>
        <Save size={16} />
        {saved ? '¡Guardado!' : 'Guardar configuración'}
      </button>
    </div>
  );
}
