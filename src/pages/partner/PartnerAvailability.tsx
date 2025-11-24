import React, { useState, useMemo } from 'react';
import { usePartner } from '../../context/PartnerContext';
import { Calendar as CalendarIcon, Clock, X, Check } from 'lucide-react';
import { cn } from '../../lib/utils';

const generateTimeSlots = (interval: number = 30) => {
  const slots = [];
  for (let h = 0; h < 24; h++) {
    for (let m = 0; m < 60; m += interval) {
      const hour = h.toString().padStart(2, '0');
      const minute = m.toString().padStart(2, '0');
      slots.push(`${hour}:${minute}`);
    }
  }
  return slots;
};

const timeSlots = generateTimeSlots();

export default function PartnerAvailability() {
  const { availability, toggleDayBlock, toggleSlotBlock, isDateBlocked, isSlotBlocked } = usePartner();
  const [selectedDate, setSelectedDate] = useState<string>(new Date().toISOString().split('T')[0]); // YYYY-MM-DD

  const currentMonth = useMemo(() => {
    const date = new Date(selectedDate);
    return date.toLocaleString('pt-BR', { month: 'long', year: 'numeric' });
  }, [selectedDate]);

  const daysInMonth = useMemo(() => {
    const date = new Date(selectedDate);
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const days = [];
    for (let i = 1; i <= lastDay.getDate(); i++) {
      days.push(new Date(year, month, i).toISOString().split('T')[0]);
    }
    return days;
  }, [selectedDate]);

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSelectedDate(e.target.value);
  };

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6 min-h-screen pb-24">
      <h1 className="text-3xl font-bold">Agenda e Disponibilidade</h1>
      <p className="text-zinc-400">Gerencie seus horários de funcionamento e bloqueie períodos indisponíveis.</p>

      <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-5 space-y-4">
        <h2 className="text-lg font-bold text-white flex items-center gap-2"><CalendarIcon size={20} /> Bloquear Dias</h2>
        <p className="text-zinc-400 text-sm">Selecione um dia para bloquear ou desbloquear o dia inteiro.</p>
        
        <div className="flex items-center gap-4">
          <input 
            type="date" 
            value={selectedDate}
            onChange={handleDateChange}
            className="bg-zinc-900 border border-zinc-700 rounded-xl p-3 text-sm focus:border-primary outline-none text-white"
          />
          <button
            onClick={() => toggleDayBlock(selectedDate)}
            className={cn(
              "px-4 py-2 rounded-xl font-bold flex items-center gap-2 transition-colors",
              isDateBlocked(selectedDate)
                ? "bg-red-500/20 text-red-500 hover:bg-red-500/30"
                : "bg-emerald-500/20 text-emerald-500 hover:bg-emerald-500/30"
            )}
          >
            {isDateBlocked(selectedDate) ? <X size={18} /> : <Check size={18} />}
            {isDateBlocked(selectedDate) ? 'Desbloquear Dia' : 'Bloquear Dia Inteiro'}
          </button>
        </div>

        <div className="mt-6">
          <h3 className="text-md font-bold text-zinc-300 mb-3 flex items-center gap-2"><Clock size={18} /> Bloquear Horários para {new Date(selectedDate).toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })}</h3>
          <p className="text-zinc-400 text-sm mb-4">Clique nos horários para bloquear ou desbloquear slots específicos.</p>
          <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10 gap-2 max-h-60 overflow-y-auto custom-scrollbar p-2 bg-zinc-900 border border-zinc-700 rounded-xl">
            {timeSlots.map(slot => (
              <button
                key={slot}
                onClick={() => toggleSlotBlock(selectedDate, slot)}
                disabled={isDateBlocked(selectedDate)} // Não permite bloquear slots se o dia inteiro estiver bloqueado
                className={cn(
                  "px-2 py-1 rounded-md text-xs font-medium transition-colors",
                  isSlotBlocked(selectedDate, slot)
                    ? "bg-red-600 text-white"
                    : "bg-zinc-800 text-zinc-300 hover:bg-zinc-700",
                  isDateBlocked(selectedDate) && "opacity-50 cursor-not-allowed"
                )}
              >
                {slot}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-5">
        <h2 className="text-lg font-bold text-white mb-4">Visão Geral da Disponibilidade</h2>
        <p className="text-zinc-400 text-sm mb-4">Visualize os dias e horários bloqueados.</p>
        
        {availability.length > 0 ? (
          <div className="space-y-3">
            {availability.map(block => (
              <div key={block.date} className="bg-zinc-900 border border-zinc-700 rounded-lg p-3">
                <p className="font-bold text-zinc-200">
                  {new Date(block.date).toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
                </p>
                {block.isFullDay ? (
                  <p className="text-red-400 text-sm flex items-center gap-1"><X size={14} /> Dia inteiro bloqueado</p>
                ) : (
                  block.blockedSlots.length > 0 ? (
                    <p className="text-yellow-400 text-sm flex items-center gap-1"><Clock size={14} /> Horários bloqueados: {block.blockedSlots.join(', ')}</p>
                  ) : (
                    <p className="text-emerald-400 text-sm flex items-center gap-1"><Check size={14} /> Dia disponível</p>
                  )
                )}
              </div>
            ))}
          </div>
        ) : (
          <p className="text-zinc-500 text-center">Nenhum bloqueio de agenda configurado.</p>
        )}
      </div>
    </div>
  );
}