import { Link } from 'react-router-dom';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { ThumbsUp, BadgeCheck, MoreVertical, Image as ImageIcon } from 'lucide-react';
import { ItemReview } from '../../types';
import RatingStars from '../common/RatingStars';
import { cn } from '../../lib/utils';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface ReviewCardProps {
    review: ItemReview;
    variant?: 'full' | 'compact';
    showItem?: boolean;
    onToggleHelpful?: () => void;
}

export default function ReviewCard({
    review,
    variant = 'full',
    showItem = false,
    onToggleHelpful
}: ReviewCardProps) {
    const [isExpanded, setIsExpanded] = useState(false);
    const [showFullGallery, setShowFullGallery] = useState(false);

    const timeAgo = format(new Date(review.timestamp), "dd 'de' MMM", { locale: ptBR });
    const isLongComment = review.comment.length > 200;
    const displayComment = !isExpanded && isLongComment
        ? review.comment.slice(0, 200) + '...'
        : review.comment;

    const maxPhotosToShow = variant === 'compact' ? 2 : 4;
    const visiblePhotos = review.photos?.slice(0, maxPhotosToShow) || [];
    const remainingPhotos = (review.photos?.length || 0) - maxPhotosToShow;

    return (
        <div className={cn(
            "bg-zinc-900/30 border border-zinc-800 rounded-xl transition-colors hover:border-zinc-700",
            variant === 'compact' ? 'p-4' : 'p-5'
        )}>
            {/* Header */}
            <div className="flex items-start justify-between mb-3">
                <div className="flex items-start gap-3 flex-1">
                    {/* Avatar */}
                    <Link to={`/profile/${review.author.id}`}>
                        <div className="w-10 h-10 rounded-full bg-zinc-800 overflow-hidden flex-shrink-0 hover:ring-2 ring-primary transition-all">
                            <img
                                src={review.author.avatar}
                                alt={review.author.name}
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </Link>

                    <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                            <Link
                                to={`/profile/${review.author.id}`}
                                className="font-bold text-zinc-200 hover:text-primary transition-colors"
                            >
                                {review.author.name}
                            </Link>
                            {review.verified && (
                                <div className="flex items-center gap-1 text-xs bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded-full border border-emerald-500/30">
                                    <BadgeCheck size={12} />
                                    <span>Verificado</span>
                                </div>
                            )}
                        </div>

                        <div className="flex items-center gap-2 mt-1">
                            <RatingStars rating={review.rating} size="sm" />
                            <span className="text-xs text-zinc-500">• {timeAgo}</span>
                        </div>
                    </div>
                </div>

                {/* Menu */}
                <button className="p-2 hover:bg-zinc-800 rounded-lg transition-colors text-zinc-500">
                    <MoreVertical size={16} />
                </button>
            </div>

            {/* Título */}
            {review.title && (
                <h4 className="font-bold text-zinc-200 mb-2">{review.title}</h4>
            )}

            {/* Comentário */}
            <p className="text-sm text-zinc-400 leading-relaxed mb-3">
                {displayComment}
                {isLongComment && (
                    <button
                        onClick={() => setIsExpanded(!isExpanded)}
                        className="text-primary hover:text-primary/80 ml-1 font-medium"
                    >
                        {isExpanded ? 'Ver menos' : 'Ver mais'}
                    </button>
                )}
            </p>

            {/* Galeria de Fotos */}
            {review.photos && review.photos.length > 0 && (
                <div className="mb-3">
                    <div className="grid grid-cols-4 gap-2">
                        {visiblePhotos.map((photo, index) => (
                            <div
                                key={index}
                                onClick={() => setShowFullGallery(true)}
                                className={cn(
                                    "relative aspect-square rounded-lg overflow-hidden bg-zinc-800 cursor-pointer group",
                                    index === maxPhotosToShow - 1 && remainingPhotos > 0 && "relative"
                                )}
                            >
                                <img
                                    src={photo}
                                    alt={`Foto ${index + 1}`}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                                />
                                {index === maxPhotosToShow - 1 && remainingPhotos > 0 && (
                                    <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                                        <div className="text-white font-bold flex items-center gap-1">
                                            <ImageIcon size={20} />
                                            <span>+{remainingPhotos}</span>
                                        </div>
                                    </div>
                                )}
                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Footer */}
            <div className="flex items-center justify-between pt-3 border-t border-zinc-800">
                <button
                    onClick={onToggleHelpful}
                    className="flex items-center gap-2 text-sm text-zinc-400 hover:text-primary transition-colors"
                >
                    <ThumbsUp size={16} />
                    <span>{review.helpful > 0 ? `${review.helpful} acharam útil` : 'Útil?'}</span>
                </button>

                {showItem && (
                    <div className="text-xs text-zinc-500">
                        {review.itemType === 'restaurant' && '🍽️ Restaurante'}
                        {review.itemType === 'event' && '🎉 Evento'}
                        {review.itemType === 'place' && '🏨 Hospedagem'}
                        {review.itemType === 'service' && '💼 Serviço'}
                        {review.itemType === 'product' && '🛍️ Produto'}
                    </div>
                )}
            </div>

            {/* Lightbox Simples */}
            <AnimatePresence>
                {showFullGallery && review.photos && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setShowFullGallery(false)}
                        className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4"
                    >
                        <button
                            onClick={() => setShowFullGallery(false)}
                            className="absolute top-4 right-4 p-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors z-20"
                        >
                            <span className="text-white text-2xl">×</span>
                        </button>
                        <div className="grid grid-cols-2 gap-4 max-w-4xl" onClick={(e) => e.stopPropagation()}>
                            {review.photos.map((photo, index) => (
                                <img
                                    key={index}
                                    src={photo}
                                    alt={`Foto ${index + 1}`}
                                    className="w-full rounded-lg"
                                />
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
