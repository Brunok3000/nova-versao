import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
    MapPin, Star, ArrowLeft, Wifi, Coffee, Car, Utensils,
    Calendar, ShoppingCart, ChevronLeft, ChevronRight, X, User,
    Users, MessageSquare, AlertTriangle, Edit2
} from 'lucide-react';
import {
    format, addDays, differenceInDays, startOfMonth, endOfMonth,
    startOfWeek, endOfWeek, eachDayOfInterval, isSameDay, isBefore,
    startOfDay, addMonths, subMonths, isAfter
} from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '@contexts/CartContext';
import { formatCurrency, cn } from '@lib/utils';
import { RoomOption } from '@types';
import ActionButtons from '@components/shared/ActionButtons';
import PartnerProfileModal from '@components/modals/PartnerProfileModal';
import MapComponent from '@components/shared/MapComponent';

export default function TravelDetails() {
    const { id } = useParams();
    const place = PLACES.find(p => p.id === id) || PLACES[0];
    const { addToCart } = useCart();

    // Estados de Reserva - Datas
    const [checkIn, setCheckIn] = useState<Date>(addDays(new Date(), 1));
    const [checkOut, setCheckOut] = useState<Date>(addDays(new Date(), 4));
    const [nights, setNights] = useState(0);

    // Estados de Reserva - Hóspedes
    const [guests, setGuests] = useState({ adults: 2, children: 0 });

    // Estados dos Modais
    const [isCalendarOpen, setIsCalendarOpen] = useState(false);
    const [selectingField, setSelectingField] = useState<'checkin' | 'checkout'>('checkin');
    const [currentMonth, setCurrentMonth] = useState(new Date());

    // Novo Estado: Modal de Confirmação de Reserva
    const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
    const [selectedRoom, setSelectedRoom] = useState<RoomOption | null>(null);
    const [specialRequest, setSpecialRequest] = useState('');

    // Estado Modal Parceiro
    const [isPartnerModalOpen, setIsPartnerModalOpen] = useState(false);

    // Atualizar noites quando datas mudam
    useEffect(() => {
        const diff = differenceInDays(checkOut, checkIn);
        const validNights = diff > 0 ? diff : 0;
        setNights(validNights);
    }, [checkIn, checkOut]);

    // Passo 1: Selecionar o quarto e abrir o modal de revisão
    const handlePreBooking = (room: RoomOption) => {
        if (nights <= 0) {
            setIsCalendarOpen(true);
            return;
        }
        setSelectedRoom(room);
        setIsBookingModalOpen(true);
    };

    // Passo 2: Confirmar e enviar para o carrinho
    const handleConfirmBooking = () => {
        if (!selectedRoom) return;

        const totalPrice = selectedRoom.price * nights;


        const detailsParts = [
            `${format(checkIn, 'dd/MM')} a ${format(checkOut, 'dd/MM')} (${nights} noites)`,
            `${guests.adults} Adultos${guests.children > 0 ? `, ${guests.children} Crianças` : ''}`,
            selectedRoom.name
        ];

        if (specialRequest) {
            detailsParts.push(`Obs: ${specialRequest}`);
        }

        addToCart({
            id: `travel-${place.id}-${selectedRoom.id}-${Date.now()}`,
            name: `${place.name}`,
            price: totalPrice,
            image: selectedRoom.image,
            type: 'event', // Usando genericamente
            storeName: place.location,
            details: detailsParts.join(' • ')
        });

        setIsBookingModalOpen(false);
        setSpecialRequest('');
        setSelectedRoom(null);
    };

    // Lógica do Calendário (Mantida igual)
    const openCalendar = (field: 'checkin' | 'checkout') => {
        setSelectingField(field);
        setIsCalendarOpen(true);
        setCurrentMonth(field === 'checkin' ? checkIn : checkOut);
    };

    const handleDateSelect = (day: Date) => {
        if (selectingField === 'checkin') {
            setCheckIn(day);
            if (isAfter(day, checkOut) || isSameDay(day, checkOut)) {
                setCheckOut(addDays(day, 1));
            }
            setSelectingField('checkout');
        } else {
            if (isBefore(day, checkIn) || isSameDay(day, checkIn)) {
                setCheckIn(day);
                setCheckOut(addDays(day, 1));
                setSelectingField('checkout');
            } else {
                setCheckOut(day);
                setIsCalendarOpen(false);
            }
        }
    };

    const nextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));
    const prevMonth = () => setCurrentMonth(subMonths(currentMonth, 1));
    const calendarDays = eachDayOfInterval({
        start: startOfWeek(startOfMonth(currentMonth)),
        end: endOfWeek(endOfMonth(currentMonth))
    });

    const totalGuests = guests.adults + guests.children;
    const isOverCapacity = selectedRoom ? totalGuests > selectedRoom.capacity : false;

    return (
        <div className="pb-24 min-h-screen">
            <PartnerProfileModal
                isOpen={isPartnerModalOpen}
                onClose={() => setIsPartnerModalOpen(false)}
                partnerName={place.name}
            />

            {/* Hero Image */}
            <div className="h-[50vh] w-full relative">
                <img src={place.image} alt={place.name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />

                <div className="absolute top-0 left-0 right-0 p-6 flex justify-between items-center">
                    <Link to="/travel" className="p-2 bg-black/30 backdrop-blur rounded-full text-white hover:bg-black/50 transition-colors">
                        <ArrowLeft size={20} />
                    </Link>
                    <div className="flex gap-2">
                        <ActionButtons
                            item={{
                                id: place.id,
                                name: place.name,
                                image: place.image,
                                type: 'place'
                            }}
                        />
                    </div>
                </div>
            </div>

            <div className="px-6 -mt-20 relative z-10 max-w-6xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-8">
                    <div>
                        {/* Nome Clicável */}
                        {/* Nome Clicável */}
                        <h1 className="text-4xl font-bold text-white mb-2">
                            {place.ownerId ? (
                                <Link
                                    to={`/profile/${place.ownerId}`}
                                    className="hover:text-primary transition-colors underline decoration-transparent hover:decoration-primary underline-offset-4"
                                >
                                    {place.name}
                                </Link>
                            ) : (
                                place.name
                            )}
                        </h1>
                        <div className="flex items-center gap-2 text-zinc-300">
                            <MapPin size={18} className="text-primary" />
                            <span>{place.location}</span>
                        </div>
                    </div>
                    <div className="flex items-center gap-2 bg-zinc-900/80 backdrop-blur border border-zinc-800 px-4 py-2 rounded-xl">
                        <Star size={20} className="text-yellow-500 fill-yellow-500" />
                        <span className="font-bold text-lg">{place.rating}</span>
                        <span className="text-zinc-500 text-sm">(128 avaliações)</span>
                    </div>
                </div>

                {/* Resto do conteúdo (Mantido igual) */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Coluna Esquerda: Info e Comodidades */}
                    <div className="lg:col-span-2 space-y-8">
                        <section>
                            <h2 className="text-xl font-bold mb-3">Sobre</h2>
                            <p className="text-zinc-400 leading-relaxed">
                                {place.description || "Uma experiência única aguarda por você neste destino incrível."}
                            </p>
                        </section>

                        <section>
                            <h2 className="text-xl font-bold mb-4">Comodidades</h2>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                {[
                                    { icon: Wifi, label: 'Wi-Fi Grátis' },
                                    { icon: Coffee, label: 'Café da Manhã' },
                                    { icon: Car, label: 'Estacionamento' },
                                    { icon: Utensils, label: 'Restaurante' }
                                ].map((item, i) => (
                                    <div key={i} className="flex flex-col items-center justify-center p-4 rounded-xl bg-zinc-900/50 border border-zinc-800 gap-2">
                                        <item.icon className="text-primary" size={24} />
                                        <span className="text-sm text-zinc-300">{item.label}</span>
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* Lista de Quartos */}
                        <section>
                            <h2 className="text-xl font-bold mb-4">Acomodações Disponíveis</h2>
                            <div className="space-y-4">
                                {place.rooms?.map((room) => {
                                    const isCapacityOk = room.capacity >= totalGuests;

                                    return (
                                        <div key={room.id} className={cn(
                                            "glass rounded-2xl overflow-hidden border border-zinc-800 flex flex-col md:flex-row transition-all",
                                            !isCapacityOk && "opacity-60 grayscale-[0.5]"
                                        )}>
                                            <div className="md:w-1/3 h-48 md:h-auto relative">
                                                <img src={room.image} alt={room.name} className="w-full h-full object-cover" />
                                            </div>
                                            <div className="p-5 flex-1 flex flex-col justify-between">
                                                <div>
                                                    <div className="flex justify-between items-start mb-2">
                                                        <h3 className="text-lg font-bold">{room.name}</h3>
                                                        <div className={cn(
                                                            "flex items-center gap-1 text-xs px-2 py-1 rounded",
                                                            isCapacityOk ? "bg-zinc-800" : "bg-red-500/20 text-red-400"
                                                        )}>
                                                            <User size={12} />
                                                            <span>Até {room.capacity} pessoas</span>
                                                        </div>
                                                    </div>
                                                    <p className="text-sm text-zinc-400 mb-3">{room.description}</p>
                                                    <div className="flex flex-wrap gap-2 mb-4">
                                                        {room.amenities.map(am => (
                                                            <span key={am} className="text-[10px] bg-zinc-900 border border-zinc-700 px-2 py-0.5 rounded text-zinc-300">
                                                                {am}
                                                            </span>
                                                        ))}
                                                    </div>
                                                </div>

                                                <div className="flex items-center justify-between pt-4 border-t border-zinc-800">
                                                    <div>
                                                        <span className="text-2xl font-bold text-white">{formatCurrency(room.price)}</span>
                                                        <span className="text-xs text-zinc-500 ml-1">/ noite</span>
                                                        {nights > 0 && (
                                                            <p className="text-xs text-primary font-medium mt-0.5">
                                                                Total: {formatCurrency(room.price * nights)}
                                                            </p>
                                                        )}
                                                    </div>
                                                    <button
                                                        onClick={() => handlePreBooking(room)}
                                                        disabled={!isCapacityOk}
                                                        className={cn(
                                                            "px-6 py-2.5 rounded-xl font-bold text-sm transition-all shadow-lg",
                                                            isCapacityOk
                                                                ? "bg-primary hover:bg-primary/90 text-white shadow-primary/20 active:scale-95"
                                                                : "bg-zinc-800 text-zinc-500 cursor-not-allowed"
                                                        )}
                                                    >
                                                        {isCapacityOk ? "Reservar" : "Capacidade Excedida"}
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </section>
                    </div>

                    {/* Coluna Direita: Seletor de Datas e Hóspedes Sticky */}
                    <div className="lg:col-span-1 space-y-6">
                        <div className="sticky top-24 p-6 rounded-2xl glass border border-zinc-700 space-y-6">
                            <h3 className="font-bold text-lg">Sua Viagem</h3>

                            {/* Datas */}
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-zinc-500 uppercase">Datas</label>
                                <div className="grid grid-cols-2 gap-2">
                                    <div
                                        onClick={() => openCalendar('checkin')}
                                        className="bg-zinc-900 p-3 rounded-lg border border-zinc-800 cursor-pointer hover:border-primary/50 transition-all group"
                                    >
                                        <span className="text-xs text-zinc-500 block mb-1 group-hover:text-primary">Check-in</span>
                                        <div className="flex items-center gap-2 font-medium">
                                            <Calendar size={14} className="text-primary" /> {format(checkIn, 'dd/MM/yy')}
                                        </div>
                                    </div>
                                    <div
                                        onClick={() => openCalendar('checkout')}
                                        className="bg-zinc-900 p-3 rounded-lg border border-zinc-800 cursor-pointer hover:border-primary/50 transition-all group"
                                    >
                                        <span className="text-xs text-zinc-500 block mb-1 group-hover:text-primary">Check-out</span>
                                        <div className="flex items-center gap-2 font-medium">
                                            <Calendar size={14} className="text-primary" /> {format(checkOut, 'dd/MM/yy')}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Hóspedes */}
                            <div className="space-y-3">
                                <label className="text-xs font-bold text-zinc-500 uppercase">Hóspedes</label>

                                {/* Adultos */}
                                <div className="flex items-center justify-between bg-zinc-900/50 p-3 rounded-xl border border-zinc-800">
                                    <div className="flex items-center gap-2">
                                        <User size={16} className="text-zinc-400" />
                                        <span className="text-sm font-medium">Adultos</span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <button
                                            onClick={() => setGuests(prev => ({ ...prev, adults: Math.max(1, prev.adults - 1) }))}
                                            className="w-6 h-6 rounded bg-zinc-800 hover:bg-zinc-700 flex items-center justify-center text-zinc-400"
                                        >
                                            -
                                        </button>
                                        <span className="text-sm font-bold w-3 text-center">{guests.adults}</span>
                                        <button
                                            onClick={() => setGuests(prev => ({ ...prev, adults: Math.min(10, prev.adults + 1) }))}
                                            className="w-6 h-6 rounded bg-zinc-800 hover:bg-zinc-700 flex items-center justify-center text-white"
                                        >
                                            +
                                        </button>
                                    </div>
                                </div>

                                {/* Crianças */}
                                <div className="flex items-center justify-between bg-zinc-900/50 p-3 rounded-xl border border-zinc-800">
                                    <div className="flex items-center gap-2">
                                        <Users size={16} className="text-zinc-400" />
                                        <span className="text-sm font-medium">Crianças</span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <button
                                            onClick={() => setGuests(prev => ({ ...prev, children: Math.max(0, prev.children - 1) }))}
                                            className="w-6 h-6 rounded bg-zinc-800 hover:bg-zinc-700 flex items-center justify-center text-zinc-400"
                                        >
                                            -
                                        </button>
                                        <span className="text-sm font-bold w-3 text-center">{guests.children}</span>
                                        <button
                                            onClick={() => setGuests(prev => ({ ...prev, children: Math.min(5, prev.children + 1) }))}
                                            className="w-6 h-6 rounded bg-zinc-800 hover:bg-zinc-700 flex items-center justify-center text-white"
                                        >
                                            +
                                        </button>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-zinc-900/50 p-4 rounded-lg border border-zinc-800/50 text-center">
                                <span className="text-zinc-400 text-sm">Duração da estadia</span>
                                <p className="text-xl font-bold text-white">{nights} {nights === 1 ? 'noite' : 'noites'}</p>
                            </div>
                        </div>

                        {/* Mapa da Localização */}
                        <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-5 space-y-4">
                            <h3 className="font-bold text-zinc-200 flex items-center gap-2">
                                <MapPin size={18} className="text-primary" /> Localização
                            </h3>
                            {place.coordinates && (
                                <MapComponent
                                    lat={place.coordinates.lat}
                                    lng={place.coordinates.lng}
                                    popupText={place.name}
                                    className="h-48 rounded-lg"
                                />
                            )}
                            <p className="text-sm text-zinc-400">
                                {place.location}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* MODAL DE CALENDÁRIO (Mantido igual) */}
            <AnimatePresence>
                {isCalendarOpen && (
                    <>
                        <motion.div
                            key="backdrop-cal"
                            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                            onClick={() => setIsCalendarOpen(false)}
                            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[80]"
                        />
                        <div className="fixed inset-0 z-[90] flex items-center justify-center p-4 pointer-events-none">
                            <motion.div
                                key="modal-cal"
                                initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
                                className="w-full max-w-sm bg-[#18181b] border border-zinc-700 rounded-2xl shadow-2xl overflow-hidden pointer-events-auto"
                            >
                                <div className="p-4 border-b border-zinc-800 flex justify-between items-center">
                                    <div>
                                        <h3 className="font-bold text-white">Selecione as Datas</h3>
                                        <p className="text-xs text-primary font-medium">
                                            {selectingField === 'checkin' ? 'Data de entrada' : 'Data de saída'}
                                        </p>
                                    </div>
                                    <button onClick={() => setIsCalendarOpen(false)} className="p-2 hover:bg-zinc-800 rounded-full text-zinc-400">
                                        <X size={20} />
                                    </button>
                                </div>

                                <div className="p-4">
                                    <div className="flex items-center justify-between mb-4">
                                        <button onClick={prevMonth} className="p-1 hover:bg-zinc-800 rounded text-zinc-400"><ChevronLeft size={20} /></button>
                                        <span className="font-bold">{format(currentMonth, 'MMMM yyyy', { locale: ptBR })}</span>
                                        <button onClick={nextMonth} className="p-1 hover:bg-zinc-800 rounded text-zinc-400"><ChevronRight size={20} /></button>
                                    </div>

                                    <div className="grid grid-cols-7 gap-1 text-center mb-2">
                                        {['D', 'S', 'T', 'Q', 'Q', 'S', 'S'].map((d, i) => (
                                            <span key={i} className="text-xs text-zinc-500 font-bold">{d}</span>
                                        ))}
                                    </div>

                                    <div className="grid grid-cols-7 gap-1">
                                        {calendarDays.map((day, i) => {
                                            const isPast = isBefore(day, startOfDay(new Date()));
                                            const isCheckIn = isSameDay(day, checkIn);
                                            const isCheckOut = isSameDay(day, checkOut);
                                            const isInRange = isAfter(day, checkIn) && isBefore(day, checkOut);
                                            const isCurrentMonth = isSameDay(day, startOfMonth(currentMonth)) || (day >= startOfMonth(currentMonth) && day <= endOfMonth(currentMonth));

                                            return (
                                                <button
                                                    key={i}
                                                    disabled={isPast}
                                                    onClick={() => handleDateSelect(day)}
                                                    className={cn(
                                                        "h-10 w-full flex items-center justify-center text-sm transition-all relative rounded-lg",
                                                        !isCurrentMonth && "text-zinc-700",
                                                        isPast && "text-zinc-800 cursor-not-allowed",
                                                        !isPast && isCurrentMonth && !isCheckIn && !isCheckOut && !isInRange && "hover:bg-zinc-800 text-zinc-300",
                                                        (isCheckIn || isCheckOut) && "bg-primary text-white font-bold z-10",
                                                        isInRange && "bg-primary/20 text-primary rounded-none",
                                                        isCheckIn && isAfter(checkOut, checkIn) && "rounded-r-none",
                                                        isCheckOut && isAfter(checkOut, checkIn) && "rounded-l-none"
                                                    )}
                                                >
                                                    {format(day, 'd')}
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>

                                <div className="p-4 border-t border-zinc-800 bg-zinc-900/50 flex justify-end">
                                    <button
                                        onClick={() => setIsCalendarOpen(false)}
                                        className="px-6 py-2 bg-white text-black font-bold rounded-lg hover:bg-zinc-200 transition-colors"
                                    >
                                        Confirmar
                                    </button>
                                </div>
                            </motion.div>
                        </div>
                    </>
                )}
            </AnimatePresence>

            {/* MODAL DE CONFIRMAÇÃO DE RESERVA (Mantido igual) */}
            <AnimatePresence>
                {isBookingModalOpen && selectedRoom && (
                    <>
                        <motion.div
                            key="backdrop-book"
                            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                            onClick={() => setIsBookingModalOpen(false)}
                            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[60]"
                        />
                        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 pointer-events-none">
                            <motion.div
                                key="modal-book"
                                initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 50, opacity: 0 }}
                                className="w-full max-w-lg bg-[#18181b] border border-zinc-700 rounded-2xl shadow-2xl overflow-hidden pointer-events-auto flex flex-col max-h-[90vh]"
                            >
                                {/* Header */}
                                <div className="p-5 border-b border-zinc-800 flex justify-between items-center bg-zinc-900/50">
                                    <div>
                                        <h3 className="font-bold text-lg text-white">Revisar Reserva</h3>
                                        <p className="text-xs text-zinc-400">Confirme os detalhes antes de adicionar ao carrinho</p>
                                    </div>
                                    <button onClick={() => setIsBookingModalOpen(false)} className="p-2 hover:bg-zinc-800 rounded-full text-zinc-400">
                                        <X size={20} />
                                    </button>
                                </div>

                                <div className="p-6 overflow-y-auto custom-scrollbar space-y-6">
                                    {/* Resumo do Quarto */}
                                    <div className="flex gap-4 items-start">
                                        <div className="w-24 h-24 rounded-xl bg-zinc-800 overflow-hidden flex-shrink-0">
                                            <img src={selectedRoom.image} alt={selectedRoom.name} className="w-full h-full object-cover" />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-lg">{selectedRoom.name}</h4>
                                            <p className="text-sm text-zinc-400">{place.name}</p>
                                            <div className="flex flex-wrap gap-2 mt-2">
                                                {selectedRoom.amenities.slice(0, 2).map(am => (
                                                    <span key={am} className="text-[10px] bg-zinc-900 border border-zinc-700 px-2 py-0.5 rounded text-zinc-300">
                                                        {am}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>

                                    <div className="h-px bg-zinc-800" />

                                    {/* Detalhes da Estadia (COM EDIÇÃO) */}
                                    <div className="grid grid-cols-2 gap-4">
                                        <div
                                            onClick={() => openCalendar('checkin')}
                                            className="bg-zinc-900/50 p-3 rounded-xl border border-zinc-800 cursor-pointer hover:border-primary/50 hover:bg-zinc-900 transition-all group relative"
                                        >
                                            <Edit2 size={12} className="absolute top-3 right-3 text-zinc-600 group-hover:text-primary" />
                                            <span className="text-xs text-zinc-500 uppercase font-bold block mb-1">Check-in</span>
                                            <div className="font-medium flex items-center gap-2">
                                                <Calendar size={14} className="text-primary" />
                                                {format(checkIn, "dd 'de' MMM", { locale: ptBR })}
                                            </div>
                                            <span className="text-xs text-zinc-500 mt-1">A partir das 14:00</span>
                                        </div>
                                        <div
                                            onClick={() => openCalendar('checkout')}
                                            className="bg-zinc-900/50 p-3 rounded-xl border border-zinc-800 cursor-pointer hover:border-primary/50 hover:bg-zinc-900 transition-all group relative"
                                        >
                                            <Edit2 size={12} className="absolute top-3 right-3 text-zinc-600 group-hover:text-primary" />
                                            <span className="text-xs text-zinc-500 uppercase font-bold block mb-1">Check-out</span>
                                            <div className="font-medium flex items-center gap-2">
                                                <Calendar size={14} className="text-primary" />
                                                {format(checkOut, "dd 'de' MMM", { locale: ptBR })}
                                            </div>
                                            <span className="text-xs text-zinc-500 mt-1">Até as 12:00</span>
                                        </div>
                                    </div>

                                    {/* Hóspedes (COM EDIÇÃO) */}
                                    <div className="bg-zinc-900/50 p-4 rounded-xl border border-zinc-800">
                                        <div className="flex justify-between items-center mb-3">
                                            <span className="text-xs text-zinc-500 uppercase font-bold">Hóspedes</span>
                                            <div className="text-right text-xs">
                                                <span className={cn("font-bold", isOverCapacity ? "text-red-500" : "text-zinc-400")}>
                                                    Capacidade Máx: {selectedRoom.capacity}
                                                </span>
                                            </div>
                                        </div>

                                        <div className="space-y-3">
                                            {/* Adultos */}
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-2">
                                                    <User size={16} className="text-zinc-400" />
                                                    <span className="text-sm font-medium">Adultos</span>
                                                </div>
                                                <div className="flex items-center gap-3">
                                                    <button
                                                        onClick={() => setGuests(prev => ({ ...prev, adults: Math.max(1, prev.adults - 1) }))}
                                                        className="w-7 h-7 rounded bg-zinc-800 hover:bg-zinc-700 flex items-center justify-center text-zinc-400"
                                                    >
                                                        -
                                                    </button>
                                                    <span className="text-sm font-bold w-4 text-center">{guests.adults}</span>
                                                    <button
                                                        onClick={() => setGuests(prev => ({ ...prev, adults: Math.min(10, prev.adults + 1) }))}
                                                        className="w-7 h-7 rounded bg-zinc-800 hover:bg-zinc-700 flex items-center justify-center text-white"
                                                    >
                                                        +
                                                    </button>
                                                </div>
                                            </div>

                                            {/* Crianças */}
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-2">
                                                    <Users size={16} className="text-zinc-400" />
                                                    <span className="text-sm font-medium">Crianças</span>
                                                </div>
                                                <div className="flex items-center gap-3">
                                                    <button
                                                        onClick={() => setGuests(prev => ({ ...prev, children: Math.max(0, prev.children - 1) }))}
                                                        className="w-7 h-7 rounded bg-zinc-800 hover:bg-zinc-700 flex items-center justify-center text-zinc-400"
                                                    >
                                                        -
                                                    </button>
                                                    <span className="text-sm font-bold w-4 text-center">{guests.children}</span>
                                                    <button
                                                        onClick={() => setGuests(prev => ({ ...prev, children: Math.min(5, prev.children + 1) }))}
                                                        className="w-7 h-7 rounded bg-zinc-800 hover:bg-zinc-700 flex items-center justify-center text-white"
                                                    >
                                                        +
                                                    </button>
                                                </div>
                                            </div>
                                        </div>

                                        {isOverCapacity && (
                                            <div className="mt-3 p-2 bg-red-500/10 border border-red-500/20 rounded-lg flex items-center gap-2 text-xs text-red-400">
                                                <AlertTriangle size={14} />
                                                A quantidade de hóspedes excede a capacidade do quarto.
                                            </div>
                                        )}
                                    </div>

                                    {/* Solicitações Especiais */}
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-zinc-300 flex items-center gap-2">
                                            <MessageSquare size={16} /> Solicitações Especiais (Opcional)
                                        </label>
                                        <textarea
                                            value={specialRequest}
                                            onChange={(e) => setSpecialRequest(e.target.value)}
                                            placeholder="Ex: Berço extra, andar alto, check-in antecipado..."
                                            className="w-full bg-zinc-900 border border-zinc-700 rounded-xl p-3 text-sm focus:border-primary outline-none min-h-[80px] resize-none"
                                        />
                                    </div>

                                    {/* Resumo de Preço */}
                                    <div className="bg-zinc-900 p-4 rounded-xl space-y-2">
                                        <div className="flex justify-between text-sm text-zinc-400">
                                            <span>{formatCurrency(selectedRoom.price)} x {nights} noites</span>
                                            <span>{formatCurrency(selectedRoom.price * nights)}</span>
                                        </div>
                                        <div className="flex justify-between text-sm text-zinc-400">
                                            <span>Taxas de serviço</span>
                                            <span className="text-emerald-500">Incluso</span>
                                        </div>
                                        <div className="h-px bg-zinc-800 my-1" />
                                        <div className="flex justify-between items-center">
                                            <span className="font-bold text-white">Total</span>
                                            <span className="text-xl font-bold text-primary">{formatCurrency(selectedRoom.price * nights)}</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Footer Actions */}
                                <div className="p-5 border-t border-zinc-800 bg-zinc-900/50 mt-auto flex gap-3">
                                    <button
                                        onClick={() => setIsBookingModalOpen(false)}
                                        className="flex-1 py-3 rounded-xl font-bold text-zinc-400 hover:bg-zinc-800 transition-colors"
                                    >
                                        Cancelar
                                    </button>
                                    <button
                                        onClick={handleConfirmBooking}
                                        disabled={isOverCapacity}
                                        className={cn(
                                            "flex-[2] font-bold py-3 rounded-xl transition-all shadow-lg flex items-center justify-center gap-2",
                                            isOverCapacity
                                                ? "bg-zinc-800 text-zinc-500 cursor-not-allowed shadow-none"
                                                : "bg-primary hover:bg-primary/90 text-white shadow-primary/20"
                                        )}
                                    >
                                        <ShoppingCart size={18} />
                                        Adicionar ao Carrinho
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
