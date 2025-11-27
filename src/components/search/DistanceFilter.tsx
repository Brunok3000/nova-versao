import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Navigation, ChevronDown, Check } from 'lucide-react';
import { cn } from '../../lib/utils';
import { useGeolocationOnDemand } from '../../hooks/useGeolocation';

export interface DistanceFilterProps {
    selectedRadius: number | null;
    onRadiusChange: (radius: number | null) => void;
    onLocationRequest?: () => void;
}

const DISTANCE_OPTIONS = [
    { label: 'Até 1 km', value: 1 },
    { label: 'Até 5 km', value: 5 },
    { label: 'Até 10 km', value: 10 },
    { label: 'Até 20 km', value: 20 },
    { label: 'Sem limite', value: null },
];

export default function DistanceFilter({
    selectedRadius,
    onRadiusChange,
    onLocationRequest,
}: DistanceFilterProps) {
    const [isOpen, setIsOpen] = useState(false);
    const { loading, requestLocation } = useGeolocationOnDemand();

    const handleRequestLocation = () => {
        requestLocation();
        onLocationRequest?.();
    };

    const selectedOption = DISTANCE_OPTIONS.find(
        (opt) => opt.value === selectedRadius
    );

    return (
        <div className="space-y-3">
            <label className="text-sm font-medium text-zinc-300 flex items-center gap-2">
                <MapPin size={14} />
                Distância
            </label>

            <div className="flex gap-2">
                <div className="flex-1 relative">
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className={cn(
                            'w-full flex items-center justify-between bg-zinc-900 border rounded-xl px-4 py-3 text-sm transition-colors',
                            isOpen
                                ? 'border-primary ring-1 ring-primary/50'
                                : 'border-zinc-700 hover:border-zinc-600'
                        )}
                    >
                        <span
                            className={cn(
                                'font-medium',
                                selectedOption ? 'text-zinc-200' : 'text-zinc-500'
                            )}
                        >
                            {selectedOption?.label || 'Selecione o raio...'}
                        </span>
                        <ChevronDown
                            size={16}
                            className={cn(
                                'text-zinc-500 transition-transform',
                                isOpen && 'rotate-180'
                            )}
                        />
                    </button>

                    <AnimatePresence>
                        {isOpen && (
                            <motion.div
                                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                className="absolute top-full left-0 right-0 mt-2 bg-[#18181b] border border-zinc-700 rounded-xl shadow-2xl z-50 overflow-hidden py-1"
                            >
                                {DISTANCE_OPTIONS.map((option) => (
                                    <button
                                        key={option.label}
                                        onClick={() => {
                                            onRadiusChange(option.value);
                                            setIsOpen(false);
                                        }}
                                        className="w-full flex items-center justify-between px-4 py-3 hover:bg-zinc-800 transition-colors text-left"
                                    >
                                        <span
                                            className={cn(
                                                'text-sm',
                                                selectedRadius === option.value
                                                    ? 'text-white font-medium'
                                                    : 'text-zinc-400'
                                            )}
                                        >
                                            {option.label}
                                        </span>
                                        {selectedRadius === option.value && (
                                            <Check size={14} className="text-primary" />
                                        )}
                                    </button>
                                ))}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                <button
                    onClick={handleRequestLocation}
                    disabled={loading}
                    className={cn(
                        'bg-zinc-800 hover:bg-zinc-700 px-3 py-2 rounded-lg border border-zinc-700 transition-colors text-zinc-300',
                        loading && 'opacity-50 cursor-not-allowed'
                    )}
                    title="Usar minha localização"
                >
                    <Navigation size={18} className={cn(loading && 'animate-pulse')} />
                </button>
            </div>

            {selectedRadius && (
                <motion.p
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="text-xs text-zinc-500"
                >
                    Mostrando resultados em um raio de {selectedRadius} km
                </motion.p>
            )}
        </div>
    );
}
