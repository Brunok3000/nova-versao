import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { RESTAURANTS } from '../../data/mock';
import { Star, Clock, ArrowLeft, Plus, CalendarCheck, UserPlus, Check } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function RestaurantDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useApp();
  const restaurant = RESTAURANTS.find(r => r.id === id);
  const [isFollowing, setIsFollowing] = useState(false);
  const [showReservationModal, setShowReservationModal] = useState(false);

  if (!restaurant) return <div>Restaurante não encontrado</div>;

  const handleReservation = (e: React.FormEvent) => {
    e.preventDefault();
    setShowReservationModal(false);
    alert(`Mesa reservada com sucesso no ${restaurant.name}!`);
  };

  return (
    <div className="min-h-screen bg-background pb-20 relative">
        {/* Banner */}
        <div className="h-48 md:h-64 w-full relative">
            <img src={restaurant.banner} className="w-full h-full object-cover" />
            <button onClick={() => navigate('/delivery')} className="absolute top-4 left-4 bg-white p-2 rounded-full shadow-md hover:bg-gray-100">
                <ArrowLeft size={20} />
            </button>
        </div>

        <div className="max-w-4xl mx-auto px-4 -mt-12 relative z-10">
            {/* Header Info */}
            <div className="bg-white rounded-2xl shadow-sm p-6 mb-6 flex flex-col md:flex-row gap-6 items-start">
                <div className="w-24 h-24 rounded-xl overflow-hidden border border-gray-100 shadow-sm flex-shrink-0 bg-white">
                    <img src={restaurant.image} className="w-full h-full object-cover" />
                </div>
                <div className="flex-grow w-full">
                    <div className="flex justify-between items-start">
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900 mb-1">{restaurant.name}</h1>
                            <div className="flex items-center gap-2 text-sm text-gray-600 mb-3">
                                <span className="text-primary font-bold">{restaurant.category}</span>
                                <span>•</span>
                                <div className="flex items-center gap-1">
                                    <Star size={14} className="text-yellow-400 fill-yellow-400" />
                                    <span className="font-bold text-gray-900">{restaurant.rating}</span>
                                </div>
                            </div>
                        </div>
                        <button 
                            onClick={() => setIsFollowing(!isFollowing)}
                            className={`flex items-center gap-2 px-4 py-2 rounded-full font-bold text-sm transition-colors ${isFollowing ? 'bg-gray-100 text-gray-800' : 'bg-primary text-white hover:bg-primary-dark'}`}
                        >
                            {isFollowing ? <><Check size={16} /> Seguindo</> : <><UserPlus size={16} /> Seguir</>}
                        </button>
                    </div>

                    <div className="flex flex-wrap gap-3 mt-2">
                         <div className="bg-green-50 text-green-700 px-3 py-1 rounded-lg font-bold text-xs flex items-center">
                            Entrega {restaurant.deliveryFee === 0 ? 'Grátis' : `R$ ${restaurant.deliveryFee.toFixed(2)}`}
                         </div>
                         {restaurant.hasTableReservation && (
                             <button 
                                onClick={() => setShowReservationModal(true)}
                                className="bg-orange-50 text-orange-700 px-3 py-1 rounded-lg font-bold text-xs flex items-center gap-1 hover:bg-orange-100 transition-colors"
                             >
                                <CalendarCheck size={14} /> Reservar Mesa
                             </button>
                         )}
                    </div>
                </div>
            </div>

            {/* Menu */}
            <div className="space-y-8">
                {restaurant.menu?.map((section, idx) => (
                    <div key={idx}>
                        <h2 className="text-xl font-bold text-gray-900 mb-4">{section.category}</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {section.items.map(item => (
                                <div key={item.id} className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex justify-between gap-4 hover:border-primary/30 transition-colors group">
                                    <div className="flex flex-col justify-between flex-grow">
                                        <div>
                                            <h3 className="font-bold text-gray-900 mb-1">{item.name}</h3>
                                            <p className="text-sm text-gray-500 line-clamp-2 mb-2">{item.description}</p>
                                        </div>
                                        <div className="flex items-center justify-between mt-2">
                                            <span className="font-bold text-gray-900">R$ {item.price.toFixed(2).replace('.', ',')}</span>
                                            <button 
                                                onClick={() => addToCart(item, restaurant.id)}
                                                className="text-primary font-bold text-sm hover:bg-primary/5 px-3 py-1 rounded-lg transition-colors flex items-center gap-1"
                                            >
                                                Adicionar <Plus size={16} />
                                            </button>
                                        </div>
                                    </div>
                                    {item.image && (
                                        <div className="w-28 h-28 rounded-lg overflow-hidden flex-shrink-0 bg-gray-100">
                                            <img src={item.image} className="w-full h-full object-cover" />
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>

        {/* Reservation Modal */}
        {showReservationModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
                <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Reservar Mesa</h2>
                    <p className="text-gray-600 mb-6">Solicite uma reserva no {restaurant.name}.</p>
                    
                    <form onSubmit={handleReservation} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Data</label>
                            <input type="date" required className="w-full border border-gray-300 rounded-lg px-4 py-2" />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Horário</label>
                                <input type="time" required className="w-full border border-gray-300 rounded-lg px-4 py-2" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Pessoas</label>
                                <input type="number" min="1" max="20" defaultValue="2" required className="w-full border border-gray-300 rounded-lg px-4 py-2" />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Observações</label>
                            <textarea placeholder="Ex: Aniversário, mesa externa..." className="w-full border border-gray-300 rounded-lg px-4 py-2" rows={2}></textarea>
                        </div>
                        
                        <div className="flex gap-3 mt-6">
                            <button 
                                type="button" 
                                onClick={() => setShowReservationModal(false)}
                                className="flex-1 py-3 border border-gray-300 rounded-xl font-bold text-gray-700 hover:bg-gray-50"
                            >
                                Cancelar
                            </button>
                            <button 
                                type="submit" 
                                className="flex-1 py-3 bg-primary text-white rounded-xl font-bold hover:bg-primary-dark"
                            >
                                Confirmar
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        )}
    </div>
  );
}
