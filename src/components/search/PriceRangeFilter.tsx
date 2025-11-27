import { useState } from 'react';
import { motion } from 'framer-motion';
import { DollarSign } from 'lucide-react';
import { cn } from '../../lib/utils';

export interface PriceRange {
    min: number;
    max: number | null; // null = sem limite
}

export interface PriceRangeFilterProps {
    selectedRange: PriceRange;
    onRangeChange: (range: PriceRange) => void;
    currency?: string;
}

const PRESET_RANGES = [
    { label: 'Até R$ 50', min: 0, max: 50 },
    { label: 'R$ 50 - R$ 100', min: 50, max: 100 },
    { label: 'R$ 100 - R$ 200', min: 100, max: 200 },
    { label: 'R$ 200 - R$ 500', min: 200, max: 500 },
    { label: 'Acima de R$ 500', min: 500, max: null },
];

export default function PriceRangeFilter({
    selectedRange,
    onRangeChange,
}: PriceRangeFilterProps) {
    const [customMode, setCustomMode] = useState(false);

    const handlePresetClick = (preset: { min: number; max: number | null }) => {
        onRangeChange(preset);
        setCustomMode(false);
    };

    const handleCustomChange = (field: 'min' | 'max', value: string) => {
        const numValue = value === '' ? 0 : parseFloat(value);

        if (field === 'min') {
            onRangeChange({ ...selectedRange, min: numValue });
        } else {
            onRangeChange({ ...selectedRange, max: numValue || null });
        }
    };

    const isPresetSelected = (preset: { min: number; max: number | null }) => {
        return (
            selectedRange.min === preset.min && selectedRange.max === preset.max
        );
    };

    return (
        <div className="space-y-3">
            <label className="text-sm font-medium text-zinc-300 flex items-center gap-2">
                <DollarSign size={14} />
                Faixa de Preço
            </label>

            {/* Chips de Presets */}
            <div className="flex flex-wrap gap-2">
                {PRESET_RANGES.map((preset) => (
                    <button
                        key={preset.label}
                        onClick={() => handlePresetClick(preset)}
                        className={cn(
                            'px-3 py-1.5 rounded-lg text-xs font-medium transition-all',
                            isPresetSelected(preset)
                                ? 'bg-primary text-white'
                                : 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700 hover:text-zinc-200'
                        )}
                    >
                        {preset.label}
                    </button>
                ))}
            </div>

            {/* Modo Customizado */}
            <div className="pt-2">
                <button
                    onClick={() => setCustomMode(!customMode)}
                    className="text-xs text-primary hover:text-primary/80 font-medium"
                >
                    {customMode ? '- Ocultar personalizado' : '+ Valor personalizado'}
                </button>

                {customMode && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mt-3 grid grid-cols-2 gap-3"
                    >
                        <div>
                            <label className="text-xs text-zinc-500 mb-1 block">Mínimo</label>
                            <input
                                type="number"
                                placeholder="0"
                                value={selectedRange.min || ''}
                                onChange={(e) => handleCustomChange('min', e.target.value)}
                                className="w-full bg-zinc-900/50 border border-zinc-700 rounded-lg px-3 py-2 text-sm focus:border-primary outline-none transition-colors"
                            />
                        </div>
                        <div>
                            <label className="text-xs text-zinc-500 mb-1 block">Máximo</label>
                            <input
                                type="number"
                                placeholder="Sem limite"
                                value={selectedRange.max || ''}
                                onChange={(e) => handleCustomChange('max', e.target.value)}
                                className="w-full bg-zinc-900/50 border border-zinc-700 rounded-lg px-3 py-2 text-sm focus:border-primary outline-none transition-colors"
                            />
                        </div>
                    </motion.div>
                )}
            </div>
        </div>
    );
}
