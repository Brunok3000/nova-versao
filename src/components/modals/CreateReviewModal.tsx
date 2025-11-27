import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Star, MessageSquare, Camera } from 'lucide-react';
import { useReviews } from '@contexts/ReviewsContext';
import { useToast } from '@contexts/ToastContext';
import { useApp } from '@contexts/AppContext';
import { ItemReview } from '@/types';
import RatingStars from '../common/RatingStars';

interface CreateReviewModalProps {
    isOpen: boolean;
    onClose: () => void;
    itemId: string;
    itemType: ItemReview['itemType'];
    itemName: string;
    itemImage: string;
}

export default function CreateReviewModal({
    isOpen,
    onClose,
    itemId,
    itemType,
    itemName,
    itemImage
}: CreateReviewModalProps) {
    const { addReview } = useReviews();
    const { addToast } = useToast();
    const { currentUser } = useApp();

    const [rating, setRating] = useState(0);
    const [title, setTitle] = useState('');
    const [comment, setComment] = useState('');
    const [photos, setPhotos] = useState<string[]>([]);
    const [isAnonymous, setIsAnonymous] = useState(false);

    const handleSubmit = () => {
        if (rating === 0) {
            addToast('Por favor, selecione uma avaliação', 'error');
            return;
        }
        if (comment.length < 20) {
            addToast('O comentário deve ter pelo menos 20 caracteres', 'error');
            return;
        }

        addReview({
            author: currentUser,
            itemId,
            itemType,
            rating,
            title,
            comment,
            photos: photos.length > 0 ? photos : undefined,
            verified: true
        });

        addToast('Avaliação publicada com sucesso!', 'success');
        onClose();

        // Reset form
        setRating(0);
        setTitle('');
        setComment('');
        setPhotos([]);
        setIsAnonymous(false);
    };

    const handleAddPhoto = () => {
        if (photos.length >= 5) {
            addToast('Máximo de 5 fotos permitidas', 'error');
            return;
        }
        // Simular upload - adicionar foto mock
        const mockPhoto = `https://images.unsplash.com/photo-${1500000000000 + Math.random() * 100000000000}?w=800`;
        setPhotos([...photos, mockPhoto]);
        addToast('Foto adicionada (simulado)', 'success');
    };

    const removePhoto = (index: number) => {
        setPhotos(photos.filter((_, i) => i !== index));
    };

    const isValid = rating > 0 && comment.length >= 20 && comment.length <= 500;

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[60]"
                    />
                    <div className="fixed inset-0 z-[70] flex items-end md:items-center justify-center p-0 md:p-4 pointer-events-none">
                        <motion.div
                            initial={{ y: '100%' }}
                            animate={{ y: 0 }}
                            exit={{ y: '100%' }}
                            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                            className="w-full max-w-lg bg-[#18181b] border-t md:border border-zinc-700 rounded-t-3xl md:rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] pointer-events-auto"
                        >
                            {/* Header */}
                            <div className="p-5 border-b border-zinc-800 flex justify-between items-center bg-zinc-900/50">
                                <div>
                                    <h3 className="font-bold text-lg text-white">Avaliar</h3>
                                    <p className="text-xs text-zinc-400">{itemName}</p>
                                </div>
                                <button
                                    onClick={onClose}
                                    className="p-2 hover:bg-zinc-800 rounded-full text-zinc-400"
                                >
                                    <X size={20} />
                                </button>
                            </div>

                            {/* Body */}
                            <div className="overflow-y-auto custom-scrollbar p-5 space-y-6">
                                {/* Preview do Item */}
                                <div className="flex items-center gap-3 p-3 bg-zinc-900/50 rounded-lg border border-zinc-800">
                                    <img
                                        src={itemImage}
                                        alt={itemName}
                                        className="w-16 h-16 rounded-lg object-cover"
                                    />
                                    <div>
                                        <p className="font-medium text-zinc-200">{itemName}</p>
                                        <p className="text-xs text-zinc-500">
                                            {itemType === 'restaurant' && 'Restaurante'}
                                            {itemType === 'event' && 'Evento'}
                                            {itemType === 'place' && 'Hospedagem'}
                                            {itemType === 'service' && 'Serviço'}
                                            {itemType === 'product' && 'Produto'}
                                        </p>
                                    </div>
                                </div>

                                {/* Rating */}
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-zinc-300 flex items-center gap-2">
                                        <Star size={16} className="text-primary" />
                                        Sua avaliação <span className="text-red-400">*</span>
                                    </label>
                                    <div className="flex items-center gap-4">
                                        <RatingStars
                                            rating={rating}
                                            size="lg"
                                            interactive
                                            onChange={setRating}
                                        />
                                        {rating > 0 && (
                                            <span className="text-sm text-zinc-400">
                                                {rating === 5 && '😍 Excelente!'}
                                                {rating === 4 && '😊 Muito bom!'}
                                                {rating === 3 && '😐 Bom'}
                                                {rating === 2 && '😕 Regular'}
                                                {rating === 1 && '😞 Ruim'}
                                            </span>
                                        )}
                                    </div>
                                </div>

                                {/* Título */}
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-zinc-300">
                                        Título (opcional)
                                    </label>
                                    <input
                                        type="text"
                                        value={title}
                                        onChange={(e) => setTitle(e.target.value.slice(0, 60))}
                                        placeholder="Resumo da sua experiência"
                                        className="w-full bg-zinc-900 border border-zinc-700 rounded-xl p-3 text-sm focus:border-primary outline-none"
                                        maxLength={60}
                                    />
                                    <p className="text-xs text-zinc-500 text-right">{title.length}/60</p>
                                </div>

                                {/* Comentário */}
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-zinc-300 flex items-center gap-2">
                                        <MessageSquare size={16} className="text-primary" />
                                        Comentário <span className="text-red-400">*</span>
                                    </label>
                                    <textarea
                                        value={comment}
                                        onChange={(e) => setComment(e.target.value.slice(0, 500))}
                                        placeholder="Compartilhe sua experiência... (mínimo 20 caracteres)"
                                        className="w-full bg-zinc-900 border border-zinc-700 rounded-xl p-3 text-sm focus:border-primary outline-none min-h-[120px] resize-none"
                                        maxLength={500}
                                    />
                                    <div className="flex justify-between text-xs">
                                        <span className={comment.length < 20 ? 'text-red-400' : 'text-emerald-400'}>
                                            {comment.length < 20 ? `Faltam ${20 - comment.length} caracteres` : '✓ Mínimo atingido'}
                                        </span>
                                        <span className="text-zinc-500">{comment.length}/500</span>
                                    </div>
                                </div>

                                {/* Fotos */}
                                <div className="space-y-3">
                                    <label className="text-sm font-bold text-zinc-300 flex items-center gap-2">
                                        <Camera size={16} className="text-primary" />
                                        Fotos (opcional, máx. 5)
                                    </label>
                                    <div className="grid grid-cols-4 gap-3">
                                        {photos.map((photo, index) => (
                                            <div key={index} className="relative aspect-square rounded-lg overflow-hidden group">
                                                <img src={photo} alt={`Foto ${index + 1}`} className="w-full h-full object-cover" />
                                                <button
                                                    onClick={() => removePhoto(index)}
                                                    className="absolute top-1 right-1 p-1 bg-red-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                                                >
                                                    <X size={12} className="text-white" />
                                                </button>
                                            </div>
                                        ))}
                                        {photos.length < 5 && (
                                            <button
                                                onClick={handleAddPhoto}
                                                className="aspect-square rounded-lg border-2 border-dashed border-zinc-700 hover:border-primary transition-colors flex items-center justify-center bg-zinc-900/50"
                                            >
                                                <Camera size={24} className="text-zinc-600" />
                                            </button>
                                        )}
                                    </div>
                                    <p className="text-xs text-zinc-500">
                                        Clique para adicionar fotos (simulado para demonstração)
                                    </p>
                                </div>

                                {/* Anônimo */}
                                <label className="flex items-center gap-3 p-3 bg-zinc-900/30 rounded-lg border border-zinc-800 cursor-pointer hover:border-zinc-700 transition-colors">
                                    <input
                                        type="checkbox"
                                        checked={isAnonymous}
                                        onChange={(e) => setIsAnonymous(e.target.checked)}
                                        className="w-4 h-4 rounded border-zinc-700 text-primary focus:ring-primary"
                                    />
                                    <div>
                                        <p className="text-sm font-medium text-zinc-200">Publicar como anônimo</p>
                                        <p className="text-xs text-zinc-500">Seu nome não será exibido</p>
                                    </div>
                                </label>
                            </div>

                            {/* Footer */}
                            <div className="p-5 border-t border-zinc-800 bg-zinc-900/50 mt-auto space-y-3">
                                <div className="flex gap-3">
                                    <button
                                        onClick={onClose}
                                        className="flex-1 py-3 rounded-xl font-bold text-zinc-400 hover:bg-zinc-800 transition-colors"
                                    >
                                        Cancelar
                                    </button>
                                    <button
                                        onClick={handleSubmit}
                                        disabled={!isValid}
                                        className="flex-[2] py-3 rounded-xl bg-primary hover:bg-primary/90 disabled:bg-zinc-800 disabled:text-zinc-500 disabled:cursor-not-allowed text-white font-bold transition-all shadow-lg shadow-primary/20"
                                    >
                                        Publicar Avaliação
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </>
            )}
        </AnimatePresence>
    );
}
