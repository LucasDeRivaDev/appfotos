import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { ThemeProvider } from './context/ThemeContext';

// Layouts
import PublicLayout from './components/layout/PublicLayout';
import AdminLayout from './components/layout/AdminLayout';

// Páginas públicas
import Home from './pages/public/Home';
import Servicios from './pages/public/Servicios';
import PublicPortfolio from './pages/public/PublicPortfolio';
import Reservar from './pages/public/Reservar';

// Páginas admin
import Dashboard from './pages/admin/Dashboard';
import Sesiones from './pages/admin/Sesiones';
import Clientes from './pages/admin/Clientes';
import Entregas from './pages/admin/Entregas';
import Finanzas from './pages/admin/Finanzas';
import Calendario from './pages/admin/Calendario';
import Portfolio from './pages/admin/Portfolio';
import Horario from './pages/admin/Horario';
import Reservas from './pages/admin/Reservas';
import Configuracion from './pages/admin/Configuracion';

export default function App() {
  return (
    <ThemeProvider>
      <AppProvider>
        <BrowserRouter>
          <Routes>
            {/* Sitio público */}
            <Route element={<PublicLayout />}>
              <Route path="/" element={<Home />} />
              <Route path="/servicios" element={<Servicios />} />
              <Route path="/portfolio" element={<PublicPortfolio />} />
              <Route path="/reservar" element={<Reservar />} />
            </Route>

            {/* Panel admin */}
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<Dashboard />} />
              <Route path="calendario" element={<Calendario />} />
              <Route path="sesiones" element={<Sesiones />} />
              <Route path="clientes" element={<Clientes />} />
              <Route path="entregas" element={<Entregas />} />
              <Route path="finanzas" element={<Finanzas />} />
              <Route path="portfolio" element={<Portfolio />} />
              <Route path="horario" element={<Horario />} />
              <Route path="reservas" element={<Reservas />} />
              <Route path="configuracion" element={<Configuracion />} />
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </AppProvider>
    </ThemeProvider>
  );
}
