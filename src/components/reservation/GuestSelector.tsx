import { Minus, Plus, Users } from 'lucide-react';

interface GuestSelectorProps {
    value: number;
    onChange: (value: number) => void;
    min?: number;
    max?: number;
}

export default function GuestSelector({
    value,
    onChange,
    min = 1,
    max = 12
}: GuestSelectorProps) {
    const handleDecrement = () => {
        if (value > min) {
            onChange(value - 1);
        }
    };

    const handleIncrement = () => {
        if (value < max) {
            onChange(value + 1);
        }
    };

    return (
        <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-zinc-400">
                <Users size={20} />
                <span className="text-sm font-medium">Número de Pessoas</span>
            </div>

            <div className="flex items-center gap-3 ml-auto">
                <button
                    type="button"
                    onClick={handleDecrement}
                    disabled={value <= min}
                    className="w-10 h-10 rounded-lg bg-surface border border-border hover:bg-surfaceHighlight disabled:opacity-30 disabled:cursor-not-allowed transition-all flex items-center justify-center"
                >
                    <Minus size={18} />
                </button>

                <div className="w-16 text-center">
                    <span className="text-2xl font-bold text-white">{value}</span>
                </div>

                <button
                    type="button"
                    onClick={handleIncrement}
                    disabled={value >= max}
                    className="w-10 h-10 rounded-lg bg-surface border border-border hover:bg-surfaceHighlight disabled:opacity-30 disabled:cursor-not-allowed transition-all flex items-center justify-center"
                >
                    <Plus size={18} />
                </button>
            </div>
        </div>
    );
}
