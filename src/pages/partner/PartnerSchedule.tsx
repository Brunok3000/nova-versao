import React, { useState } from 'react';
import { Calendar as CalendarIcon, Clock, ChevronLeft, ChevronRight, Lock, Unlock, Info } from 'lucide-react';
import { format, addMonths, subMonths, startOfMonth, endOfMonth, startOfWeek, endOfWeek, eachDayOfInterval, isSameDay, isToday, isBefore, startOfDay } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { motion, AnimatePresence } from 'framer-motion';
import { usePartner } from '../../context/PartnerContext';
import { cn } from '../../lib/utils';

const TIME_SLOTS = [
  '08:00', '09:00', '10:00', '11:00', '12:00', 
  '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00'
];

export default function PartnerSchedule() {
  const { toggleDayBlock, toggleSlotBlock, isDateBlocked, isSlotBlocked } = usePartner();
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());

  const nextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));
  const prevMonth = () => setCurrentMonth(subMonths(currentMonth, 1));

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(monthStart);
  const startDate = startOfWeek(monthStart);
  const endDate = endOfWeek(monthEnd);
  const calendarDays = eachDayOfInterval({ start: startDate, end: endDate });

  const selectedDateStr = format(selectedDate, 'yyyy-MM-dd');
  const isDayBlocked = isDateBlocked(selectedDateStr);

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-8 min-h-screen pb-24">
      <div>
        <h1 className="text-3xl font-bold">Agenda & Disponibilidade</h1>
        <p className="text-zinc-400">Gerencie seus dias e horários de atendimento.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* COLUNA 1: Calendário */}
        <div className="lg:col-span-5">
          <div className="glass p-6 rounded-2xl border border-zinc-800">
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

            <div className="grid grid-cols-7 mb-2">
              {['D', 'S', 'T', 'Q', 'Q', 'S', 'S'].map((day, i) => (
                <div key={i} className="text-center text-xs font-medium text-zinc-500 py-2">
                  {day}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-1">
              {calendarDays.map((day, idx) => {
                const dateStr = format(day, 'yyyy-MM-dd');
                const isSelected = isSameDay(day, selectedDate);
                const isCurrentMonth = format(day, 'MM') === format(currentMonth, 'MM');
                const isBlocked = isDateBlocked(dateStr);
                const isPast = isBefore(day, startOfDay(new Date()));

                return (
                  <button
                    key={idx}
                    onClick={() => setSelectedDate(day)}
                    disabled={isPast}
                    className={cn(
                      "relative h-10 w-full flex items-center justify-center rounded-xl text-sm transition-all duration-200",
                      !isCurrentMonth && "text-zinc-700",
                      isPast && "text-zinc-800 cursor-not-allowed line-through decoration-zinc-700",
                      !isPast && isCurrentMonth && !isSelected && !isBlocked && "text-zinc-300 hover:bg-zinc-800",
                      isSelected && "bg-primary text-white font-bold shadow-lg shadow-primary/20 z-10",
                      !isSelected && isBlocked && !isPast && "bg-red-500/10 text-red-500 border border-red-500/20"
                    )}
                  >
                    {format(day, 'd')}
                    {isBlocked && !isSelected && !isPast && (
                        <div className="absolute top-0.5 right-0.5 w-1.5 h-1.5 bg-red-500 rounded-full" />
                    )}
                  </button>
                );
              })}
            </div>
            
            <div className="mt-6 flex items-center justify-center gap-4 text-xs text-zinc-500">
                <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-primary" /> Selecionado</div>
                <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-red-500" /> Bloqueado</div>
                <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-zinc-600" /> Disponível</div>
            </div>
          </div>
        </div>

        {/* COLUNA 2: Gestão do Dia */}
        <div className="lg:col-span-7">
            <div className="glass p-6 rounded-2xl border border-zinc-800 h-full flex flex-col">
                <div className="flex justify-between items-center mb-6 pb-6 border-b border-zinc-800">
                    <div>
                        <h2 className="text-xl font-bold flex items-center gap-2">
                            <CalendarIcon className="text-primary" size={24} />
                            {format(selectedDate, "d 'de' MMMM", { locale: ptBR })}
                        </h2>
                        <p className="text-sm text-zinc-400 mt-1">
                            {isDayBlocked ? 'Dia fechado para agendamentos.' : 'Gerencie os horários disponíveis.'}
                        </p>
                    </div>
                    <button 
                        onClick={() => toggleDayBlock(selectedDateStr)}
                        className={cn(
                            "px-4 py-2 rounded-xl font-bold flex items-center gap-2 transition-colors",
                            isDayBlocked 
                                ? "bg-zinc-800 text-white hover:bg-zinc-700" 
                                : "bg-red-500/10 text-red-500 hover:bg-red-500/20 border border-red-500/20"
                        )}
                    >
                        {isDayBlocked ? <Unlock size={18} /> : <Lock size={18} />}
                        {isDayBlocked ? 'Abrir Dia' : 'Fechar Dia'}
                    </button>
                </div>

                <AnimatePresence mode="wait">
                    {isDayBlocked ? (
                        <motion.div 
                            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                            className="flex-1 flex flex-col items-center justify-center text-center py-10"
                        >
                            <div className="w-20 h-20 bg-red-500/10 rounded-full flex items-center justify-center mb-4 text-red-500">
                                <Lock size={32} />
                            </div>
                            <h3 className="text-lg font-bold text-white">Dia Bloqueado</h3>
                            <p className="text-zinc-500 max-w-xs mt-2">
                                Clientes não poderão fazer agendamentos ou reservas para esta data.
                            </p>
                        </motion.div>
                    ) : (
                        <motion.div 
                            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                            className="space-y-6"
                        >
                            <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-4 flex gap-3 items-start">
                                <Info className="text-blue-500 flex-shrink-0 mt-0.5" size={18} />
                                <p className="text-sm text-blue-200">
                                    Clique nos horários abaixo para bloquear ou desbloquear slots específicos. Horários bloqueados não aparecerão para os clientes.
                                </p>
                            </div>

                            <div>
                                <h3 className="font-bold text-zinc-300 mb-3 flex items-center gap-2">
                                    <Clock size={16} /> Horários
                                </h3>
                                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3">
                                    {TIME_SLOTS.map((time) => {
                                        const isBlocked = isSlotBlocked(selectedDateStr, time);
                                        return (
                                            <button
                                                key={time}
                                                onClick={() => toggleSlotBlock(selectedDateStr, time)}
                                                className={cn(
                                                    "py-2 px-1 rounded-lg text-sm font-medium transition-all border",
                                                    isBlocked 
                                                        ? "bg-red-500/10 border-red-500/30 text-red-500 hover:bg-red-500/20 decoration-red-500/50 line-through" 
                                                        : "bg-zinc-900 border-zinc-700 text-zinc-300 hover:border-primary hover:text-white"
                                                )}
                                            >
                                                {time}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
      </div>
    </div>
  );
}
