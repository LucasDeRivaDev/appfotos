const KEY = 'estudio_foto_data';

export function loadData(initial) {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { ...initial };
    const saved = JSON.parse(raw);
    return { ...initial, ...saved };
  } catch {
    return { ...initial };
  }
}

export function saveData(data) {
  try {
    localStorage.setItem(KEY, JSON.stringify(data));
  } catch (e) {
    console.error('Error guardando datos:', e);
  }
}

export function genId(prefix = 'id') {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
}

export function formatCurrency(n) {
  return new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 }).format(n || 0);
}

export function formatDate(dateStr) {
  if (!dateStr) return '';
  const [y, m, d] = dateStr.split('-');
  return `${d}/${m}/${y}`;
}

export function parseLocalDate(dateStr) {
  if (!dateStr) return null;
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(y, m - 1, d);
}

export function toInputDate(date) {
  const d = new Date(date);
  return d.toISOString().split('T')[0];
}
