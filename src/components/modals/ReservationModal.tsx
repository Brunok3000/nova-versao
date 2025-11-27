import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, CheckCircle, Phone, User, MessageSquare } from 'lucide-react';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import GuestSelector from '../reservation/GuestSelector';
import DateTimePicker from '../reservation/DateTimePicker';

interface ReservationModalProps {
    isOpen: boolean;
    onClose: () => void;
    restaurantId: string;
    restaurantName: string;
}

interface FormData {
    name: string;
    phone: string;
    guests: number;
    date: Date | null;
    time: string | null;
    notes: string;
}

export default function ReservationModal({
    isOpen,
    onClose,
    restaurantId, // eslint-disable-line @typescript-eslint/no-unused-vars
    restaurantName
}: ReservationModalProps) {
    const [step, setStep] = useState<1 | 2>(1);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formData, setFormData] = useState<FormData>({
        name: '',
        phone: '',
        guests: 2,
        date: null,
        time: null,
        notes: ''
    });

    const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});

    const validateForm = (): boolean => {
        const newErrors: Partial<Record<keyof FormData, string>> = {};

        if (!formData.name.trim()) {
            newErrors.name = 'Nome é obrigatório';
        }

        if (!formData.phone.trim()) {
            newErrors.phone = 'Telefone é obrigatório';
        } else if (!/^\(\d{2}\)\s\d{4,5}-\d{4}$/.test(formData.phone)) {
            newErrors.phone = 'Telefone inválido. Use: (11) 98765-4321';
        }

        if (!formData.date) {
            newErrors.date = 'Selecione uma data';
        }

        if (!formData.time) {
            newErrors.time = 'Selecione um horário';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handlePhoneMask = (value: string) => {
        // Remove tudo que não é número
        const numbers = value.replace(/\D/g, '');

        // Aplica a máscara
        if (numbers.length <= 10) {
            return numbers.replace(/(\d{2})(\d{4})(\d{0,4})/, '($1) $2-$3');
        } else {
            return numbers.replace(/(\d{2})(\d{5})(\d{0,4})/, '($1) $2-$3');
        }
    };

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        setIsSubmitting(true);

        // Simular chamada de API
        await new Promise(resolve => setTimeout(resolve, 1500));

        setIsSubmitting(false);
        setStep(2);
    };

    const handleClose = () => {
        setStep(1);
        setFormData({
            name: '',
            phone: '',
            guests: 2,
            date: null,
            time: null,
            notes: ''
        });
        setErrors({});
        onClose();
    };

    const handleNewReservation = () => {
        setStep(1);
        setFormData({
            name: '',
            phone: '',
            guests: 2,
            date: null,
            time: null,
            notes: ''
        });
        setErrors({});
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={handleClose}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
                    />

                    {/* Modal */}
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            className="w-full max-w-2xl bg-background border border-border rounded-2xl shadow-2xl pointer-events-auto overflow-hidden"
                        >
                            {/* Header */}
                            <div className="bg-surface border-b border-border px-6 py-4 flex items-center justify-between">
                                <div>
                                    <h2 className="text-xl font-bold text-white">
                                        {step === 1 ? 'Reservar Mesa' : 'Reserva Confirmada!'}
                                    </h2>
                                    <p className="text-sm text-zinc-400 mt-1">{restaurantName}</p>
                                </div>
                                <button
                                    onClick={handleClose}
                                    className="p-2 hover:bg-surfaceHighlight rounded-lg transition-colors"
                                >
                                    <X size={20} />
                                </button>
                            </div>

                            {/* Content */}
                            <div className="p-6">
                                <AnimatePresence mode="wait">
                                    {step === 1 ? (
                                        <motion.form
                                            key="form"
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: 20 }}
                                            onSubmit={handleSubmit}
                                            className="space-y-6"
                                        >
                                            {/* Nome */}
                                            <div>
                                                <label className="block text-sm font-medium text-zinc-300 mb-2">
                                                    <User size={16} className="inline mr-2" />
                                                    Nome Completo *
                                                </label>
                                                <input
                                                    type="text"
                                                    value={formData.name}
                                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                                    className={`w-full bg-surface border ${errors.name ? 'border-red-500' : 'border-border'} rounded-lg px-4 py-3 text-white placeholder-zinc-500 focus:border-primary outline-none transition-colors`}
                                                    placeholder="Seu nome completo"
                                                />
                                                {errors.name && (
                                                    <p className="text-red-500 text-xs mt-1">{errors.name}</p>
                                                )}
                                            </div>

                                            {/* Telefone */}
                                            <div>
                                                <label className="block text-sm font-medium text-zinc-300 mb-2">
                                                    <Phone size={16} className="inline mr-2" />
                                                    Telefone *
                                                </label>
                                                <input
                                                    type="text"
                                                    value={formData.phone}
                                                    onChange={(e) => setFormData({ ...formData, phone: handlePhoneMask(e.target.value) })}
                                                    maxLength={15}
                                                    className={`w-full bg-surface border ${errors.phone ? 'border-red-500' : 'border-border'} rounded-lg px-4 py-3 text-white placeholder-zinc-500 focus:border-primary outline-none transition-colors`}
                                                    placeholder="(11) 98765-4321"
                                                />
                                                {errors.phone && (
                                                    <p className="text-red-500 text-xs mt-1">{errors.phone}</p>
                                                )}
                                            </div>

                                            {/* Número de Pessoas */}
                                            <div className="bg-surface border border-border rounded-lg p-4">
                                                <GuestSelector
                                                    value={formData.guests}
                                                    onChange={(guests) => setFormData({ ...formData, guests })}
                                                />
                                            </div>

                                            {/* Data e Horário */}
                                            <div>
                                                <DateTimePicker
                                                    selectedDate={formData.date}
                                                    selectedTime={formData.time}
                                                    onDateChange={(date) => setFormData({ ...formData, date })}
                                                    onTimeChange={(time) => setFormData({ ...formData, time })}
                                                />
                                                {(errors.date || errors.time) && (
                                                    <p className="text-red-500 text-xs mt-2">
                                                        {errors.date || errors.time}
                                                    </p>
                                                )}
                                            </div>

                                            {/* Observações */}
                                            <div>
                                                <label className="block text-sm font-medium text-zinc-300 mb-2">
                                                    <MessageSquare size={16} className="inline mr-2" />
                                                    Observações (opcional)
                                                </label>
                                                <textarea
                                                    value={formData.notes}
                                                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                                                    rows={3}
                                                    className="w-full bg-surface border border-border rounded-lg px-4 py-3 text-white placeholder-zinc-500 focus:border-primary outline-none transition-colors resize-none"
                                                    placeholder="Alergias, preferências de mesa, ocasião especial..."
                                                />
                                            </div>

                                            {/* Botões */}
                                            <div className="flex gap-3 pt-4">
                                                <button
                                                    type="button"
                                                    onClick={handleClose}
                                                    className="flex-1 py-3 px-4 rounded-lg border border-border hover:bg-surface transition-colors font-medium"
                                                >
                                                    Cancelar
                                                </button>
                                                <button
                                                    type="submit"
                                                    disabled={isSubmitting}
                                                    className="flex-1 py-3 px-4 rounded-lg bg-primary hover:bg-primary/90 transition-colors font-bold text-white disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                                                >
                                                    {isSubmitting ? (
                                                        <>
                                                            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                                            Confirmando...
                                                        </>
                                                    ) : (
                                                        <>
                                                            <Calendar size={18} />
                                                            Confirmar Reserva
                                                        </>
                                                    )}
                                                </button>
                                            </div>
                                        </motion.form>
                                    ) : (
                                        <motion.div
                                            key="success"
                                            initial={{ opacity: 0, scale: 0.9 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            className="text-center py-8"
                                        >
                                            <motion.div
                                                initial={{ scale: 0 }}
                                                animate={{ scale: 1 }}
                                                transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                                                className="w-20 h-20 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-6"
                                            >
                                                <CheckCircle size={48} className="text-emerald-500" />
                                            </motion.div>

                                            <h3 className="text-2xl font-bold text-white mb-4">
                                                Reserva Confirmada!
                                            </h3>

                                            <div className="bg-surface border border-border rounded-xl p-6 mb-6 text-left space-y-3">
                                                <div className="flex justify-between">
                                                    <span className="text-zinc-400">Restaurante:</span>
                                                    <span className="font-semibold text-white">{restaurantName}</span>
                                                </div>
                                                <div className="flex justify-between">
                                                    <span className="text-zinc-400">Data:</span>
                                                    <span className="font-semibold text-white">
                                                        {formData.date && format(formData.date, "dd 'de' MMMM, yyyy", { locale: ptBR })}
                                                    </span>
                                                </div>
                                                <div className="flex justify-between">
                                                    <span className="text-zinc-400">Horário:</span>
                                                    <span className="font-semibold text-white">{formData.time}</span>
                                                </div>
                                                <div className="flex justify-between">
                                                    <span className="text-zinc-400">Pessoas:</span>
                                                    <span className="font-semibold text-white">{formData.guests}</span>
                                                </div>
                                            </div>

                                            <p className="text-sm text-zinc-400 mb-6">
                                                Um SMS de confirmação foi enviado para <strong className="text-white">{formData.phone}</strong>
                                            </p>

                                            <div className="flex gap-3">
                                                <button
                                                    onClick={handleNewReservation}
                                                    className="flex-1 py-3 px-4 rounded-lg border border-border hover:bg-surface transition-colors font-medium"
                                                >
                                                    Nova Reserva
                                                </button>
                                                <button
                                                    onClick={handleClose}
                                                    className="flex-1 py-3 px-4 rounded-lg bg-primary hover:bg-primary/90 transition-colors font-bold text-white"
                                                >
                                                    Fechar
                                                </button>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </motion.div>
                    </div>
                </>
            )}
        </AnimatePresence>
    );
}
