import { MessageCircle } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function WhatsAppButton() {
  const { state } = useApp();
  const { whatsapp, mensajeWhatsapp } = state.configuracion;
  if (!whatsapp) return null;

  const url = `https://wa.me/${whatsapp}?text=${encodeURIComponent(mensajeWhatsapp)}`;

  return (
    <a href={url} target="_blank" rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-green-500 hover:bg-green-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-105">
      <MessageCircle size={24} fill="currentColor" />
    </a>
  );
}
