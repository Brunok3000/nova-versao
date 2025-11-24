import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { PLACES } from '../data/mock';
import RatingBubbles from '../components/RatingBubbles';
import { MapPin, Share, Heart, Pencil, Award, Phone, Globe, Utensils, Ticket, UserPlus, Check } from 'lucide-react';

export default function PlaceDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const place = PLACES.find(p => p.id === id);
  const [isFollowing, setIsFollowing] = useState(false);

  if (!place) return <div className="p-12 text-center">Local não encontrado</div>;

  return (
    <div className="bg-white min-h-screen pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Header */}
        <div className="mb-6 flex flex-col md:flex-row justify-between items-start gap-4">
            <div>
                <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">{place.name}</h1>
                <div className="flex flex-wrap items-center gap-4 text-sm">
                    <div className="flex items-center">
                        <RatingBubbles rating={place.rating} showCount count={place.reviewCount} />
                    </div>
                    <span className="text-gray-500">•</span>
                    <span className="text-gray-700 font-medium underline">{place.ranking}</span>
                    <span className="text-gray-500">•</span>
                    <span className="text-gray-700">{place.priceLevel}</span>
                    <span className="text-gray-500">•</span>
                    <div className="flex items-center text-gray-700 underline cursor-pointer">
                        <MapPin className="w-4 h-4 mr-1" />
                        {place.location}
                    </div>
                </div>
            </div>
            
            <div className="flex gap-2">
                <button 
                    onClick={() => setIsFollowing(!isFollowing)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-full font-bold text-sm transition-colors ${isFollowing ? 'bg-gray-100 text-gray-800' : 'bg-primary text-white hover:bg-primary-dark'}`}
                >
                    {isFollowing ? <><Check size={16} /> Seguindo</> : <><UserPlus size={16} /> Seguir</>}
                </button>
            </div>
        </div>

        {/* Action Bar */}
        <div className="flex flex-wrap gap-3 mb-6">
            <button className="flex items-center px-4 py-2 border border-gray-300 rounded-full font-bold text-sm hover:bg-gray-50">
                <Heart className="w-4 h-4 mr-2" /> Salvar
            </button>
            <button className="flex items-center px-4 py-2 border border-gray-300 rounded-full font-bold text-sm hover:bg-gray-50">
                <Share className="w-4 h-4 mr-2" /> Compartilhar
            </button>
            <button className="flex items-center px-4 py-2 bg-black text-white rounded-full font-bold text-sm hover:bg-gray-800 ml-auto">
                <Pencil className="w-4 h-4 mr-2" /> Avaliar
            </button>
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-2 h-[400px] rounded-xl overflow-hidden mb-8">
            <div className="md:col-span-2 h-full">
                <img src={place.image} className="w-full h-full object-cover hover:opacity-95 cursor-pointer transition-opacity" />
            </div>
            <div className="hidden md:flex flex-col gap-2 h-full">
                <img src={place.images[1] || place.image} className="w-full h-1/2 object-cover hover:opacity-95 cursor-pointer transition-opacity" />
                <img src={place.images[2] || place.image} className="w-full h-1/2 object-cover hover:opacity-95 cursor-pointer transition-opacity" />
            </div>
            <div className="hidden md:block h-full relative">
                <img src={place.images[0] || place.image} className="w-full h-full object-cover hover:opacity-95 cursor-pointer transition-opacity" />
                <button className="absolute bottom-4 right-4 bg-white px-3 py-1 rounded text-xs font-bold shadow-md">
                    + 20 fotos
                </button>
            </div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Main */}
            <div className="lg:col-span-2">
                <div className="border-b border-gray-200 pb-8 mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Sobre</h2>
                    <p className="text-gray-700 leading-relaxed mb-6">{place.description}</p>
                    
                    {/* Cross-Selling Services */}
                    {(place.hasTableReservation || place.hasDelivery || place.hasEvents) && (
                        <div className="bg-gray-50 rounded-xl p-6 mb-6 border border-gray-100">
                            <h3 className="font-bold text-gray-900 mb-4">Serviços Disponíveis</h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {place.hasTableReservation && (
                                    <button className="flex items-center gap-3 bg-white p-3 rounded-lg border border-gray-200 hover:border-primary hover:text-primary transition-colors shadow-sm">
                                        <div className="bg-orange-100 p-2 rounded-full text-orange-600"><Utensils size={20} /></div>
                                        <div className="text-left">
                                            <div className="font-bold text-sm">Restaurante</div>
                                            <div className="text-xs text-gray-500">Reservar mesa</div>
                                        </div>
                                    </button>
                                )}
                                {place.hasEvents && (
                                    <button className="flex items-center gap-3 bg-white p-3 rounded-lg border border-gray-200 hover:border-primary hover:text-primary transition-colors shadow-sm">
                                        <div className="bg-purple-100 p-2 rounded-full text-purple-600"><Ticket size={20} /></div>
                                        <div className="text-left">
                                            <div className="font-bold text-sm">Eventos</div>
                                            <div className="text-xs text-gray-500">Ver programação</div>
                                        </div>
                                    </button>
                                )}
                            </div>
                        </div>
                    )}

                    {place.amenities.length > 0 && (
                        <div>
                            <h3 className="font-bold text-gray-900 mb-3">Comodidades principais</h3>
                            <div className="grid grid-cols-2 gap-y-2">
                                {place.amenities.map((am, idx) => (
                                    <div key={idx} className="flex items-center text-gray-700">
                                        <div className="w-2 h-2 bg-gray-400 rounded-full mr-2"></div>
                                        {am}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {/* Reviews Section */}
                <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">Avaliações</h2>
                    {place.reviews.length > 0 ? (
                        <div className="space-y-6">
                            {place.reviews.map(review => (
                                <div key={review.id} className="border-b border-gray-200 pb-6">
                                    <div className="flex items-center mb-2">
                                        <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center font-bold text-gray-600 mr-3">
                                            {review.author.charAt(0)}
                                        </div>
                                        <div>
                                            <div className="text-sm font-bold text-gray-900">{review.author}</div>
                                            <div className="text-xs text-gray-500">Escreveu uma avaliação em {review.date}</div>
                                        </div>
                                    </div>
                                    <div className="flex items-center mb-2">
                                        <RatingBubbles rating={review.rating} size="sm" />
                                    </div>
                                    <h3 className="font-bold text-gray-900 mb-2">{review.title}</h3>
                                    <p className="text-gray-700 text-sm leading-relaxed mb-2">{review.content}</p>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="bg-gray-50 p-8 rounded-lg text-center">
                            <p className="text-gray-600 mb-4">Ainda não há avaliações para este local.</p>
                            <button className="px-6 py-2 bg-black text-white font-bold rounded-full hover:bg-gray-800">
                                Seja o primeiro a avaliar
                            </button>
                        </div>
                    )}
                </div>
            </div>

            {/* Right Sidebar */}
            <div className="lg:col-span-1">
                <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm sticky top-24">
                    {place.type === 'hotel' ? (
                        <>
                            <div className="flex justify-between items-center mb-4">
                                <span className="text-gray-600 text-sm">Preço por noite</span>
                                <span className="text-2xl font-bold text-gray-900">R$ 1.200</span>
                            </div>
                            <button 
                                onClick={() => {
                                    alert('Redirecionando para o motor de reservas...');
                                    navigate('/reservations');
                                }}
                                className="w-full bg-[#f2b203] hover:bg-[#e6a800] text-black font-bold py-3 rounded-full mb-3 transition-colors shadow-md"
                            >
                                Reservar Quarto
                            </button>
                            <div className="text-center text-xs text-gray-500">
                                Reservas processadas por nossos parceiros
                            </div>
                        </>
                    ) : (
                        <>
                             <div className="mb-6">
                                <h3 className="font-bold text-gray-900 mb-4">Localização e contato</h3>
                                <div className="h-40 bg-gray-200 rounded-lg mb-4 flex items-center justify-center">
                                    <MapPin className="text-gray-400" />
                                </div>
                                <div className="space-y-3 text-sm">
                                    <div className="flex items-start">
                                        <MapPin className="w-4 h-4 mr-2 mt-0.5 text-gray-500" />
                                        <span>{place.location}</span>
                                    </div>
                                    <div className="flex items-center">
                                        <Globe className="w-4 h-4 mr-2 text-gray-500" />
                                        <a href="#" className="hover:underline">Website</a>
                                    </div>
                                    <div className="flex items-center">
                                        <Phone className="w-4 h-4 mr-2 text-gray-500" />
                                        <span>+55 21 2548-7070</span>
                                    </div>
                                </div>
                            </div>
                        </>
                    )}
                    
                    {place.badges && (
                        <div className="mt-6 pt-6 border-t border-gray-200">
                            <div className="flex items-center gap-3">
                                <Award className="w-8 h-8 text-[#00aa6c]" />
                                <div>
                                    <div className="font-bold text-sm">Travellers' Choice 2024</div>
                                    <div className="text-xs text-gray-500">O melhor dos melhores</div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}
