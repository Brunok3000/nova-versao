import React, { useState, useMemo } from 'react';
import { 
  Calendar as CalendarIcon, 
  List, 
  Search, 
  Filter, 
  Utensils, 
  Ticket, 
  Map, 
  Clock, 
  ChevronRight, 
  ShoppingBag,
  CalendarCheck
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { EVENTS, PLACES, RESTAURANTS } from '../data/mock';
import clsx from 'clsx';

// --- Mock Data Unification for Demo ---
// In a real app, this would come from your Supabase 'orders', 'reservations', 'tickets' tables
const ACTIVITIES = [
  {
    id: 'a1',
    type: 'delivery',
    title: 'Méqui - Av. Paulista',
    subtitle: '1x Big Mac, 1x Batata Média',
    date: new Date(2025, 9, 25, 19, 30), // Oct 25, 2025
    status: 'delivered',
    price: 32.90,
    image: RESTAURANTS[0].image
  },
  {
    id: 'a2',
    type: 'reservation',
    title: 'Coco Bambu',
    subtitle: 'Mesa para 4 pessoas',
    date: new Date(2025, 9, 28, 20, 0), // Oct 28, 2025
    status: 'confirmed',
    price: 0,
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80'
  },
  {
    id: 'a3',
    type: 'event',
    title: 'Festival de Verão 2025',
    subtitle: '2 Ingressos - Pista Premium',
    date: new Date(2025, 10, 15, 14, 0), // Nov 15, 2025
    status: 'upcoming',
    price: 300.00,
    image: EVENTS[0].image
  },
  {
    id: 'a4',
    type: 'travel',
    title: 'Copacabana Palace',
    subtitle: 'Reserva: 3 Noites (Suíte Master)',
    date: new Date(2025, 11, 20, 12, 0), // Dec 20, 2025
    status: 'upcoming',
    price: 4500.00,
    image: PLACES[0].image
  },
  {
    id: 'a5',
    type: 'delivery',
    title: 'Sushi House',
    subtitle: 'Combo Salmão 20 peças',
    date: new Date(2025, 9, 20, 12, 15), 
    status: 'delivered',
    price: 89.90,
    image: RESTAURANTS[1].image
  }
];

export default function MyActivity() {
  const navigate = useNavigate();
  const [viewMode, setViewMode] = useState<'list' | 'calendar'>('list');
  const [filterType, setFilterType] = useState<'all' | 'delivery' | 'reservation' | 'event' | 'travel'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDate, setSelectedDate] = useState<Date>(new Date(2025, 9, 1)); // Start viewing Oct 2025

  // --- Filter Logic ---
  const filteredActivities = useMemo(() => {
    return ACTIVITIES.filter(item => {
      const matchesType = filterType === 'all' || item.type === filterType;
      const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            item.subtitle.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesType && matchesSearch;
    }).sort((a, b) => b.date.getTime() - a.date.getTime()); // Newest first
  }, [filterType, searchQuery]);

  // --- Calendar Helpers ---
  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const days = new Date(year, month + 1, 0).getDate();
    const firstDay = new Date(year, month, 1).getDay();
    return { days, firstDay };
  };

  const { days, firstDay } = getDaysInMonth(selectedDate);
  const monthNames = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];

  const renderCalendar = () => {
    const daysArray = Array.from({ length: days }, (_, i) => i + 1);
    const emptySlots = Array.from({ length: firstDay }, (_, i) => i);

    return (
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-gray-900">
            {monthNames[selectedDate.getMonth()]} {selectedDate.getFullYear()}
          </h2>
          <div className="flex gap-2">
            <button onClick={() => setSelectedDate(new Date(selectedDate.getFullYear(), selectedDate.getMonth() - 1))} className="p-2 hover:bg-gray-100 rounded-full">←</button>
            <button onClick={() => setSelectedDate(new Date(selectedDate.getFullYear(), selectedDate.getMonth() + 1))} className="p-2 hover:bg-gray-100 rounded-full">→</button>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-2 mb-2 text-center text-xs font-bold text-gray-400 uppercase">
          <div>Dom</div><div>Seg</div><div>Ter</div><div>Qua</div><div>Qui</div><div>Sex</div><div>Sáb</div>
        </div>

        <div className="grid grid-cols-7 gap-2">
          {emptySlots.map(i => <div key={`empty-${i}`} className="h-24 bg-gray-50/50 rounded-xl"></div>)}
          
          {daysArray.map(day => {
            const currentDayDate = new Date(selectedDate.getFullYear(), selectedDate.getMonth(), day);
            const dayActivities = ACTIVITIES.filter(a => 
              a.date.getDate() === day && 
              a.date.getMonth() === selectedDate.getMonth() &&
              a.date.getFullYear() === selectedDate.getFullYear()
            );

            return (
              <div key={day} className={clsx(
                "h-24 border rounded-xl p-2 flex flex-col justify-between transition-colors hover:border-primary/50 cursor-pointer relative overflow-hidden",
                dayActivities.length > 0 ? "bg-white border-gray-200" : "bg-gray-50 border-transparent"
              )}>
                <span className={clsx("text-sm font-bold", dayActivities.length > 0 ? "text-gray-900" : "text-gray-400")}>{day}</span>
                
                <div className="flex flex-col gap-1">
                  {dayActivities.slice(0, 2).map((act, idx) => (
                    <div key={idx} className={clsx(
                      "text-[10px] px-1.5 py-0.5 rounded truncate font-medium",
                      act.type === 'delivery' && "bg-green-100 text-green-700",
                      act.type === 'event' && "bg-purple-100 text-purple-700",
                      act.type === 'reservation' && "bg-orange-100 text-orange-700",
                      act.type === 'travel' && "bg-blue-100 text-blue-700",
                    )}>
                      {act.title}
                    </div>
                  ))}
                  {dayActivities.length > 2 && (
                    <div className="text-[10px] text-gray-400 text-center">
                      +{dayActivities.length - 2} mais
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const getTypeIcon = (type: string) => {
    switch(type) {
        case 'delivery': return <Utensils size={16} />;
        case 'event': return <Ticket size={16} />;
        case 'travel': return <Map size={16} />;
        case 'reservation': return <CalendarCheck size={16} />;
        default: return <Clock size={16} />;
    }
  };

  const getStatusColor = (status: string) => {
      if (status === 'confirmed' || status === 'delivered') return 'bg-green-100 text-green-700';
      if (status === 'upcoming') return 'bg-blue-100 text-blue-700';
      return 'bg-gray-100 text-gray-600';
  };

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
            <div>
                <h1 className="text-3xl font-bold text-gray-900">Minha Atividade</h1>
                <p className="text-gray-600">Gerencie seus pedidos, reservas e ingressos em um só lugar.</p>
            </div>
            <div className="flex bg-white p-1 rounded-xl border border-gray-200 shadow-sm">
                <button 
                    onClick={() => setViewMode('list')}
                    className={clsx("px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors", viewMode === 'list' ? "bg-gray-900 text-white" : "text-gray-500 hover:bg-gray-50")}
                >
                    <List size={16} /> Lista
                </button>
                <button 
                    onClick={() => setViewMode('calendar')}
                    className={clsx("px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors", viewMode === 'calendar' ? "bg-gray-900 text-white" : "text-gray-500 hover:bg-gray-50")}
                >
                    <CalendarIcon size={16} /> Calendário
                </button>
            </div>
        </div>

        {/* Search & Filter Bar */}
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 mb-8">
            <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-grow relative">
                    <Search className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
                    <input 
                        type="text" 
                        placeholder="Pesquise por restaurante, evento, hotel..." 
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                    />
                </div>
                
                <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
                    {[
                        { id: 'all', label: 'Tudo', icon: Filter },
                        { id: 'delivery', label: 'Pedidos', icon: Utensils },
                        { id: 'reservation', label: 'Reservas', icon: CalendarCheck },
                        { id: 'event', label: 'Eventos', icon: Ticket },
                        { id: 'travel', label: 'Viagens', icon: Map },
                    ].map(type => (
                        <button
                            key={type.id}
                            onClick={() => setFilterType(type.id as any)}
                            className={clsx(
                                "px-4 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 whitespace-nowrap transition-colors border",
                                filterType === type.id 
                                    ? "bg-primary/10 text-primary border-primary/20" 
                                    : "bg-white text-gray-600 border-gray-200 hover:bg-gray-50"
                            )}
                        >
                            <type.icon size={16} /> {type.label}
                        </button>
                    ))}
                </div>
            </div>
        </div>

        {/* Content Area */}
        {viewMode === 'calendar' ? (
            renderCalendar()
        ) : (
            <div className="space-y-4">
                {filteredActivities.length > 0 ? (
                    filteredActivities.map(item => (
                        <div key={item.id} className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all flex flex-col md:flex-row gap-4 group cursor-pointer">
                            <div className="w-full md:w-24 h-32 md:h-24 rounded-xl overflow-hidden bg-gray-100 flex-shrink-0 relative">
                                <img src={item.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                <div className="absolute top-2 left-2 bg-white/90 backdrop-blur-sm p-1.5 rounded-lg shadow-sm">
                                    <div className="text-gray-900">
                                        {getTypeIcon(item.type)}
                                    </div>
                                </div>
                            </div>
                            
                            <div className="flex-grow flex flex-col justify-between">
                                <div>
                                    <div className="flex justify-between items-start mb-1">
                                        <h3 className="font-bold text-gray-900 text-lg group-hover:text-primary transition-colors">{item.title}</h3>
                                        <span className={clsx("px-2.5 py-1 rounded-lg text-xs font-bold uppercase tracking-wide", getStatusColor(item.status))}>
                                            {item.status === 'delivered' ? 'Entregue' : item.status === 'confirmed' ? 'Confirmado' : 'Agendado'}
                                        </span>
                                    </div>
                                    <p className="text-gray-600 text-sm mb-2">{item.subtitle}</p>
                                </div>
                                
                                <div className="flex items-center justify-between border-t border-gray-50 pt-3 mt-1">
                                    <div className="flex items-center gap-4 text-sm text-gray-500">
                                        <div className="flex items-center gap-1.5">
                                            <CalendarIcon size={14} />
                                            {item.date.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' })}
                                        </div>
                                        <div className="flex items-center gap-1.5">
                                            <Clock size={14} />
                                            {item.date.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
                                        </div>
                                    </div>
                                    <div className="font-bold text-gray-900">
                                        {item.price > 0 ? `R$ ${item.price.toFixed(2)}` : 'Reserva Grátis'}
                                    </div>
                                </div>
                            </div>
                            
                            <div className="hidden md:flex items-center justify-center px-2 text-gray-300 group-hover:text-primary transition-colors">
                                <ChevronRight size={24} />
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="text-center py-16 bg-white rounded-2xl border border-gray-100">
                        <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Search className="text-gray-300" size={32} />
                        </div>
                        <h3 className="text-lg font-bold text-gray-900">Nenhuma atividade encontrada</h3>
                        <p className="text-gray-500">Tente mudar os filtros ou faça uma nova busca.</p>
                    </div>
                )}
            </div>
        )}
      </div>
    </div>
  );
}
