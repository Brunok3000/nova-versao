import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, MapPin, Image as ImageIcon, DollarSign, Type } from 'lucide-react';

export default function CreateEvent() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      alert('Evento criado com sucesso!');
      navigate('/');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Crie seu evento</h1>
          <p className="text-gray-600 mt-2">Preencha as informações abaixo para publicar seu evento.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Info */}
          <div className="bg-white shadow-sm rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-4 flex items-center">
              <Type className="mr-2 text-[#0057ff]" size={20} /> Informações Básicas
            </h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nome do Evento</label>
                <input 
                  required
                  type="text" 
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Ex: Festival de Música 2025"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Categoria</label>
                <select className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-blue-500 focus:border-blue-500">
                  <option>Festas e Shows</option>
                  <option>Cursos e Workshops</option>
                  <option>Teatros e Espetáculos</option>
                  <option>Esportes</option>
                  <option>Gastronomia</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Imagem de Capa</label>
                <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md hover:bg-gray-50 cursor-pointer transition-colors">
                  <div className="space-y-1 text-center">
                    <ImageIcon className="mx-auto h-12 w-12 text-gray-400" />
                    <div className="flex text-sm text-gray-600">
                      <span className="relative cursor-pointer bg-white rounded-md font-medium text-[#0057ff] hover:text-blue-500 focus-within:outline-none">
                        Faça upload de um arquivo
                      </span>
                      <p className="pl-1">ou arraste e solte</p>
                    </div>
                    <p className="text-xs text-gray-500">PNG, JPG, GIF até 10MB</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Date and Location */}
          <div className="bg-white shadow-sm rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-4 flex items-center">
              <Calendar className="mr-2 text-[#0057ff]" size={20} /> Data e Local
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Data de Início</label>
                <input 
                  required
                  type="datetime-local" 
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Data de Término</label>
                <input 
                  type="datetime-local" 
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Localização</label>
                <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <MapPin className="h-5 w-5 text-gray-400" />
                    </div>
                    <input 
                        required
                        type="text" 
                        className="w-full pl-10 border border-gray-300 rounded-md px-3 py-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="Busque por endereço ou nome do local"
                    />
                </div>
            </div>
          </div>

          {/* Description */}
          <div className="bg-white shadow-sm rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-4">Descrição do Evento</h2>
            <textarea 
              required
              rows={6}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Conte todos os detalhes do seu evento..."
            ></textarea>
          </div>

          {/* Tickets */}
          <div className="bg-white shadow-sm rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-4 flex items-center">
              <DollarSign className="mr-2 text-[#0057ff]" size={20} /> Ingressos
            </h2>
            <div className="border border-gray-200 rounded-md p-4 bg-gray-50">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Nome do Ingresso</label>
                        <input type="text" placeholder="Ex: Entrada Inteira" className="w-full border border-gray-300 rounded-md px-3 py-2" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Quantidade</label>
                        <input type="number" placeholder="100" className="w-full border border-gray-300 rounded-md px-3 py-2" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Valor (R$)</label>
                        <input type="number" placeholder="0,00" className="w-full border border-gray-300 rounded-md px-3 py-2" />
                    </div>
                </div>
            </div>
            <button type="button" className="mt-4 text-sm text-[#0057ff] font-medium hover:underline">+ Adicionar outro tipo de ingresso</button>
          </div>

          <div className="flex justify-end space-x-4 pt-4">
            <button 
                type="button" 
                onClick={() => navigate('/')}
                className="px-6 py-3 border border-gray-300 rounded-md text-gray-700 font-medium hover:bg-gray-50"
            >
                Cancelar
            </button>
            <button 
                type="submit" 
                disabled={loading}
                className="px-8 py-3 bg-[#0057ff] text-white rounded-md font-bold hover:bg-blue-700 disabled:opacity-70 flex items-center"
            >
                {loading ? 'Publicando...' : 'Publicar Evento'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
