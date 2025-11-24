import React from 'react';
import { Ticket } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function MyTickets() {
  // Mock empty state for now, or could add mock purchased tickets
  const hasTickets = false; 

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Meus Ingressos</h1>

        <div className="bg-white rounded-lg shadow-sm min-h-[400px] flex flex-col items-center justify-center p-8 text-center">
            <div className="bg-blue-50 p-6 rounded-full mb-6">
                <Ticket className="h-12 w-12 text-[#0057ff]" />
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">Você ainda não tem ingressos</h2>
            <p className="text-gray-500 max-w-md mb-8">
                Explore os melhores eventos que estão acontecendo perto de você e garanta seu lugar.
            </p>
            <Link 
                to="/" 
                className="px-6 py-3 bg-[#0057ff] text-white rounded-md font-bold hover:bg-blue-700 transition-colors"
            >
                Explorar Eventos
            </Link>
        </div>
      </div>
    </div>
  );
}
