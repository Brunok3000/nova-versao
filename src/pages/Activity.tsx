import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ShoppingBag, Calendar as CalendarIcon, CheckCircle, 
  Clock, Search, Filter, ChevronLeft, ChevronRight, MapPin, X,
  ListFilter, Trash2
} from 'lucide-react';
import { 
  format, addMonths, subMonths, startOfMonth, endOfMonth, 
  startOfWeek, endOfWeek, isSameMonth, isSameDay, addDays, 
  eachDayOfInterval, isToday 
} from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { cn } from '../lib/utils';

// --- MOCK DATA DINÂMICO ---
const today = new Date();
const tomorrow = addDays(today, 1);
const nextWeek = addDays(today, 7);

const ACTIVITIES = [
  {
    id: 1,
    type: 'delivery',
    title: 'Hokkaido Sushi',
    status: 'Entregue',
    date: today, 
    time: '19:30',
    price: 'R$ 89,90',
    items: '1x Combo Salmão, 1x Temaki',
    icon: ShoppingBag,
    color: 'text-orange-500',
    bg: 'bg-orange-500/10',
    location: 'Rua Augusta, 1500'
  },
  {
    id: 2,
    type: 'event',
    title: 'Neon Lights Festival',
    status: 'Confirmado',
    date: nextWeek,
    time: '20:00',
    price: 'R$ 180,00',
    items: '1x Ingresso Pista Premium',
    icon: CalendarIcon,
    color: 'text-purple-500',
    bg: 'bg-purple-500/10',
    location: 'Allianz Parque'
  },
  {
    id: 3,
    type: 'delivery',
    title: 'Burger & Co.',
    status: 'Entregue',
    date: subMonths(today, 1), 
    time: '20:15',
    price: 'R$ 45,50',
    items: '1x X-Bacon, 1x Batata Frita',
    icon: ShoppingBag,
    color: 'text-orange-500',
    bg: 'bg-orange-500/10',
    location: 'Shopping Center Norte'
  },
  {
    id: 4,
    type: 'service',
    title: 'Barbearia Vintage',
    status: 'Agendado',
    date: tomorrow,
    time: '14:00',
    price: 'R$ 60,00',
    items: 'Corte + Barba',
    icon: CheckCircle,
    color: 'text-blue-500',
    bg: 'bg-blue-500/10',
    location: 'Av. Paulista, 1000'
  }
];

