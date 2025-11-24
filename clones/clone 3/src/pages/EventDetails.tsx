import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { EVENTS } from '../data/mock';
import { Calendar, MapPin, Share2, Heart, UserPlus, Check } from 'lucide-react';

export default function EventDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const event = EVENTS.find(e => e.id === id);
  const [ticketQty, setTicketQty] = useState(1);
  const [isFollowing, setIsFollowing] = useState(false);

  if (!event) {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
            <div className="text-center">
                <h2 className="text-2xl font-bold text-gray-900">Evento não encontrado</h2>
                <button onClick={() => navigate('/events')} className="mt-4 text-[#0057ff] hover:underline">Voltar para eventos</button>
            </div>
        </div>
    );
  }

  const date = new Date(event.date);
  const formattedDate = new Intl.DateTimeFormat('pt-BR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  }).format(date);

  const handleBuy = () => {
    alert(`Compra realizada com sucesso! \n${ticketQty}x ingresso(s) para ${event.title}`);
    navigate('/my-tickets');
  };

  return (
    <div className="bg-gray-50 min-h-screen pb-12">
        {/* Header Image */}
        <div className="w-full h-64 md:h-96 bg-gray-200 relative">
            <img 
                src={event.image} 
                alt={event.title} 
                className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            <div className="absolute bottom-0 left-0 w-full p-4 md:p-8 text-white max-w-7xl mx-auto">
                <span className="bg-[#0057ff] px-3 py-1 rounded text-xs font-bold uppercase mb-2 inline-block">
                    {event.category}
                </span>
                <h1 className="text-3xl md:text-5xl font-bold mb-2">{event.title}</h1>
                <p className="text-lg opacity-90">{event.organizer}</p>
            </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Content */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-white rounded-lg shadow-sm p-6 md:p-8">
                        <h2 className="text-xl font-bold mb-4 text-gray-900">Descrição do evento</h2>
                        <p className="text-gray-600 leading-relaxed whitespace-pre-line">
                            Prepare-se para uma experiência incrível! Este evento foi planejado para trazer o melhor do entretenimento e conhecimento para você.
                            {'\n\n'}
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                        </p>
                        
                        <h3 className="text-lg font-bold mt-8 mb-4 text-gray-900">Política do evento</h3>
                        <ul className="list-disc list-inside text-gray-600 text-sm space-y-2">
                            <li>Cancelamento de pedidos pagos: cancelamentos de pedidos serão aceitos até 7 dias após a compra.</li>
                            <li>Edite seu participante: você poderá editar o participante de um ingresso apenas uma vez.</li>
                        </ul>
                    </div>
                    
                    <div className="bg-white rounded-lg shadow-sm p-6 md:p-8">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-xl font-bold text-gray-900">Sobre o produtor</h2>
                            <button 
                                onClick={() => setIsFollowing(!isFollowing)}
                                className={`flex items-center gap-2 px-4 py-1.5 rounded-full font-bold text-xs transition-colors ${isFollowing ? 'bg-gray-100 text-gray-800' : 'bg-primary text-white hover:bg-primary-dark'}`}
                            >
                                {isFollowing ? <><Check size={14} /> Seguindo</> : <><UserPlus size={14} /> Seguir</>}
                            </button>
                        </div>
                        <div className="flex items-center">
                            <div className="h-12 w-12 rounded-full bg-gray-200 flex items-center justify-center text-gray-500 font-bold text-xl">
                                {event.organizer.charAt(0)}
                            </div>
                            <div className="ml-4">
                                <p className="font-bold text-gray-900">{event.organizer}</p>
                                <button className="text-[#0057ff] text-sm font-medium hover:underline">Fale com o produtor</button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Sidebar / Ticket Box */}
                <div className="lg:col-span-1">
                    <div className="bg-white rounded-lg shadow-lg p-6 sticky top-24">
                        <div className="mb-6 space-y-4">
                            <div className="flex items-start text-gray-600">
                                <Calendar className="w-5 h-5 mr-3 mt-0.5 text-[#0057ff]" />
                                <div>
                                    <p className="font-semibold text-gray-900">Data e Hora</p>
                                    <p className="text-sm capitalize">{formattedDate}</p>
                                    <p className="text-sm">{new Date(event.date).getHours()}:00</p>
                                </div>
                            </div>
                            <div className="flex items-start text-gray-600">
                                <MapPin className="w-5 h-5 mr-3 mt-0.5 text-[#0057ff]" />
                                <div>
                                    <p className="font-semibold text-gray-900">Localização</p>
                                    <p className="text-sm">{event.location}</p>
                                    <p className="text-sm">{event.city}</p>
                                </div>
                            </div>
                        </div>

                        <div className="border-t border-gray-100 pt-6">
                            <h3 className="font-bold text-lg mb-4">Ingressos</h3>
                            
                            <div className="border border-gray-200 rounded-lg p-4 mb-4 hover:border-blue-300 transition-colors cursor-pointer bg-blue-50/30">
                                <div className="flex justify-between items-center mb-2">
                                    <span className="font-medium">Entrada Inteira</span>
                                    <span className="font-bold text-lg">R$ {event.price.toFixed(2).replace('.', ',')}</span>
                                </div>
                                <div className="flex justify-between items-center text-sm text-gray-500">
                                    <span>+ R$ {(event.price * 0.1).toFixed(2).replace('.', ',')} taxa</span>
                                    <div className="flex items-center border bg-white rounded">
                                        <button 
                                            className="px-3 py-1 hover:bg-gray-100 disabled:opacity-50"
                                            onClick={() => setTicketQty(Math.max(1, ticketQty - 1))}
                                            disabled={ticketQty <= 1}
                                        >-</button>
                                        <span className="px-3 py-1 font-medium text-gray-900">{ticketQty}</span>
                                        <button 
                                            className="px-3 py-1 hover:bg-gray-100"
                                            onClick={() => setTicketQty(ticketQty + 1)}
                                        >+</button>
                                    </div>
                                </div>
                            </div>

                            <button 
                                onClick={handleBuy}
                                className="w-full bg-[#009c3b] hover:bg-[#008532] text-white font-bold py-3 px-4 rounded-lg transition-colors shadow-md flex justify-center items-center"
                            >
                                Comprar Ingressos
                            </button>
                        </div>

                        <div className="mt-6 flex justify-center space-x-4">
                            <button className="flex items-center text-gray-500 hover:text-[#0057ff] text-sm">
                                <Share2 size={16} className="mr-1" /> Compartilhar
                            </button>
                            <button className="flex items-center text-gray-500 hover:text-red-500 text-sm">
                                <Heart size={16} className="mr-1" /> Salvar
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  );
}
