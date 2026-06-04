import { useState, useEffect } from 'react';
import { Input, Textarea, Select } from '../ui/Input';
import { ESTADOS_SESION, ESTADOS_ENTREGA, TIPO_SESION } from '../../data/mockData';

const empty = {
  cliente: '', telefono: '', instagram: '', fecha: '', hora: '',
  duracion: 1.5, ubicacion: 'Estudio', tipo: 'Familia',
  precio: '', seña: '', estado: 'Confirmada', estadoEntrega: 'Pendiente', notas: '',
};

export default function SesionForm({ initial, onSave, onCancel }) {
  const [form, setForm] = useState(initial || empty);
  const [errors, setErrors] = useState({});

  useEffect(() => { setForm(initial || empty); }, [initial]);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const validate = () => {
    const e = {};
    if (!form.cliente.trim()) e.cliente = 'Requerido';
    if (!form.telefono.trim()) e.telefono = 'Requerido';
    if (!form.fecha) e.fecha = 'Requerido';
    if (!form.hora) e.hora = 'Requerido';
    if (!form.precio) e.precio = 'Requerido';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSave({ ...form, precio: Number(form.precio), seña: Number(form.seña) || 0 });
  };

  const saldo = (Number(form.precio) || 0) - (Number(form.seña) || 0);

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input label="Cliente *" value={form.cliente} onChange={e => set('cliente', e.target.value)} error={errors.cliente} placeholder="Nombre completo" />
        <Input label="Teléfono *" value={form.telefono} onChange={e => set('telefono', e.target.value)} error={errors.telefono} placeholder="+54 342 000-0000" type="tel" />
        <Input label="Instagram" value={form.instagram} onChange={e => set('instagram', e.target.value)} placeholder="@usuario" />
        <Select label="Tipo de sesión" value={form.tipo} onChange={e => set('tipo', e.target.value)}>
          {TIPO_SESION.map(t => <option key={t}>{t}</option>)}
        </Select>
        <Input label="Fecha *" type="date" value={form.fecha} onChange={e => set('fecha', e.target.value)} error={errors.fecha} />
        <Input label="Hora *" type="time" value={form.hora} onChange={e => set('hora', e.target.value)} error={errors.hora} />
        <Input label="Duración (hs)" type="number" step="0.5" min="0.5" value={form.duracion} onChange={e => set('duracion', e.target.value)} />
        <Input label="Ubicación" value={form.ubicacion} onChange={e => set('ubicacion', e.target.value)} placeholder="Estudio / Exteriores" />
        <Input label="Precio total *" type="number" value={form.precio} onChange={e => set('precio', e.target.value)} error={errors.precio} placeholder="$25000" />
        <Input label="Seña" type="number" value={form.seña} onChange={e => set('seña', e.target.value)} placeholder="$5000" />
      </div>

      {(Number(form.precio) > 0) && (
        <div className="bg-fuchsia-50 dark:bg-fuchsia-900/20 rounded-xl p-3 flex justify-between items-center">
          <span className="text-sm text-fuchsia-700 dark:text-fuchsia-300">Saldo pendiente</span>
          <span className="font-semibold text-fuchsia-900 dark:text-fuchsia-200">
            ${saldo.toLocaleString('es-AR')}
          </span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Select label="Estado de la sesión" value={form.estado} onChange={e => set('estado', e.target.value)}>
          {Object.values(ESTADOS_SESION).map(s => <option key={s}>{s}</option>)}
        </Select>
        <Select label="Estado de entrega" value={form.estadoEntrega} onChange={e => set('estadoEntrega', e.target.value)}>
          {Object.values(ESTADOS_ENTREGA).map(s => <option key={s}>{s}</option>)}
        </Select>
      </div>

      <Textarea label="Notas" value={form.notas} onChange={e => set('notas', e.target.value)} placeholder="Indicaciones, referencias, etc." rows={3} />

      <div className="flex gap-3 justify-end pt-2">
        <button type="button" onClick={onCancel} className="px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 text-sm font-medium transition-colors">
          Cancelar
        </button>
        <button type="submit" className="px-5 py-2 rounded-xl bg-fuchsia-600 hover:bg-fuchsia-700 text-white text-sm font-medium transition-colors">
          {initial ? 'Guardar cambios' : 'Crear sesión'}
        </button>
      </div>
    </form>
  );
}
