import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, Calendar, Camera, Users, Package, DollarSign,
  Image, Settings, Clock, Globe, ChevronLeft, Menu, X
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

const links = [
  { to: '/admin', icon: LayoutDashboard, label: 'Dashboard', end: true },
  { to: '/admin/calendario', icon: Calendar, label: 'Calendario' },
  { to: '/admin/sesiones', icon: Camera, label: 'Sesiones' },
  { to: '/admin/clientes', icon: Users, label: 'Clientes' },
  { to: '/admin/entregas', icon: Package, label: 'Entregas' },
  { to: '/admin/finanzas', icon: DollarSign, label: 'Finanzas' },
  { to: '/admin/portfolio', icon: Image, label: 'Portfolio' },
  { to: '/admin/horario', icon: Clock, label: 'Horario' },
  { to: '/admin/reservas', icon: Globe, label: 'Reservas' },
  { to: '/admin/configuracion', icon: Settings, label: 'Configuración' },
];

export default function AdminSidebar({ open, onClose }) {
  const { state } = useApp();
  const cfg = state.configuracion;
  const pendientes = state.reservasSolicitudes.filter(r => r.estado === 'Pendiente').length;
  const navigate = useNavigate();

  const base = 'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all group';
  const active = 'bg-fuchsia-600 text-white shadow-sm';
  const inactive = 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white';

  return (
    <>
      {/* Overlay móvil */}
      {open && <div className="fixed inset-0 z-30 bg-black/50 lg:hidden" onClick={onClose} />}

      <aside className={`fixed top-0 left-0 h-full z-40 w-64 bg-white dark:bg-gray-950 border-r border-gray-100 dark:border-gray-800 flex flex-col transition-transform duration-300
        ${open ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 lg:static lg:h-auto lg:flex`}>

        {/* Logo */}
        <div className="p-5 border-b border-gray-100 dark:border-gray-800">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-fuchsia-500 to-purple-600 flex items-center justify-center">
              <Camera size={18} className="text-white" />
            </div>
            <div>
              <p className="font-semibold text-sm text-gray-900 dark:text-white leading-tight">{cfg.nombreEstudio}</p>
              <p className="text-xs text-gray-400">Panel privado</p>
            </div>
          </div>
          <button onClick={onClose} className="absolute top-4 right-4 lg:hidden p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500">
            <X size={16} />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-3 space-y-0.5 overflow-y-auto">
          {links.map(({ to, icon: Icon, label, end }) => (
            <NavLink key={to} to={to} end={end} onClick={onClose}
              className={({ isActive }) => `${base} ${isActive ? active : inactive}`}>
              <Icon size={17} />
              <span className="flex-1">{label}</span>
              {label === 'Reservas' && pendientes > 0 && (
                <span className="bg-red-500 text-white text-xs font-bold px-1.5 py-0.5 rounded-full min-w-[18px] text-center">
                  {pendientes}
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Ir al sitio público */}
        <div className="p-3 border-t border-gray-100 dark:border-gray-800">
          <button onClick={() => navigate('/')} className={`${base} ${inactive} w-full`}>
            <Globe size={17} />
            Ver sitio web
          </button>
        </div>
      </aside>
    </>
  );
}
