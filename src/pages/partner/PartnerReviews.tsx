import React, { useState } from 'react';
import { usePartner } from '../../context/PartnerContext';
import { Star, MessageSquare } from 'lucide-react';

export default function PartnerReviews() {
  const { reviews, replyToReview } = usePartner();
  const [replyText, setReplyText] = useState<{ [key: string]: string }>({});

  const handleReply = (reviewId: string) => {
    if (replyText[reviewId] && replyText[reviewId].trim() !== '') {
      replyToReview(reviewId, replyText[reviewId]);
      setReplyText(prev => ({ ...prev, [reviewId]: '' }));
    }
  };

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6 min-h-screen pb-24">
      <h1 className="text-3xl font-bold">Avaliações dos Clientes</h1>
      <p className="text-zinc-400">Responda às avaliações e mantenha um bom relacionamento com seus clientes.</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {reviews.length > 0 ? (
          reviews.map(review => (
            <div key={review.id} className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-5 space-y-3">
              <div className="flex items-center gap-2">
                <span className="font-bold text-zinc-200">{review.customerName}</span>
                <div className="flex items-center text-yellow-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} fill={i < review.rating ? 'currentColor' : 'none'} strokeWidth={1.5} />
                  ))}
                </div>
                <span className="text-xs text-zinc-500">({review.rating}/5)</span>
              </div>
              <p className="text-zinc-300 text-sm">{review.comment}</p>
              <p className="text-xs text-zinc-500">{review.date}</p>

              {review.reply ? (
                <div className="bg-zinc-800/50 border border-zinc-700 rounded-lg p-3 mt-3 flex items-start gap-2">
                  <MessageSquare size={16} className="text-primary mt-1" />
                  <div>
                    <p className="font-bold text-primary text-sm">Sua Resposta:</p>
                    <p className="text-zinc-300 text-sm">{review.reply}</p>
                  </div>
                </div>
              ) : (
                <div className="mt-3 space-y-2">
                  <textarea
                    value={replyText[review.id] || ''}
                    onChange={(e) => setReplyText(prev => ({ ...prev, [review.id]: e.target.value }))}
                    placeholder="Escreva sua resposta..."
                    className="w-full bg-zinc-900 border border-zinc-700 rounded-lg p-2 text-sm focus:border-primary outline-none resize-none h-20 text-white"
                  />
                  <button
                    onClick={() => handleReply(review.id)}
                    className="bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-lg text-sm font-bold transition-colors"
                  >
                    Enviar Resposta
                  </button>
                </div>
              )}
            </div>
          ))
        ) : (
          <div className="col-span-full bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 text-center text-zinc-500">
            Nenhuma avaliação encontrada.
          </div>
        )}
      </div>
    </div>
  );
}