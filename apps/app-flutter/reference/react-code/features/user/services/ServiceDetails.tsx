import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
    ArrowLeft, Star, Clock, Calendar,
    X, ChevronLeft, ChevronRight, Check, MapPin
} from 'lucide-react';
import {
    format, addMonths, subMonths, startOfMonth, endOfMonth,
    startOfWeek, endOfWeek, eachDayOfInterval, isSameDay, isToday,
    isBefore, startOfDay, addDays
} from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '@contexts/CartContext';
import { cn } from '@lib/utils';
import ActionButtons from '@components/shared/ActionButtons';
import PartnerProfileModal from '@components/modals/PartnerProfileModal';
import MapComponent from '@components/shared/MapComponent';

const TIME_SLOTS = [
    '09:00', '09:30', '10:00', '11:00', '11:30',
    '13:00', '14:00', '14:30', '15:00', '16:30', '17:00', '18:00'
];

export default function ServiceDetails() {
    const { id } = useParams();

    const service = SERVICES.find(s => s.id === id) || SERVICES[0];
    const { addToCart } = useCart();

    // Estados do Modal de Agendamento
    const [selectedServiceItem, setSelectedServiceItem] = useState<{ name: string, price: string, time: string } | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    // Estado Modal Parceiro
    const [isPartnerModalOpen, setIsPartnerModalOpen] = useState(false);

    // Estados do Calendário e Horário
    const [currentMonth, setCurrentMonth] = useState(new Date());
    const [selectedDate, setSelectedDate] = useState<Date>(addDays(new Date(), 1)); // Amanhã como default
    const [selectedTime, setSelectedTime] = useState<string | null>(null);

    const openBookingModal = (item: { name: string, price: string, time: string }) => {
        setSelectedServiceItem(item);
        setIsModalOpen(true);
        setSelectedTime(null); // Resetar horário ao abrir
    };

    const handleConfirmBooking = () => {
        if (!selectedServiceItem || !selectedDate || !selectedTime) return;

        const numericPrice = parseFloat(selectedServiceItem.price.replace('R$ ', '').replace(',', '.'));
        const formattedDate = format(selectedDate, "dd 'de' MMM", { locale: ptBR });

        addToCart({
            id: `service-${service.id}-${selectedServiceItem.name}-${Date.now()}`,
            name: `${selectedServiceItem.name} - ${service.name}`,
            price: numericPrice,
            image: service.image,
            type: 'service',
            storeName: service.name,
            details: `${formattedDate} às ${selectedTime} • ${selectedServiceItem.time} de duração`
        });

        setIsModalOpen(false);
    };

    // Lógica do Calendário (Mantida igual)
    const nextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));
    const prevMonth = () => setCurrentMonth(subMonths(currentMonth, 1));

    const monthStart = startOfMonth(currentMonth);
    const monthEnd = endOfMonth(monthStart);
    const startDate = startOfWeek(monthStart);
    const endDate = endOfWeek(monthEnd);

    const calendarDays = eachDayOfInterval({ start: startDate, end: endDate });

    return (
        <div className="pb-24 max-w-4xl mx-auto pt-6 px-4">
            <PartnerProfileModal
                isOpen={isPartnerModalOpen}
                onClose={() => setIsPartnerModalOpen(false)}
                partnerName={service.name}
            />

            {/* Header */}
            <div className="flex justify-between items-center mb-6">
                <Link to="/services" className="inline-flex items-center gap-2 text-zinc-400 hover:text-white transition-colors">
                    <ArrowLeft size={20} /> Voltar
                </Link>
                <div className="flex items-center gap-2">
                    <ActionButtons
                        item={{
                            id: service.id,
                            name: service.name,
                            image: service.image,
                            type: 'service'
                        }}
                        variant="solid"
                    />
                </div>
            </div>

            {/* Hero & Info */}
            <div className="glass rounded-2xl overflow-hidden border border-zinc-800 mb-8">
                <div className="h-48 md:h-64 relative">
                    <img src={service.image} alt={service.name} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                    <div className="absolute bottom-0 left-0 p-6">
                        {/* Nome Clicável */}
                        {/* Nome Clicável */}
                        <h1 className="text-3xl font-bold text-white mb-1">
                            {service.ownerId ? (
                                <Link
                                    to={`/profile/${service.ownerId}`}
                                    className="hover:text-primary transition-colors underline decoration-transparent hover:decoration-primary underline-offset-4"
                                >
                                    {service.name}
                                </Link>
                            ) : (
                                service.name
                            )}
                        </h1>
                        <p className="text-zinc-300 flex items-center gap-2">
                            <span className="bg-primary/20 text-primary px-2 py-0.5 rounded text-xs font-bold uppercase">{service.type}</span>
                            • {service.address}
                        </p>
                    </div>
                </div>

                <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="md:col-span-2 space-y-6">
                        {/* Stats */}
                        <div className="flex gap-4">
                            <div className="flex-1 bg-zinc-900/50 p-3 rounded-xl border border-zinc-800 flex items-center gap-3">
                                <Star className="text-yellow-500 fill-yellow-500" size={24} />
                                <div>
                                    <p className="font-bold text-lg">{service.rating}</p>
                                    <p className="text-xs text-zinc-500">Avaliação</p>
                                </div>
                            </div>
                            <div className="flex-1 bg-zinc-900/50 p-3 rounded-xl border border-zinc-800 flex items-center gap-3">
                                <Clock className="text-blue-500" size={24} />
                                <div>
                                    <p className="font-bold text-lg">{service.isOpen ? 'Aberto' : 'Fechado'}</p>
                                    <p className="text-xs text-zinc-500">Status</p>
                                </div>
                            </div>
                        </div>

                        {/* Services List */}
                        <div>
                            <h2 className="text-lg font-bold mb-4">Serviços Disponíveis</h2>
                            <div className="space-y-3">
                                {[
                                    { name: 'Serviço Básico', price: 'R$ 50,00', time: '30 min' },
                                    { name: 'Serviço Completo', price: 'R$ 120,00', time: '1h 30min' },
                                    { name: 'Premium Experience', price: 'R$ 250,00', time: '2h' },
                                ].map((item, i) => (
                                    <div
                                        key={i}
                                        onClick={() => openBookingModal(item)}
                                        className="flex justify-between items-center p-4 rounded-xl bg-zinc-900/30 hover:bg-zinc-900 border border-zinc-800/50 hover:border-primary/30 transition-all cursor-pointer group"
                                    >
                                        <div>
                                            <h3 className="font-medium text-zinc-200 group-hover:text-primary">{item.name}</h3>
                                            <p className="text-xs text-zinc-500">{item.time}</p>
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <span className="font-bold">{item.price}</span>
                                            <button className="bg-zinc-800 group-hover:bg-primary text-zinc-400 group-hover:text-white p-2 rounded-lg transition-colors">
                                                <Calendar size={18} />
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Sidebar Info */}
                    <div className="md:col-span-1 space-y-6">
                        <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-5 space-y-4">
                            <h3 className="font-bold text-zinc-200">Profissionais</h3>
                            <div className="space-y-3">
                                {[1, 2, 3].map((p) => (
                                    <div key={p} className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-zinc-800 overflow-hidden">
                                            <img src={`https://i.pravatar.cc/150?img=${p + 20}`} alt="Pro" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium">Profissional {p}</p>
                                            <p className="text-xs text-zinc-500">Especialista</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Mapa */}
                        <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-5 space-y-4">
                            <h3 className="font-bold text-zinc-200 flex items-center gap-2">
                                <MapPin size={18} className="text-primary" /> Localização
                            </h3>
                            {service.coordinates && (
                                <MapComponent
                                    lat={service.coordinates.lat}
                                    lng={service.coordinates.lng}
                                    popupText={service.name}
                                    className="h-48 rounded-lg"
                                />
                            )}
                            <p className="text-sm text-zinc-400">
                                {service.address}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* BOOKING MODAL (Mantido igual) */}
            <AnimatePresence>
                {isModalOpen && selectedServiceItem && (
                    <>
                        <motion.div
                            key="backdrop"
                            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                            onClick={() => setIsModalOpen(false)}
                            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[60]"
                        />
                        <div className="fixed inset-0 z-[70] flex items-end md:items-center justify-center p-0 md:p-4 pointer-events-none">
                            <motion.div
                                key="modal"
                                initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }}
                                transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                                className="w-full max-w-md bg-[#18181b] border-t md:border border-zinc-700 rounded-t-3xl md:rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] pointer-events-auto"
                            >
                                {/* Modal Header */}
                                <div className="p-5 border-b border-zinc-800 flex justify-between items-center bg-zinc-900/50">
                                    <div>
                                        <h3 className="font-bold text-lg text-white">Agendar Horário</h3>
                                        <p className="text-xs text-zinc-400">{selectedServiceItem.name} • {selectedServiceItem.time}</p>
                                    </div>
                                    <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-zinc-800 rounded-full text-zinc-400">
                                        <X size={20} />
                                    </button>
                                </div>

                                <div className="overflow-y-auto custom-scrollbar p-5 space-y-6">
                                    {/* Calendar Section */}
                                    <div className="space-y-4">
                                        <div className="flex items-center justify-between">
                                            <h4 className="font-semibold text-zinc-300 flex items-center gap-2">
                                                <Calendar size={16} className="text-primary" /> Selecione o Dia
                                            </h4>
                                            <div className="flex items-center gap-2 bg-zinc-900 rounded-lg p-1">
                                                <button onClick={prevMonth} className="p-1 hover:bg-zinc-800 rounded text-zinc-400"><ChevronLeft size={16} /></button>
                                                <span className="text-xs font-bold w-20 text-center">{format(currentMonth, 'MMMM yyyy', { locale: ptBR })}</span>
                                                <button onClick={nextMonth} className="p-1 hover:bg-zinc-800 rounded text-zinc-400"><ChevronRight size={16} /></button>
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-7 gap-1 text-center">
                                            {['D', 'S', 'T', 'Q', 'Q', 'S', 'S'].map((d, i) => (
                                                <span key={i} className="text-[10px] text-zinc-500 uppercase font-bold">{d}</span>
                                            ))}

                                            {calendarDays.map((day, i) => {
                                                const isSelected = isSameDay(day, selectedDate);
                                                const isPast = isBefore(day, startOfDay(new Date()));
                                                const isCurrentMonth = isSameDay(day, startOfMonth(currentMonth)) || (day >= startOfMonth(currentMonth) && day <= endOfMonth(currentMonth));

                                                return (
                                                    <button
                                                        key={i}
                                                        disabled={isPast}
                                                        onClick={() => setSelectedDate(day)}
                                                        className={cn(
                                                            "h-9 w-9 rounded-lg flex items-center justify-center text-sm transition-all relative",
                                                            !isCurrentMonth && "text-zinc-700",
                                                            isPast && "text-zinc-700 cursor-not-allowed line-through decoration-zinc-700",
                                                            !isPast && isCurrentMonth && !isSelected && "hover:bg-zinc-800 text-zinc-300",
                                                            isSelected && "bg-primary text-white font-bold shadow-lg shadow-primary/20"
                                                        )}
                                                    >
                                                        {format(day, 'd')}
                                                        {isToday(day) && !isSelected && <div className="absolute bottom-1 w-1 h-1 bg-primary rounded-full" />}
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    </div>

                                    <div className="h-px bg-zinc-800" />

                                    {/* Time Slots Section */}
                                    <div className="space-y-4">
                                        <h4 className="font-semibold text-zinc-300 flex items-center gap-2">
                                            <Clock size={16} className="text-primary" /> Horários Disponíveis
                                        </h4>
                                        <div className="grid grid-cols-4 gap-2">
                                            {TIME_SLOTS.map((time) => (
                                                <button
                                                    key={time}
                                                    onClick={() => setSelectedTime(time)}
                                                    className={cn(
                                                        "py-2 rounded-lg text-sm font-medium border transition-all",
                                                        selectedTime === time
                                                            ? "bg-primary border-primary text-white shadow-lg shadow-primary/20"
                                                            : "bg-zinc-900 border-zinc-800 text-zinc-400 hover:border-zinc-600 hover:text-white"
                                                    )}
                                                >
                                                    {time}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                {/* Footer Actions */}
                                <div className="p-5 border-t border-zinc-800 bg-zinc-900/50 mt-auto">
                                    <div className="flex justify-between items-center mb-4">
                                        <div className="text-sm text-zinc-400">Total a pagar</div>
                                        <div className="text-xl font-bold text-white">{selectedServiceItem.price}</div>
                                    </div>
                                    <button
                                        onClick={handleConfirmBooking}
                                        disabled={!selectedTime}
                                        className="w-full py-3.5 rounded-xl bg-primary hover:bg-primary/90 disabled:bg-zinc-800 disabled:text-zinc-500 disabled:cursor-not-allowed text-white font-bold transition-all flex items-center justify-center gap-2"
                                    >
                                        {selectedTime ? (
                                            <>Confirmar Agendamento <Check size={18} /></>
                                        ) : (
                                            "Selecione um horário"
                                        )}
                                    </button>
                                </div>
                            </motion.div>
                        </div>
                    </>
                )}
            </AnimatePresence>
        </div>
    );
}
