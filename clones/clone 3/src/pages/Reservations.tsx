import React from 'react';
import { Calendar, Clock, MapPin, MoreVertical } from 'lucide-react';

export default function Reservations() {
  // Mock Data
  const reservations = [
    {
        id: 1,
        place: "Coco Bambu",
        date: "2025-10-25",
        time: "20:00",
        people: 4,
        status: "confirmed",
        image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
    },
    {
        id: 2,
        place: "Hotel Fasano",
        date: "2025-11-15",
        time: "14:00",
        people: 2,
        status: "pending",
        image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
    }
  ];

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="max-w-3xl mx-auto px-4">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Minhas Reservas</h1>
        
        <div className="space-y-4">
            {reservations.map(res => (
                <div key={res.id} className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm flex gap-4">
                    <img src={res.image} className="w-24 h-24 rounded-xl object-cover" />
                    <div className="flex-grow">
                        <div className="flex justify-between items-start">
                            <h3 className="font-bold text-lg text-gray-900">{res.place}</h3>
                            <span className={`px-2 py-1 rounded-full text-xs font-bold ${res.status === 'confirmed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                                {res.status === 'confirmed' ? 'Confirmado' : 'Pendente'}
                            </span>
                        </div>
                        
                        <div className="mt-2 space-y-1 text-sm text-gray-600">
                            <div className="flex items-center gap-2">
                                <Calendar size={14} className="text-primary" />
                                <span>{new Date(res.date).toLocaleDateString('pt-BR')}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Clock size={14} className="text-primary" />
                                <span>{res.time} • {res.people} pessoas</span>
                            </div>
                        </div>
                        
                        <div className="mt-3 flex gap-2">
                            <button className="text-sm font-bold text-primary hover:bg-primary/5 px-3 py-1.5 rounded-lg transition-colors">
                                Ver detalhes
                            </button>
                            {res.status === 'pending' && (
                                <button className="text-sm font-bold text-red-600 hover:bg-red-50 px-3 py-1.5 rounded-lg transition-colors">
                                    Cancelar
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            ))}
            
            {reservations.length === 0 && (
                <div className="text-center py-12 bg-white rounded-2xl border border-gray-100">
                    <Calendar className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                    <p className="text-gray-500 font-medium">Você não tem reservas ativas.</p>
                </div>
            )}
        </div>
      </div>
    </div>
  );
}
