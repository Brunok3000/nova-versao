import React, { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Calendar, MapPin, ArrowLeft, Ticket, ShoppingCart, X, Plus, Minus, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { EVENTS } from '../../data/mock';
import { useCart } from '../../context/CartContext';
import { formatCurrency } from '../../lib/utils';
import ActionButtons from '../../components/shared/ActionButtons';
import PartnerProfileModal from '../../components/modals/PartnerProfileModal';
import MapComponent from '../../components/shared/MapComponent';

export default function EventDetails() {
  const { id } = useParams();
  const event = EVENTS.find(e => e.id === id) || EVENTS[0];
  const { addToCart } = useCart();

  // Estado para o Modal de Ingressos
  const [isTicketModalOpen, setIsTicketModalOpen] = useState(false);
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  
  // Estado Modal Parceiro
  const [isPartnerModalOpen, setIsPartnerModalOpen] = useState(false);

  // Agrupar tickets por setor para exibição organizada
  const ticketsBySector = useMemo(() => {
    const groups: Record<string, typeof event.tickets> = {};
    event.tickets?.forEach(ticket => {
      if (!groups[ticket.sector]) {
        groups[ticket.sector] = [];
      }
      groups[ticket.sector].push(ticket);
    });
    return groups;
  }, [event]);

  const handleQuantityChange = (ticketId: string, delta: number) => {
    setQuantities(prev => {
      const current = prev[ticketId] || 0;
      const newValue = Math.max(0, current + delta);
      return { ...prev, [ticketId]: newValue };
    });
  };

  const totalTickets = Object.values(quantities).reduce((a, b) => a + b, 0);
  const totalPrice = event.tickets?.reduce((total, ticket) => {
    const qty = quantities[ticket.id] || 0;
    return total + (ticket.price * qty);
  }, 0) || 0;

  const handleAddTicketsToCart = () => {
    if (totalTickets === 0) return;
    Object.entries(quantities).forEach(([ticketId, qty]) => {
      if (qty > 0) {
        const ticketInfo = event.tickets?.find(t => t.id === ticketId);
        if (ticketInfo) {
          for (let i = 0; i < qty; i++) {
             addToCart({
              id: `ticket-${event.id}-${ticketInfo.id}`, 
              name: `${event.title}`,
              price: ticketInfo.price,
              image: event.image,
              type: 'event',
              storeName: event.location,
              details: `${ticketInfo.sector} • ${ticketInfo.name} • ${event.date}`
            });
          }
        }
      }
    });
    setIsTicketModalOpen(false);
    setQuantities({}); 
  };

  return (
    <div className="min-h-screen pb-24">
      <PartnerProfileModal 
        isOpen={isPartnerModalOpen} 
        onClose={() => setIsPartnerModalOpen(false)} 
        partnerName={event.title} 
      />

      {/* Hero */}
      <div className="h-[40vh] w-full relative">
        <img src={event.image} alt={event.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background" />
        
        <div className="absolute top-0 left-0 right-0 p-6 flex justify-between items-center">
          <Link to="/events" className="p-2 bg-black/30 backdrop-blur rounded-full text-white hover:bg-black/50 transition-colors">
            <ArrowLeft size={20} />
          </Link>
          <div className="flex gap-2">
             <ActionButtons 
                item={{
                    id: event.id,
                    name: event.title,
                    image: event.image,
                    type: 'event'
                }}
             />
          </div>
        </div>
      </div>

      <div className="px-6 -mt-12 relative z-10 space-y-6">
        <div>
          <span className="inline-block px-3 py-1 rounded-full bg-primary/20 text-primary text-xs font-bold mb-3 border border-primary/20">
            {event.category}
          </span>
          <h1 
            onClick={() => setIsPartnerModalOpen(true)}
            className="text-3xl md:text-4xl font-bold text-white mb-2 cursor-pointer hover:text-primary transition-colors underline decoration-transparent hover:decoration-primary underline-offset-4"
          >
            {event.title}
          </h1>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-zinc-900/50 border border-zinc-800 p-4 rounded-xl flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-zinc-800 flex items-center justify-center text-zinc-400">
              <Calendar size={20} />
            </div>
            <div>
              <p className="text-xs text-zinc-500">Data</p>
              <p className="font-bold text-sm">{event.date}</p>
            </div>
          </div>
          <div className="bg-zinc-900/50 border border-zinc-800 p-4 rounded-xl flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-zinc-800 flex items-center justify-center text-zinc-400">
              <MapPin size={20} />
            </div>
            <div>
              <p className="text-xs text-zinc-500">Local</p>
              <p className="font-bold text-sm truncate">{event.location}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
                <h2 className="text-lg font-bold">Sobre o evento</h2>
                <p className="text-zinc-400 text-sm leading-relaxed">
                    Prepare-se para uma experiência inesquecível! Este evento reúne o melhor da {event.category.toLowerCase()} em um ambiente incrível. 
                    Contaremos com estrutura completa, segurança e diversas atrações para garantir sua diversão.
                    Não perca a oportunidade de fazer parte deste momento único.
                </p>
            </div>

            {/* Mapa do Evento */}
            <div className="lg:col-span-1">
                <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-4 space-y-3">
                    <h3 className="font-bold text-zinc-200 flex items-center gap-2 text-sm">
                        <MapPin size={16} className="text-primary" /> Como chegar
                    </h3>
                    {event.coordinates && (
                        <MapComponent 
                            lat={event.coordinates.lat} 
                            lng={event.coordinates.lng} 
                            popupText={event.location}
                            className="h-48 rounded-lg"
                        />
                    )}
                    <p className="text-xs text-zinc-500">
                        {event.location}
                    </p>
                </div>
            </div>
        </div>

        {/* Sticky Bottom Bar */}
        <div className="fixed bottom-0 left-0 right-0 md:relative md:bg-transparent p-4 bg-zinc-900/90 backdrop-blur border-t border-zinc-800 md:border-none md:p-0 z-40">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
            <div className="hidden md:block">
              <p className="text-sm text-zinc-400">A partir de</p>
              <p className="text-2xl font-bold">{formatCurrency(event.price)}</p>
            </div>
            <div className="md:hidden">
              <p className="text-xs text-zinc-400">A partir de</p>
              <p className="text-xl font-bold">{formatCurrency(event.price)}</p>
            </div>
            <button 
              onClick={() => setIsTicketModalOpen(true)}
              className="flex-1 md:flex-none md:w-64 bg-primary hover:bg-primary/90 text-white font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-primary/20 transition-all active:scale-95"
            >
              <Ticket size={20} />
              Selecionar Ingressos
            </button>
          </div>
        </div>
      </div>

      {/* MODAL DE SELEÇÃO DE INGRESSOS (Mantido igual) */}
      <AnimatePresence>
        {isTicketModalOpen && (
          <>
            <motion.div 
              key="backdrop"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setIsTicketModalOpen(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[60]"
            />
            <div className="fixed inset-0 z-[70] flex items-end md:items-center justify-center p-0 md:p-4 pointer-events-none">
              <motion.div 
                key="modal"
                initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                className="w-full max-w-lg bg-[#18181b] border-t md:border border-zinc-700 rounded-t-3xl md:rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] pointer-events-auto"
              >
                {/* Header */}
                <div className="p-5 border-b border-zinc-800 flex justify-between items-center bg-zinc-900/50">
                    <div>
                        <h3 className="font-bold text-lg text-white">Ingressos</h3>
                        <p className="text-xs text-zinc-400">{event.title}</p>
                    </div>
                    <button onClick={() => setIsTicketModalOpen(false)} className="p-2 hover:bg-zinc-800 rounded-full text-zinc-400">
                        <X size={20} />
                    </button>
                </div>

                {/* Lista de Ingressos */}
                <div className="overflow-y-auto custom-scrollbar p-5 space-y-6">
                   {Object.entries(ticketsBySector).map(([sector, tickets]) => (
                      <div key={sector} className="space-y-3">
                         <h4 className="text-sm font-bold text-primary uppercase tracking-wider flex items-center gap-2">
                            <div className="w-1.5 h-1.5 rounded-full bg-primary" /> {sector}
                         </h4>
                         
                         <div className="space-y-3">
                            {tickets.map((ticket) => (
                               <div key={ticket.id} className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-4 flex justify-between items-center">
                                  <div className="flex-1 pr-4">
                                     <div className="flex items-center gap-2">
                                        <span className="font-bold text-zinc-200">{ticket.name}</span>
                                        {ticket.available < 20 && (
                                            <span className="text-[10px] bg-red-500/20 text-red-400 px-1.5 py-0.5 rounded font-bold">
                                                Últimos
                                            </span>
                                        )}
                                     </div>
                                     {ticket.description && (
                                        <p className="text-xs text-zinc-500 mt-0.5 flex items-center gap-1">
                                            <Info size={10} /> {ticket.description}
                                        </p>
                                     )}
                                     <p className="text-primary font-bold mt-1">{formatCurrency(ticket.price)}</p>
                                  </div>

                                  {/* Contador */}
                                  <div className="flex items-center gap-3 bg-zinc-950 rounded-lg p-1 border border-zinc-800">
                                      <button 
                                        onClick={() => handleQuantityChange(ticket.id, -1)}
                                        disabled={!quantities[ticket.id]}
                                        className="w-8 h-8 flex items-center justify-center rounded-md hover:bg-zinc-800 text-zinc-400 disabled:opacity-30 disabled:hover:bg-transparent transition-colors"
                                      >
                                        <Minus size={16} />
                                      </button>
                                      <span className="text-sm font-bold w-4 text-center">{quantities[ticket.id] || 0}</span>
                                      <button 
                                        onClick={() => handleQuantityChange(ticket.id, 1)}
                                        className="w-8 h-8 flex items-center justify-center rounded-md hover:bg-zinc-800 text-white transition-colors"
                                      >
                                        <Plus size={16} />
                                      </button>
                                  </div>
                               </div>
                            ))}
                         </div>
                      </div>
                   ))}
                </div>

                {/* Footer Actions */}
                <div className="p-5 border-t border-zinc-800 bg-zinc-900/50 mt-auto">
                    <div className="flex justify-between items-center mb-4">
                        <div className="text-sm text-zinc-400">
                            {totalTickets} {totalTickets === 1 ? 'ingresso selecionado' : 'ingressos selecionados'}
                        </div>
                        <div className="text-xl font-bold text-white">{formatCurrency(totalPrice)}</div>
                    </div>
                    <button 
                        onClick={handleAddTicketsToCart}
                        disabled={totalTickets === 0}
                        className="w-full py-3.5 rounded-xl bg-primary hover:bg-primary/90 disabled:bg-zinc-800 disabled:text-zinc-500 disabled:cursor-not-allowed text-white font-bold transition-all flex items-center justify-center gap-2 shadow-lg shadow-primary/20"
                    >
                        Adicionar ao Carrinho
                    </button>
                </div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
