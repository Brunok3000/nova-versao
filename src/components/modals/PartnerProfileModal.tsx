import React from 'react';
import { motion } from 'framer-motion';
import { User, ArrowRight, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface PartnerProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  partnerName: string;
}

export default function PartnerProfileModal({ isOpen, onClose, partnerName }: PartnerProfileModalProps) {
  const navigate = useNavigate();

  if (!isOpen) return null;

  const handleVisit = () => {
    onClose();
    // Redireciona para o feed social como simulação de perfil do parceiro
    navigate('/social'); 
  };

  return (
    <>
      <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100]" onClick={onClose} />
      <div className="fixed inset-0 z-[101] flex items-center justify-center p-4 pointer-events-none">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="w-full max-w-sm bg-[#18181b] border border-zinc-700 rounded-2xl p-6 text-center pointer-events-auto"
        >
          <div className="w-16 h-16 bg-zinc-800 rounded-full flex items-center justify-center mx-auto mb-4">
            <User size={32} className="text-zinc-400" />
          </div>
          
          <h2 className="text-xl font-bold text-white mb-2">Visitar Perfil?</h2>
          <p className="text-zinc-400 text-sm mb-6">
            Deseja ver as publicações e novidades de <strong className="text-white">{partnerName}</strong> no nosso feed social?
          </p>

          <div className="flex gap-3">
            <button 
              onClick={onClose}
              className="flex-1 py-3 rounded-xl bg-zinc-800 text-zinc-400 font-bold hover:bg-zinc-700 transition-colors"
            >
              Cancelar
            </button>
            <button 
              onClick={handleVisit}
              className="flex-1 py-3 rounded-xl bg-primary text-white font-bold hover:bg-primary/90 transition-colors flex items-center justify-center gap-2"
            >
              Visitar <ArrowRight size={16} />
            </button>
          </div>
        </motion.div>
      </div>
    </>
  );
}
