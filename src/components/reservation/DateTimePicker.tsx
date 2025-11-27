import { useState } from 'react';
import { Calendar, Clock } from 'lucide-react';
import {
    format,
    addDays,
    startOfMonth,
    endOfMonth,
    eachDayOfInterval,
    isSameMonth,
    isSameDay,
    isBefore,
    isToday
} from 'date-fns';
import { ptBR } from 'date-fns/locale';

interface DateTimePickerProps {
    selectedDate: Date | null;
    selectedTime: string | null;
    onDateChange: (date: Date) => void;
    onTimeChange: (time: string) => void;
    availableSlots?: string[];
}

// Horários disponíveis padrão (slots de 30min)
const DEFAULT_TIME_SLOTS = [
    '11:00', '11:30', '12:00', '12:30',
    '13:00', '13:30', '14:00', '14:30',
    '19:00', '19:30', '20:00', '20:30',
    '21:00', '21:30', '22:00', '22:30'
];

export default function DateTimePicker({
    selectedDate,
    selectedTime,
    onDateChange,
    onTimeChange,
    availableSlots = DEFAULT_TIME_SLOTS
}: DateTimePickerProps) {
    const [currentMonth, setCurrentMonth] = useState(new Date());

    const today = new Date();
    const monthStart = startOfMonth(currentMonth);
    const monthEnd = endOfMonth(currentMonth);
    const daysInMonth = eachDayOfInterval({ start: monthStart, end: monthEnd });

    // Adicionar dias do mês anterior para preencher a primeira semana
    const firstDayOfMonth = monthStart.getDay();
    const previousMonthDays = [];
    for (let i = firstDayOfMonth - 1; i >= 0; i--) {
        previousMonthDays.push(addDays(monthStart, -i - 1));
    }

    // Adicionar dias do próximo mês para preencher a última semana
    const lastDayOfMonth = monthEnd.getDay();
    const nextMonthDays = [];
    for (let i = 1; i <= 6 - lastDayOfMonth; i++) {
        nextMonthDays.push(addDays(monthEnd, i));
    }

    const allDays = [...previousMonthDays, ...daysInMonth, ...nextMonthDays];

    const isPastDate = (date: Date) => {
        return isBefore(date, today) && !isToday(date);
    };

    const handlePrevMonth = () => {
        setCurrentMonth(addDays(monthStart, -1));
    };

    const handleNextMonth = () => {
        setCurrentMonth(addDays(monthEnd, 1));
    };

    const handleDateClick = (date: Date) => {
        if (!isPastDate(date) && isSameMonth(date, currentMonth)) {
            onDateChange(date);
        }
    };

    return (
        <div className="space-y-6">
            {/* Calendário */}
            <div>
                <div className="flex items-center gap-2 mb-4">
                    <Calendar size={20} className="text-primary" />
                    <h3 className="font-semibold text-white">Selecione a Data</h3>
                </div>

                <div className="bg-surface border border-border rounded-xl p-4">
                    {/* Header do Calendário */}
                    <div className="flex items-center justify-between mb-4">
                        <button
                            type="button"
                            onClick={handlePrevMonth}
                            className="p-2 hover:bg-surfaceHighlight rounded-lg transition-colors"
                        >
                            <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                                <path d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" />
                            </svg>
                        </button>

                        <h4 className="font-semibold text-white capitalize">
                            {format(currentMonth, 'MMMM yyyy', { locale: ptBR })}
                        </h4>

                        <button
                            type="button"
                            onClick={handleNextMonth}
                            className="p-2 hover:bg-surfaceHighlight rounded-lg transition-colors"
                        >
                            <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                                <path d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" />
                            </svg>
                        </button>
                    </div>

                    {/* Dias da Semana */}
                    <div className="grid grid-cols-7 gap-1 mb-2">
                        {['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'].map((day) => (
                            <div key={day} className="text-center text-xs font-medium text-zinc-500 py-2">
                                {day}
                            </div>
                        ))}
                    </div>

                    {/* Grid de Dias */}
                    <div className="grid grid-cols-7 gap-1">
                        {allDays.map((date, index) => {
                            const isCurrentMonth = isSameMonth(date, currentMonth);
                            const isPast = isPastDate(date);
                            const isSelected = selectedDate && isSameDay(date, selectedDate);
                            const isTodayDate = isToday(date);

                            return (
                                <button
                                    key={index}
                                    type="button"
                                    onClick={() => handleDateClick(date)}
                                    disabled={isPast || !isCurrentMonth}
                                    className={`
                    aspect-square p-2 rounded-lg text-sm font-medium transition-all
                    ${isSelected
                                            ? 'bg-primary text-white'
                                            : isCurrentMonth && !isPast
                                                ? 'hover:bg-surfaceHighlight text-white'
                                                : 'text-zinc-600'
                                        }
                    ${isTodayDate && !isSelected ? 'ring-1 ring-primary' : ''}
                    ${isPast || !isCurrentMonth ? 'cursor-not-allowed' : 'cursor-pointer'}
                  `}
                                >
                                    {format(date, 'd')}
                                </button>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* Seletor de Horário */}
            {selectedDate && (
                <div>
                    <div className="flex items-center gap-2 mb-4">
                        <Clock size={20} className="text-primary" />
                        <h3 className="font-semibold text-white">Selecione o Horário</h3>
                    </div>

                    <div className="grid grid-cols-4 gap-2">
                        {availableSlots.map((slot) => (
                            <button
                                key={slot}
                                type="button"
                                onClick={() => onTimeChange(slot)}
                                className={`
                  py-3 px-4 rounded-lg text-sm font-medium transition-all
                  ${selectedTime === slot
                                        ? 'bg-primary text-white'
                                        : 'bg-surface border border-border hover:bg-surfaceHighlight text-zinc-300'
                                    }
                `}
                            >
                                {slot}
                            </button>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
