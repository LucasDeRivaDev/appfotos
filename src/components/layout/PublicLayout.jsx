import { Outlet, NavLink, Link } from 'react-router-dom';
import { Camera, AtSign, Mail, Phone, Sun, Moon, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { useTheme } from '../../context/ThemeContext';
import WhatsAppButton from '../public/WhatsAppButton';

export default function PublicLayout() {
  const { state } = useApp();
  const { dark, toggle } = useTheme();
  const cfg = state.configuracion;
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { to: '/', label: 'Inicio', end: true },
    { to: '/servicios', label: 'Servicios' },
    { to: '/portfolio', label: 'Portfolio' },
    { to: '/reservar', label: 'Reservar' },
  ];

  const base = 'text-sm font-medium transition-colors';
  const active = 'text-fuchsia-600 dark:text-fuchsia-400';
  const inactive = 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white';

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-white">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/80 dark:bg-gray-950/80 backdrop-blur-md border-b border-gray-100 dark:border-gray-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-fuchsia-500 to-purple-600 flex items-center justify-center">
              <Camera size={16} className="text-white" />
            </div>
            <span className="font-bold text-gray-900 dark:text-white">{cfg.nombreEstudio}</span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map(({ to, label, end }) => (
              <NavLink key={to} to={to} end={end}
                className={({ isActive }) => `${base} ${isActive ? active : inactive}`}>
                {label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button onClick={toggle} className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400 transition-colors">
              {dark ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <Link to="/admin" className="hidden sm:flex items-center gap-1.5 px-4 py-2 bg-fuchsia-600 hover:bg-fuchsia-700 text-white rounded-xl text-sm font-medium transition-colors">
              Panel
            </Link>
            <button onClick={() => setMenuOpen(m => !m)} className="md:hidden p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500">
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden border-t border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-950 p-4 space-y-1">
            {navLinks.map(({ to, label, end }) => (
              <NavLink key={to} to={to} end={end} onClick={() => setMenuOpen(false)}
                className={({ isActive }) => `block px-4 py-2.5 rounded-xl text-sm font-medium ${isActive ? 'bg-fuchsia-50 dark:bg-fuchsia-900/20 text-fuchsia-600 dark:text-fuchsia-400' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800'}`}>
                {label}
              </NavLink>
            ))}
            <Link to="/admin" onClick={() => setMenuOpen(false)} className="block px-4 py-2.5 rounded-xl text-sm font-medium text-fuchsia-600 dark:text-fuchsia-400">
              Panel privado
            </Link>
          </div>
        )}
      </header>

      {/* Contenido */}
      <main>
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-gray-950 text-gray-400 py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-fuchsia-500 to-purple-600 flex items-center justify-center">
                  <Camera size={14} className="text-white" />
                </div>
                <span className="text-white font-semibold text-sm">{cfg.nombreEstudio}</span>
              </div>
              <p className="text-sm leading-relaxed">{cfg.descripcion}</p>
            </div>
            <div>
              <p className="text-white font-medium text-sm mb-3">Contacto</p>
              <div className="space-y-2 text-sm">
                {cfg.telefono && <p className="flex items-center gap-2"><Phone size={13} />{cfg.telefono}</p>}
                {cfg.email && <p className="flex items-center gap-2"><Mail size={13} />{cfg.email}</p>}
                {cfg.instagram && <p className="flex items-center gap-2"><AtSign size={13} />{cfg.instagram}</p>}
                {cfg.direccion && <p>{cfg.direccion}</p>}
              </div>
            </div>
            <div>
              <p className="text-white font-medium text-sm mb-3">Links</p>
              <div className="space-y-2 text-sm">
                {navLinks.map(l => <Link key={l.to} to={l.to} className="block hover:text-white transition-colors">{l.label}</Link>)}
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-6 text-center text-xs">
            © {new Date().getFullYear()} {cfg.nombreEstudio}. Todos los derechos reservados.
          </div>
        </div>
      </footer>

      <WhatsAppButton />
    </div>
  );
}