export default function Activity() {
  // Estados do Calendário
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null); // Null = Mostrar Tudo

  // Estados de Filtro e Busca
  const [searchQuery, setSearchQuery] = useState('');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [filters, setFilters] = useState({
    type: 'all',   // all, delivery, event, service
    status: 'all'  // all, pending, completed
  });

  // Navegação do Mês
  const nextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));
  const prevMonth = () => setCurrentMonth(subMonths(currentMonth, 1));

  // Lógica de Seleção de Data (Toggle)
  const onDateClick = (day: Date) => {
    if (selectedDate && isSameDay(day, selectedDate)) {
      setSelectedDate(null); // Deselecionar se clicar na mesma data
    } else {
      setSelectedDate(day);
    }
  };

  // Geração do Grid do Calendário
  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(monthStart);
  const startDate = startOfWeek(monthStart);
  const endDate = endOfWeek(monthEnd);

  const calendarDays = eachDayOfInterval({
    start: startDate,
    end: endDate,
  });

  // --- LÓGICA DE FILTRAGEM PRINCIPAL ---
  const filteredActivities = ACTIVITIES.filter(act => {
    // 1. Filtro de Data (se houver data selecionada)
    if (selectedDate && !isSameDay(act.date, selectedDate)) return false;

    // 2. Filtro de Texto (Busca)
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      const matchesTitle = act.title.toLowerCase().includes(query);
      const matchesItems = act.items.toLowerCase().includes(query);
      if (!matchesTitle && !matchesItems) return false;
    }

    // 3. Filtro de Tipo
    if (filters.type !== 'all' && act.type !== filters.type) return false;

    // 4. Filtro de Status
    if (filters.status !== 'all') {
      const isCompleted = act.status === 'Entregue' || act.status === 'Concluído'; // Lógica simples para o mock
      if (filters.status === 'completed' && !isCompleted) return false;
      if (filters.status === 'pending' && isCompleted) return false;
    }

    return true;
  }).sort((a, b) => b.date.getTime() - a.date.getTime()); // Ordenar por mais recente

  // Verificar se um dia tem atividade (para mostrar a bolinha no calendário)
  const hasActivity = (day: Date) => {
    return ACTIVITIES.some(act => isSameDay(act.date, day));
  };

  const activeFilterCount = (filters.type !== 'all' ? 1 : 0) + (filters.status !== 'all' ? 1 : 0);

  const clearFilters = () => {
    setFilters({ type: 'all', status: 'all' });
    setIsFilterOpen(false);
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8 min-h-screen relative" onClick={() => setIsFilterOpen(false)}>
      
      {/* Header da Página */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold">Minhas Atividades</h1>
          <p className="text-zinc-400">Gerencie seus pedidos, reservas e ingressos.</p>
        </div>
        
        <div className="flex gap-2 w-full md:w-auto relative">
           <div className="relative flex-1 md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" size={16} />
            <input 
              type="text" 
              placeholder="Buscar no histórico..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-zinc-900 border border-zinc-700 rounded-xl py-2.5 pl-10 pr-4 text-sm focus:border-primary outline-none transition-colors"
            />
          </div>
          
          {/* Botão de Filtro com Dropdown */}
          <div className="relative" onClick={(e) => e.stopPropagation()}>
            <button 
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className={cn(
                "p-2.5 rounded-xl border transition-colors relative",
                isFilterOpen || activeFilterCount > 0 
                  ? "bg-primary/10 border-primary text-primary" 
                  : "bg-zinc-800 border-zinc-700 hover:bg-zinc-700 text-zinc-300"
              )}
            >
              <ListFilter size={18} />
              {activeFilterCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-primary text-white text-[10px] font-bold flex items-center justify-center rounded-full">
                  {activeFilterCount}
                </span>
              )}
            </button>

            {/* Dropdown Menu de Filtros */}
            <AnimatePresence>
              {isFilterOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute right-0 top-full mt-2 w-64 bg-[#18181b] border border-zinc-700 rounded-xl shadow-2xl z-50 p-4 space-y-4"
                >
                  <div>
                    <h4 className="text-xs font-bold text-zinc-500 uppercase mb-2">Tipo</h4>
                    <div className="space-y-1">
                      {[
                        { id: 'all', label: 'Todos' },
                        { id: 'delivery', label: 'Delivery' },
                        { id: 'event', label: 'Eventos' },
                        { id: 'service', label: 'Serviços' }
                      ].map((opt) => (
                        <button
                          key={opt.id}
                          onClick={() => setFilters(prev => ({ ...prev, type: opt.id }))}
                          className={cn(
                            "w-full text-left px-3 py-2 rounded-lg text-sm transition-colors flex justify-between items-center",
                            filters.type === opt.id ? "bg-zinc-800 text-white font-medium" : "text-zinc-400 hover:bg-zinc-900"
                          )}
                        >
                          {opt.label}
                          {filters.type === opt.id && <CheckCircle size={14} className="text-primary" />}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="h-px bg-zinc-800" />

                  <div>
                    <h4 className="text-xs font-bold text-zinc-500 uppercase mb-2">Status</h4>
                    <div className="space-y-1">
                       {[
                        { id: 'all', label: 'Todos' },
                        { id: 'pending', label: 'Agendado / Pendente' },
                        { id: 'completed', label: 'Concluído / Entregue' }
                      ].map((opt) => (
                        <button
                          key={opt.id}
                          onClick={() => setFilters(prev => ({ ...prev, status: opt.id }))}
                          className={cn(
                            "w-full text-left px-3 py-2 rounded-lg text-sm transition-colors flex justify-between items-center",
                            filters.status === opt.id ? "bg-zinc-800 text-white font-medium" : "text-zinc-400 hover:bg-zinc-900"
                          )}
                        >
                          {opt.label}
                          {filters.status === opt.id && <CheckCircle size={14} className="text-primary" />}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Botão Limpar Filtros */}
                  {activeFilterCount > 0 && (
                    <>
                      <div className="h-px bg-zinc-800" />
                      <button
                        onClick={clearFilters}
                        className="w-full flex items-center justify-center gap-2 py-2 text-xs font-bold text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg transition-colors"
                      >
                        <Trash2 size={14} /> Limpar Filtros
                      </button>
                    </>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Layout de Duas Colunas */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* COLUNA 1: Calendário */}
        <div className="lg:col-span-4 xl:col-span-4 space-y-6">
          <div className="glass rounded-2xl p-6 border border-border">
            
            {/* Calendar Header */}
            <div className="flex justify-between items-center mb-6">
              <h2 className="font-bold text-lg capitalize text-white">
                {format(currentMonth, 'MMMM yyyy', { locale: ptBR })}
              </h2>
              <div className="flex gap-1">
                <button onClick={prevMonth} className="p-2 hover:bg-zinc-800 rounded-lg text-zinc-400 hover:text-white transition-colors">
                  <ChevronLeft size={20} />
                </button>
                <button onClick={nextMonth} className="p-2 hover:bg-zinc-800 rounded-lg text-zinc-400 hover:text-white transition-colors">
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>

            {/* Week Days Header */}
            <div className="grid grid-cols-7 mb-2">
              {['D', 'S', 'T', 'Q', 'Q', 'S', 'S'].map((day, i) => (
                <div key={i} className="text-center text-xs font-medium text-zinc-500 py-2">
                  {day}
                </div>
              ))}
            </div>

            {/* Days Grid */}
            <div className="grid grid-cols-7 gap-1">
              {calendarDays.map((day, idx) => {
                const isSelected = selectedDate && isSameDay(day, selectedDate);
                const isCurrentMonth = isSameMonth(day, monthStart);
                const isTodayDate = isToday(day);
                const dayHasActivity = hasActivity(day);

                return (
                  <button
                    key={idx}
                    onClick={() => onDateClick(day)}
                    className={cn(
                      "relative h-10 w-10 mx-auto flex items-center justify-center rounded-xl text-sm transition-all duration-200",
                      !isCurrentMonth && "text-zinc-700",
                      isCurrentMonth && !isSelected && "text-zinc-300 hover:bg-zinc-800",
                      isSelected && "bg-primary text-white shadow-lg shadow-primary/20 font-bold",
                      isTodayDate && !isSelected && "text-primary font-bold border border-primary/30"
                    )}
                  >
                    {format(day, 'd')}
                    
                    {/* Activity Dot */}
                    {dayHasActivity && (
                      <div className={cn(
                        "absolute bottom-1.5 w-1 h-1 rounded-full transition-colors",
                        isSelected ? "bg-white" : "bg-primary"
                      )} />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
          
          {/* Botão para limpar filtro de data (se houver) */}
          <AnimatePresence>
            {selectedDate && (
                <motion.button
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    onClick={() => setSelectedDate(null)}
                    className="w-full py-2 text-sm text-zinc-400 hover:text-white flex items-center justify-center gap-2 bg-zinc-900/50 rounded-xl border border-zinc-800 hover:border-zinc-700 transition-all"
                >
                    <X size={14} /> Limpar filtro de data
                </motion.button>
            )}
          </AnimatePresence>

        </div>

        {/* COLUNA 2: Lista de Atividades */}
        <div className="lg:col-span-8 xl:col-span-8">
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold flex items-center gap-2">
                {selectedDate 
                  ? `Agenda de ${format(selectedDate, "d 'de' MMMM", { locale: ptBR })}` 
                  : "Todas as Atividades"
                }
                {selectedDate && isToday(selectedDate) && <span className="text-xs bg-primary/20 text-primary px-2 py-0.5 rounded-full">Hoje</span>}
              </h2>
              <span className="text-sm text-zinc-500">
                {filteredActivities.length} {filteredActivities.length === 1 ? 'item' : 'itens'}
              </span>
            </div>

            <div className="space-y-4">
              <AnimatePresence mode="popLayout">
                {filteredActivities.length > 0 ? (
                  filteredActivities.map((item) => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="glass p-5 rounded-2xl border border-border flex gap-5 items-start group hover:border-primary/30 transition-all"
                    >
                      {/* Icon Box */}
                      <div className={cn(
                        "w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg",
                        item.bg || "bg-zinc-900",
                        item.color
                      )}>
                        <item.icon size={24} />
                      </div>
                      
                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-1">
                          <div>
                            <h3 className="font-bold text-lg text-zinc-100 group-hover:text-primary transition-colors truncate">
                              {item.title}
                            </h3>
                            <p className="text-sm text-zinc-400">{item.items}</p>
                          </div>
                          <div className="flex items-center justify-between mt-2 md:mt-0 md:flex-col md:items-end">
                             <span className="text-base font-bold text-zinc-100 whitespace-nowrap">{item.price}</span>
                             <span className="text-xs text-zinc-500 md:hidden">{format(item.date, "dd/MM")}</span>
                          </div>
                        </div>
                        
                        <div className="flex flex-wrap items-center gap-4 mt-3 text-xs text-zinc-500">
                          <span className={cn(
                            "flex items-center gap-1.5 font-medium px-2 py-1 rounded-md bg-zinc-900/50 border border-zinc-800",
                            item.status === 'Confirmado' || item.status === 'Entregue' ? "text-emerald-500" : "text-blue-500"
                          )}>
                            <CheckCircle size={12} /> {item.status}
                          </span>
                          
                          {/* Data (Só mostra na lista se não estiver filtrando por data específica) */}
                          {!selectedDate && (
                             <span className="flex items-center gap-1.5 text-zinc-400">
                                <CalendarIcon size={14} /> {format(item.date, "dd 'de' MMM", { locale: ptBR })}
                             </span>
                          )}

                          <span className="flex items-center gap-1.5">
                            <Clock size={14} /> {item.time}
                          </span>
                          {item.location && (
                             <span className="flex items-center gap-1.5">
                                <MapPin size={14} /> {item.location}
                             </span>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  ))
                ) : (
                  <motion.div 
                    initial={{ opacity: 0 }} 
                    animate={{ opacity: 1 }}
                    className="flex flex-col items-center justify-center py-20 text-center glass rounded-2xl border border-border border-dashed"
                  >
                    <div className="w-16 h-16 bg-zinc-900 rounded-full flex items-center justify-center mb-4 text-zinc-600">
                        <Filter size={32} />
                    </div>
                    <h3 className="text-lg font-medium text-zinc-300">Nenhuma atividade encontrada</h3>
                    <p className="text-zinc-500 max-w-xs mt-2">
                        {selectedDate 
                            ? "Não há nada agendado para este dia." 
                            : "Tente ajustar seus filtros ou busque por outro termo."}
                    </p>
                    {selectedDate && (
                        <button 
                            onClick={() => setSelectedDate(null)}
                            className="mt-4 text-primary text-sm font-bold hover:underline"
                        >
                            Ver todas as atividades
                        </button>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
