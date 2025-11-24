import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { Search, MapPin, Users, MessageCircle, Bookmark, Calendar, Utensils, Map, Filter, Music, Theater, Briefcase } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '../../lib/utils';

// Definição inteligente das categorias e seus filtros específicos
const SEARCH_TYPES = {
  all: { 
    label: 'Todos os serviços', 
    icon: Search,
    categories: ['Destaques', 'Mais Populares', 'Novidades'] 
  },
  food: { 
    label: 'Gastronomia & Delivery', 
    icon: Utensils,
    categories: ['Lanches', 'Pizza', 'Japonesa', 'Brasileira', 'Saudável', 'Doces', 'Bebidas'],
    modes: ['Qualquer', 'Delivery', 'Pra Retirar', 'Reserva de Mesa']
  },
  events: { 
    label: 'Eventos & Ingressos', 
    icon: Calendar,
    categories: ['Shows', 'Teatro', 'Workshops', 'Esportes', 'Infantil', 'Stand-up'],
    modes: ['Qualquer', 'Presencial', 'Online']
  },
  travel: { 
    label: 'Viagens & Hospedagem', 
    icon: Map,
    categories: ['Hotéis', 'Pousadas', 'Resorts', 'Pontos Turísticos', 'Pacotes'],
    modes: []
  },
  social: { 
    label: 'Pessoas & Comunidades', 
    icon: Users,
    categories: ['Amigos', 'Grupos', 'Páginas', 'Influenciadores'],
    modes: []
  }
};

// Mapeamento de Estilos por Categoria de Evento
const EVENT_STYLES: Record<string, { label: string, options: string[], icon: React.ElementType }> = {
  'Shows': {
    label: 'Estilo Musical',
    icon: Music,
    options: ['Rock', 'Pop', 'Sertanejo', 'Eletrônica', 'MPB', 'Funk', 'Pagode', 'Jazz/Blues', 'Indie']
  },
  'Teatro': {
    label: 'Gênero Teatral',
    icon: Theater,
    options: ['Comédia', 'Drama', 'Musical', 'Monólogo', 'Improviso', 'Tragédia']
  },
  'Workshops': {
    label: 'Área de Interesse',
    icon: Briefcase,
    options: ['Tecnologia', 'Marketing', 'Artes', 'Gastronomia', 'Bem-estar', 'Negócios', 'Fotografia']
  },
  'Esportes': {
    label: 'Modalidade',
    icon: Calendar,
    options: ['Futebol', 'Corrida', 'Vôlei', 'Basquete', 'Lutas', 'Tênis', 'Yoga']
  },
  'Infantil': {
    label: 'Tipo de Atração',
    icon: Users,
    options: ['Teatro', 'Parques', 'Oficinas', 'Musicais', 'Circo']
  },
  'Stand-up': {
    label: 'Formato',
    icon: MessageCircle,
    options: ['Solo', 'Grupo', 'Open Mic', 'Roast']
  }
};

type SearchTypeKey = keyof typeof SEARCH_TYPES;

