import React from 'react';
import { motion } from 'framer-motion';
import { Bell, Heart, ShoppingBag, Calendar, Info, CheckCircle } from 'lucide-react';

const NOTIFICATIONS = [
  {
    id: 1,
    type: 'order',
    title: 'Pedido Entregue',
    message: 'Seu pedido no Hokkaido Sushi foi entregue. Bom apetite!',
    time: '2 min atrás',
    icon: ShoppingBag,
    color: 'text-emerald-500',
    bg: 'bg-emerald-500/10',
    read: false
  },
  {
    id: 2,
    type: 'social',
    title: 'Nova curtida',
    message: 'Isabela Costa curtiu sua publicação sobre a viagem.',
    time: '1h atrás',
    icon: Heart,
    color: 'text-red-500',
    bg: 'bg-red-500/10',
    read: true
  },
  {
    id: 3,
    type: 'event',
    title: 'Lembrete de Evento',
    message: 'O Neon Lights Festival é amanhã! Prepare-se.',
    time: '5h atrás',
    icon: Calendar,
    color: 'text-purple-500',
    bg: 'bg-purple-500/10',
    read: true
  },
  {
    id: 4,
    type: 'system',
    title: 'Bem-vindo ao Rede Pro',
    message: 'Complete seu perfil para aproveitar ao máximo.',
    time: '1 dia atrás',
    icon: Info,
    color: 'text-blue-500',
    bg: 'bg-blue-500/10',
    read: true
  }
];

export default function Notifications() {
  return (
    <div className="p-6 max-w-2xl mx-auto min-h-screen">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <Bell className="text-primary" /> Notificações
        </h1>
        <button className="text-xs text-zinc-400 hover:text-primary font-medium">
          Marcar todas como lidas
        </button>
      </div>

      <div className="space-y-4">
        {NOTIFICATIONS.map((notif, index) => (
          <motion.div
            key={notif.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`p-4 rounded-2xl border flex gap-4 items-start transition-colors ${
              notif.read 
                ? 'bg-transparent border-transparent hover:bg-zinc-900' 
                : 'bg-zinc-900/50 border-zinc-800 hover:border-zinc-700'
            }`}
          >
            <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${notif.bg} ${notif.color}`}>
              <notif.icon size={20} />
            </div>
            <div className="flex-1">
              <div className="flex justify-between items-start mb-1">
                <h3 className={`font-semibold text-sm ${!notif.read ? 'text-white' : 'text-zinc-400'}`}>
                  {notif.title}
                </h3>
                <span className="text-[10px] text-zinc-600">{notif.time}</span>
              </div>
              <p className="text-sm text-zinc-400 leading-relaxed">{notif.message}</p>
            </div>
            {!notif.read && (
              <div className="w-2 h-2 rounded-full bg-primary mt-2" />
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
