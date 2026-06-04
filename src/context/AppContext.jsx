import { createContext, useContext, useReducer, useEffect, useCallback } from 'react';
import { loadData, saveData, genId } from '../utils/storage';
import { initialData } from '../data/mockData';

const AppContext = createContext(null);

function reducer(state, action) {
  switch (action.type) {
    // SESIONES
    case 'ADD_SESION': return { ...state, sesiones: [...state.sesiones, action.payload] };
    case 'UPDATE_SESION': return { ...state, sesiones: state.sesiones.map(s => s.id === action.payload.id ? action.payload : s) };
    case 'DELETE_SESION': return { ...state, sesiones: state.sesiones.filter(s => s.id !== action.id) };
    // CLIENTES
    case 'ADD_CLIENTE': return { ...state, clientes: [...state.clientes, action.payload] };
    case 'UPDATE_CLIENTE': return { ...state, clientes: state.clientes.map(c => c.id === action.payload.id ? action.payload : c) };
    case 'DELETE_CLIENTE': return { ...state, clientes: state.clientes.filter(c => c.id !== action.id) };
    // PORTFOLIO
    case 'ADD_FOTO': return { ...state, portfolio: [...state.portfolio, action.payload] };
    case 'UPDATE_FOTO': return { ...state, portfolio: state.portfolio.map(f => f.id === action.payload.id ? action.payload : f) };
    case 'DELETE_FOTO': return { ...state, portfolio: state.portfolio.filter(f => f.id !== action.id) };
    // HORARIO
    case 'UPDATE_HORARIO': return { ...state, horarioLaboral: action.payload };
    case 'ADD_BLOQUEO': return { ...state, bloqueos: [...state.bloqueos, action.payload] };
    case 'DELETE_BLOQUEO': return { ...state, bloqueos: state.bloqueos.filter(b => b.id !== action.id) };
    // TURNOS TRABAJO PRINCIPAL
    case 'ADD_TURNO_PRINCIPAL': return { ...state, turnosPrincipal: [...state.turnosPrincipal, action.payload] };
    case 'DELETE_TURNO_PRINCIPAL': return { ...state, turnosPrincipal: state.turnosPrincipal.filter(t => t.id !== action.id) };
    // RESERVAS
    case 'ADD_RESERVA': return { ...state, reservasSolicitudes: [...state.reservasSolicitudes, action.payload] };
    case 'UPDATE_RESERVA': return { ...state, reservasSolicitudes: state.reservasSolicitudes.map(r => r.id === action.payload.id ? action.payload : r) };
    // CONFIG
    case 'UPDATE_CONFIG': return { ...state, configuracion: { ...state.configuracion, ...action.payload } };
    // TESTIMONIOS
    case 'ADD_TESTIMONIO': return { ...state, testimonios: [...state.testimonios, action.payload] };
    case 'UPDATE_TESTIMONIO': return { ...state, testimonios: state.testimonios.map(t => t.id === action.payload.id ? action.payload : t) };
    case 'DELETE_TESTIMONIO': return { ...state, testimonios: state.testimonios.filter(t => t.id !== action.id) };
    // SERVICIOS
    case 'ADD_SERVICIO': return { ...state, servicios: [...state.servicios, action.payload] };
    case 'UPDATE_SERVICIO': return { ...state, servicios: state.servicios.map(s => s.id === action.payload.id ? action.payload : s) };
    case 'DELETE_SERVICIO': return { ...state, servicios: state.servicios.filter(s => s.id !== action.id) };
    default: return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, null, () => loadData(initialData));

  useEffect(() => {
    saveData(state);
  }, [state]);

  const addSesion = useCallback((data) => {
    const sesion = { ...data, id: genId('s'), creadaEn: new Date().toISOString() };
    dispatch({ type: 'ADD_SESION', payload: sesion });
    // Upsert cliente
    if (!state.clientes.find(c => c.telefono === data.telefono)) {
      const cliente = {
        id: genId('c'), nombre: data.cliente, telefono: data.telefono,
        instagram: data.instagram || '', email: '', notas: '',
        creadoEn: new Date().toISOString(),
      };
      dispatch({ type: 'ADD_CLIENTE', payload: cliente });
    }
    return sesion;
  }, [state.clientes]);

  const aprobarReserva = useCallback((reserva) => {
    dispatch({ type: 'UPDATE_RESERVA', payload: { ...reserva, estado: 'Aprobada' } });
    const sesion = {
      id: genId('s'), clienteId: '',
      cliente: reserva.nombre, telefono: reserva.telefono,
      instagram: reserva.instagram || '', fecha: reserva.fecha,
      hora: reserva.hora, duracion: 1.5, ubicacion: 'Estudio',
      tipo: reserva.tipo || 'Otro', precio: 0, seña: 0,
      estado: 'Confirmada', estadoEntrega: 'Pendiente',
      notas: `Reserva online. ${reserva.mensaje || ''}`,
      archivos: [], creadaEn: new Date().toISOString(),
    };
    dispatch({ type: 'ADD_SESION', payload: sesion });
  }, []);

  return (
    <AppContext.Provider value={{ state, dispatch, addSesion, aprobarReserva }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