export function LeftSidebar() {
  const [activeType, setActiveType] = useState<SearchTypeKey>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('Todas');
  const [distance, setDistance] = useState(5);

  // Reset category when type changes
  useEffect(() => {
    setSelectedCategory('Todas');
  }, [activeType]);

  const currentConfig = SEARCH_TYPES[activeType];
  const showDistance = activeType !== 'social'; // Não faz sentido distância para busca de amigos global
  const showModes = currentConfig.modes && currentConfig.modes.length > 0;
  
  // Lógica para estilos dinâmicos de eventos
  const currentStyleConfig = activeType === 'events' && selectedCategory !== 'Todas' 
    ? EVENT_STYLES[selectedCategory] 
    : null;

  return (
    <div className="w-full max-w-xs space-y-6">
      {/* Menu de Navegação Rápida */}
      <Card className="border-none shadow-sm">
        <CardContent className="p-2 space-y-1">
             <Link to="/profile" className="flex items-center gap-3 p-3 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors font-medium text-gray-700 hover:text-redeOrange group">
                <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 group-hover:bg-redeOrange/10 group-hover:text-redeOrange transition-colors">
                    <Users size={18} /> 
                </div>
                Meu Perfil
             </Link>
             <Link to="/social" className="flex items-center gap-3 p-3 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors font-medium text-gray-700 hover:text-redeOrange group">
                <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 group-hover:bg-redeOrange/10 group-hover:text-redeOrange transition-colors">
                    <MessageCircle size={18} /> 
                </div>
                Mensagens
             </Link>
             <Link to="/my-activity" className="flex items-center gap-3 p-3 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors font-medium text-gray-700 hover:text-redeOrange group">
                <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 group-hover:bg-redeOrange/10 group-hover:text-redeOrange transition-colors">
                    <Bookmark size={18} /> 
                </div>
                Salvos & Atividade
             </Link>
        </CardContent>
      </Card>

      {/* Widget de Busca Inteligente */}
      <Card className="sticky top-24 border-redeOrange/20 shadow-md overflow-hidden">
        <CardHeader className="pb-4 bg-gradient-to-r from-redeOffWhite to-white border-b border-gray-100">
          <CardTitle className="text-base flex items-center gap-2 text-gray-900">
            <Filter className="h-4 w-4 text-redeOrange" /> 
            Filtro Inteligente
          </CardTitle>
        </CardHeader>
        
        <CardContent className="space-y-5 pt-5">
          
          {/* 1. O que você procura? (Contexto Principal) */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">O que você procura?</label>
            <div className="relative">
                <div className="absolute left-3 top-2.5 pointer-events-none text-redeOrange">
                    <currentConfig.icon size={16} />
                </div>
                <select 
                    value={activeType}
                    onChange={(e) => setActiveType(e.target.value as SearchTypeKey)}
                    className="w-full h-10 pl-9 rounded-lg border border-input bg-background px-3 py-2 text-sm font-medium shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-redeOrange/20 transition-all cursor-pointer hover:bg-gray-50"
                >
                    {Object.entries(SEARCH_TYPES).map(([key, config]) => (
                        <option key={key} value={key}>{config.label}</option>
                    ))}
                </select>
            </div>
          </div>

          {/* 2. Palavra-chave */}
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
            <Input 
                placeholder={
                    activeType === 'food' ? "Ex: Sushi, Hambúrguer..." :
                    activeType === 'events' ? "Ex: Show do Alok..." :
                    activeType === 'travel' ? "Ex: Hotel em Paris..." :
                    "Pesquisar..."
                } 
                className="pl-9 bg-white" 
            />
          </div>

          <div className="grid grid-cols-1 gap-4">
            
            {/* 3. Categoria Específica (Dinâmica) */}
            <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Especialidade / Categoria</label>
                <select 
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full h-10 rounded-lg border border-input bg-background px-3 py-2 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-redeOrange/20 cursor-pointer"
                >
                    <option value="Todas">Todas</option>
                    {currentConfig.categories.map((cat) => (
                        <option key={cat} value={cat}>{cat}</option>
                    ))}
                </select>
            </div>

            {/* 3.5 Estilos Dinâmicos (Aparece apenas para Eventos com Categoria selecionada) */}
            {currentStyleConfig && (
                <div className="space-y-1.5 bg-redeOrange/5 p-3 rounded-lg border border-redeOrange/10 animate-in fade-in slide-in-from-top-2">
                    <label className="text-[10px] font-bold text-redeOrange uppercase tracking-wider flex items-center gap-1">
                        <currentStyleConfig.icon size={12} /> {currentStyleConfig.label}
                    </label>
                    <div className="flex flex-wrap gap-2">
                        {currentStyleConfig.options.map((style, idx) => (
                            <label key={idx} className="flex items-center gap-1.5 cursor-pointer bg-white px-2 py-1 rounded border border-gray-200 hover:border-redeOrange hover:text-redeOrange transition-colors">
                                <input type="checkbox" className="accent-redeOrange w-3 h-3" />
                                <span className="text-xs font-medium">{style}</span>
                            </label>
                        ))}
                    </div>
                </div>
            )}

            {/* 4. Modo de Serviço (Condicional: Só aparece se relevante) */}
            {showModes && (
                <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Modo de Serviço</label>
                    <div className="flex flex-wrap gap-2">
                        {currentConfig.modes.map((mode, idx) => (
                            <label key={mode} className="flex items-center gap-2 cursor-pointer bg-gray-50 px-3 py-1.5 rounded-md border border-gray-100 hover:border-redeOrange/50 hover:bg-redeOrange/5 transition-all">
                                <input type="radio" name="mode" defaultChecked={idx === 0} className="accent-redeOrange w-3 h-3" />
                                <span className="text-xs font-medium text-gray-700">{mode}</span>
                            </label>
                        ))}
                    </div>
                </div>
            )}
          </div>

          {/* 5. Localização e Distância (Condicional) */}
          {showDistance && (
              <>
                <div className="space-y-1.5 pt-2 border-t border-gray-100">
                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Onde?</label>
                    <div className="relative">
                        <MapPin className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                        <Input placeholder="Bairro ou Cidade atual" className="pl-9 bg-white" />
                    </div>
                </div>

                <div className="space-y-3">
                    <div className="flex justify-between text-xs items-end">
                        <span className="font-bold text-gray-500">Raio de busca</span>
                        <span className="font-bold text-redeOrange bg-redeOrange/10 px-2 py-0.5 rounded text-[10px]">{distance} km</span>
                    </div>
                    <input 
                        type="range" 
                        min="1" 
                        max="50" 
                        value={distance} 
                        onChange={(e) => setDistance(parseInt(e.target.value))}
                        className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-redeOrange"
                    />
                    <div className="flex justify-between text-[10px] text-gray-400">
                        <span>Perto</span>
                        <span>Longe</span>
                    </div>
                </div>
              </>
          )}

          <Button className="w-full bg-redeOrange hover:bg-redeOrange-dark font-bold shadow-lg shadow-redeOrange/20 mt-2 h-11 text-base">
            Buscar Agora
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
