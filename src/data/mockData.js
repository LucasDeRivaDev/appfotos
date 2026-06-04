export const ESTADOS_SESION = {
  CONSULTA: 'Consulta',
  CONFIRMADA: 'Confirmada',
  REALIZADA: 'Realizada',
  ENTREGADA: 'Entregada',
  CANCELADA: 'Cancelada',
};

export const ESTADOS_ENTREGA = {
  PENDIENTE: 'Pendiente',
  EDITANDO: 'Editando',
  LISTA: 'Lista para entregar',
  ENTREGADA: 'Entregada',
};

export const TIPO_SESION = [
  'Familia', 'Embarazo', 'Recién nacido', 'Cumpleaños', 'Boda',
  'Corporativa', 'Book personal', 'Mascotas', 'Producto', 'Otro',
];

export const CATEGORIAS_PORTFOLIO = [
  'Familia', 'Embarazo', 'Recién nacido', 'Boda', 'Book', 'Corporativa',
];

export const DIAS_SEMANA = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];

export const initialData = {
  sesiones: [
    {
      id: 's1',
      clienteId: 'c1',
      cliente: 'María González',
      telefono: '+54 342 555-1234',
      instagram: '@mariagonzalez',
      fecha: new Date().toISOString().split('T')[0],
      hora: '10:00',
      duracion: 2,
      ubicacion: 'Estudio',
      tipo: 'Familia',
      precio: 25000,
      seña: 5000,
      estado: 'Confirmada',
      estadoEntrega: 'Pendiente',
      notas: 'Traer ropa clara',
      archivos: [],
      creadaEn: new Date().toISOString(),
    },
    {
      id: 's2',
      clienteId: 'c2',
      cliente: 'Laura Martínez',
      telefono: '+54 342 555-5678',
      instagram: '@lauramartinez',
      fecha: (() => { const d = new Date(); d.setDate(d.getDate() + 2); return d.toISOString().split('T')[0]; })(),
      hora: '15:00',
      duracion: 1.5,
      ubicacion: 'Exteriores - Parque',
      tipo: 'Embarazo',
      precio: 30000,
      seña: 10000,
      estado: 'Confirmada',
      estadoEntrega: 'Pendiente',
      notas: 'Sesión de 7 meses',
      archivos: [],
      creadaEn: new Date().toISOString(),
    },
  ],
  clientes: [
    { id: 'c1', nombre: 'María González', telefono: '+54 342 555-1234', instagram: '@mariagonzalez', email: 'maria@email.com', notas: 'Cliente frecuente', creadoEn: new Date().toISOString() },
    { id: 'c2', nombre: 'Laura Martínez', telefono: '+54 342 555-5678', instagram: '@lauramartinez', email: 'laura@email.com', notas: '', creadoEn: new Date().toISOString() },
  ],
  portfolio: [],
  horarioLaboral: {
    lunes: { activo: true, desde: '09:00', hasta: '18:00' },
    martes: { activo: true, desde: '09:00', hasta: '18:00' },
    miercoles: { activo: true, desde: '09:00', hasta: '18:00' },
    jueves: { activo: true, desde: '09:00', hasta: '18:00' },
    viernes: { activo: true, desde: '09:00', hasta: '18:00' },
    sabado: { activo: true, desde: '09:00', hasta: '14:00' },
    domingo: { activo: false, desde: '', hasta: '' },
  },
  bloqueos: [],
  turnosPrincipal: [],
  reservasSolicitudes: [],
  configuracion: {
    nombreEstudio: 'Estudio Fotográfico',
    fotogrago: 'Tu Nombre',
    telefono: '+54 342 000-0000',
    whatsapp: '+54342000000',
    mensajeWhatsapp: 'Hola! Me interesa una sesión fotográfica 📸',
    email: 'contacto@estudiofoto.com',
    instagram: '@estudiofoto',
    direccion: 'Santo Tomé, Santa Fe',
    descripcion: 'Capturamos tus momentos más especiales con arte y emoción.',
    colorPrimario: '#d946ef',
    logoUrl: '',
  },
  testimonios: [
    { id: 't1', nombre: 'Ana Rodríguez', texto: 'Las fotos quedaron increíbles! Capturaron exactamente lo que queríamos para el embarazo.', rating: 5, tipo: 'Embarazo', aprobado: true },
    { id: 't2', nombre: 'Carlos y Paula', texto: 'Excelente profesional. Las fotos de nuestra boda son un tesoro. Muy recomendado!', rating: 5, tipo: 'Boda', aprobado: true },
    { id: 't3', nombre: 'Familia Pérez', texto: 'Súper cómoda la sesión, los chicos se portaron de maravilla gracias al ambiente que creó.', rating: 5, tipo: 'Familia', aprobado: true },
  ],
  servicios: [
    { id: 'srv1', nombre: 'Sesión Familiar', descripcion: 'Capturamos los momentos únicos de tu familia en estudio o exteriores. Incluye edición profesional.', precio: 25000, duracion: 2, activo: true, orden: 1 },
    { id: 'srv2', nombre: 'Sesión Embarazo', descripcion: 'Fotos artísticas que celebran la maternidad. Sesión en estudio con props y vestuario.', precio: 30000, duracion: 1.5, activo: true, orden: 2 },
    { id: 'srv3', nombre: 'Book Personal', descripcion: 'Sesión completa para mostrar lo mejor de vos. Ideal para redes sociales y portafolios.', precio: 35000, duracion: 3, activo: true, orden: 3 },
    { id: 'srv4', nombre: 'Recién Nacido', descripcion: 'Los primeros días de vida, eternizados. Sesión delicada y segura para el bebé.', precio: 40000, duracion: 2, activo: true, orden: 4 },
  ],
};
