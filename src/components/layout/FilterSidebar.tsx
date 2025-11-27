import { ReactNode, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronDown, ChevronUp, Filter } from 'lucide-react';
import { cn } from '@lib/utils';

export interface FilterSidebarProps {
    isOpen: boolean;
    onClose: () => void;
    children: ReactNode;
    onApplyFilters?: () => void;
    onClearFilters?: () => void;
    title?: string;
    position?: 'left' | 'right';
}

export default function FilterSidebar({
    isOpen,
    onClose,
    children,
    onApplyFilters,
    onClearFilters,
    title = 'Filtros',
    position = 'left',
}: FilterSidebarProps) {
    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
                    />

                    {/* Sidebar */}
                    <motion.div
                        initial={{ x: position === 'left' ? -320 : 320 }}
                        animate={{ x: 0 }}
                        exit={{ x: position === 'left' ? -320 : 320 }}
                        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                        className={cn(
                            'fixed top-0 h-full w-80 bg-[#18181b] border-zinc-700 shadow-2xl z-50 flex flex-col',
                            position === 'left' ? 'left-0 border-r' : 'right-0 border-l',
                            'lg:sticky lg:top-20 lg:h-[calc(100vh-8rem)] lg:shadow-none lg:rounded-2xl lg:border'
                        )}
                    >
                        {/* Header */}
                        <div className="p-5 border-b border-zinc-800 flex justify-between items-center flex-shrink-0">
                            <h3 className="font-bold text-lg flex items-center gap-2">
                                <Filter size={18} className="text-primary" />
                                {title}
                            </h3>
                            <button
                                onClick={onClose}
                                className="p-1 hover:bg-zinc-800 rounded-full transition-colors lg:hidden"
                            >
                                <X size={20} className="text-zinc-400" />
                            </button>
                        </div>

                        {/* Content */}
                        <div className="flex-1 overflow-y-auto custom-scrollbar p-5 space-y-6">
                            {children}
                        </div>

                        {/* Footer Actions */}
                        {(onApplyFilters || onClearFilters) && (
                            <div className="p-5 border-t border-zinc-800 flex gap-3 bg-[#18181b] flex-shrink-0">
                                {onClearFilters && (
                                    <button
                                        type="button"
                                        onClick={onClearFilters}
                                        className="flex-1 py-3 rounded-xl font-semibold text-zinc-400 hover:bg-zinc-800 transition-colors"
                                    >
                                        Limpar
                                    </button>
                                )}
                                {onApplyFilters && (
                                    <button
                                        type="button"
                                        onClick={onApplyFilters}
                                        className="flex-[2] py-3 rounded-xl font-bold bg-gradient-to-r from-primary to-secondary text-white hover:opacity-90 transition-opacity shadow-lg shadow-primary/20"
                                    >
                                        Aplicar Filtros
                                    </button>
                                )}
                            </div>
                        )}
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}

/**
 * Componente auxiliar para seções colapsáveis dentro da sidebar
 */
export interface FilterSectionProps {
    title: string;
    children: ReactNode;
    defaultExpanded?: boolean;
    icon?: ReactNode;
}

export function FilterSection({
    title,
    children,
    defaultExpanded = true,
    icon,
}: FilterSectionProps) {
    const [isExpanded, setIsExpanded] = useState(defaultExpanded);

    return (
        <div className="border border-zinc-800 rounded-xl overflow-hidden">
            <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="w-full flex items-center justify-between p-4 hover:bg-zinc-900/50 transition-colors"
            >
                <div className="flex items-center gap-2">
                    {icon}
                    <span className="font-semibold text-sm text-zinc-200">{title}</span>
                </div>
                {isExpanded ? (
                    <ChevronUp size={16} className="text-zinc-500" />
                ) : (
                    <ChevronDown size={16} className="text-zinc-500" />
                )}
            </button>

            <AnimatePresence>
                {isExpanded && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                    >
                        <div className="p-4 pt-0 border-t border-zinc-800">{children}</div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
