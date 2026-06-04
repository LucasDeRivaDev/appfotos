import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Menu, Sun, Moon, Search } from 'lucide-react';
import AdminSidebar from './AdminSidebar';
import { useTheme } from '../../context/ThemeContext';
import SearchModal from '../admin/SearchModal';

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { dark, toggle } = useTheme();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex">
      <AdminSidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="h-14 bg-white dark:bg-gray-950 border-b border-gray-100 dark:border-gray-800 flex items-center gap-3 px-4 sticky top-0 z-20">
          <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500">
            <Menu size={18} />
          </button>

          <button onClick={() => setSearchOpen(true)} className="flex items-center gap-2 flex-1 max-w-xs px-3 py-1.5 rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-400 text-sm hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
            <Search size={14} />
            <span>Buscar...</span>
            <span className="ml-auto text-xs text-gray-300 dark:text-gray-600">⌘K</span>
          </button>

          <div className="ml-auto flex items-center gap-2">
            <button onClick={toggle} className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400 transition-colors">
              {dark ? <Sun size={17} /> : <Moon size={17} />}
            </button>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 p-4 md:p-6 overflow-auto">
          <Outlet />
        </main>
      </div>

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
}
