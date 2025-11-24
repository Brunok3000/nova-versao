import React, { useState } from 'react';
import { Star, MessageSquare, ThumbsUp, CornerDownRight, Send } from 'lucide-react';
import { usePartner, Review } from '../../context/PartnerContext';
import { motion, AnimatePresence } from 'framer-motion';

export default function PartnerReviews() {
  const { stats, reviews, replyToReview } = usePartner();
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [replyText, setReplyText] = useState('');

  const handleSendReply = (reviewId: string) => {
    if (replyText.trim()) {
        replyToReview(reviewId, replyText);
        setReplyingTo(null);
        setReplyText('');
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-8 min-h-screen pb-24">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold">Avaliações</h1>
          <p className="text-zinc-400">O que seus clientes estão dizendo.</p>
        </div>
        
        <div className="flex items-center gap-4 bg-zinc-900 p-3 rounded-xl border border-zinc-800">
            <div className="text-center px-2">
                <span className="block text-2xl font-bold text-white">{stats.averageRating.toFixed(1)}</span>
                <div className="flex text-yellow-500 text-xs">
                    {[1,2,3,4,5].map(i => (
                        <Star key={i} size={12} fill={i <= Math.round(stats.averageRating) ? "currentColor" : "none"} />
                    ))}
                </div>
            </div>
            <div className="h-8 w-px bg-zinc-800" />
            <div className="text-center px-2">
                <span className="block text-xl font-bold text-white">{stats.totalReviews}</span>
                <span className="text-xs text-zinc-500">Total</span>
            </div>
        </div>
      </div>

      <div className="space-y-4">
        {reviews.map((review) => (
            <div key={review.id} className="glass p-6 rounded-2xl border border-zinc-800">
                <div className="flex justify-between items-start mb-3">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center font-bold text-zinc-500">
                            {review.customerName.charAt(0)}
                        </div>
                        <div>
                            <h4 className="font-bold text-white">{review.customerName}</h4>
                            <div className="flex items-center gap-2">
                                <div className="flex text-yellow-500">
                                    {[1,2,3,4,5].map(i => (
                                        <Star key={i} size={12} fill={i <= review.rating ? "currentColor" : "none"} />
                                    ))}
                                </div>
                                <span className="text-xs text-zinc-500">• {review.date}</span>
                            </div>
                        </div>
                    </div>
                </div>

                <p className="text-zinc-300 mb-4 pl-13">{review.comment}</p>

                {review.reply ? (
                    <div className="ml-6 mt-4 bg-zinc-900/50 p-4 rounded-xl border-l-2 border-primary">
                        <p className="text-xs font-bold text-primary mb-1 flex items-center gap-1">
                            <CornerDownRight size={12} /> Sua resposta
                        </p>
                        <p className="text-sm text-zinc-400">{review.reply}</p>
                    </div>
                ) : (
                    <div className="mt-4 flex items-center gap-2">
                        {!replyingTo || replyingTo !== review.id ? (
                            <button 
                                onClick={() => setReplyingTo(review.id)}
                                className="text-sm font-bold text-zinc-500 hover:text-white flex items-center gap-2 transition-colors"
                            >
                                <MessageSquare size={16} /> Responder
                            </button>
                        ) : (
                            <div className="w-full flex gap-2 items-center animate-fade-in">
                                <input 
                                    type="text" 
                                    value={replyText}
                                    onChange={(e) => setReplyText(e.target.value)}
                                    placeholder="Escreva sua resposta..."
                                    className="flex-1 bg-zinc-900 border border-zinc-700 rounded-lg px-3 py-2 text-sm focus:border-primary outline-none"
                                    autoFocus
                                />
                                <button 
                                    onClick={() => handleSendReply(review.id)}
                                    className="p-2 bg-primary text-white rounded-lg hover:bg-primary/90"
                                >
                                    <Send size={16} />
                                </button>
                                <button 
                                    onClick={() => setReplyingTo(null)}
                                    className="p-2 text-zinc-500 hover:text-white"
                                >
                                    <X size={16} />
                                </button>
                            </div>
                        )}
                    </div>
                )}
            </div>
        ))}
      </div>
    </div>
  );
}
