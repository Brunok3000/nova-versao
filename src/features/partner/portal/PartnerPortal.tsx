
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
    BarChart3, ShoppingCart, Star, DollarSign, Calendar, MessageSquare,
    TrendingUp, Package, Settings, Megaphone, ArrowRight, Sparkles
} from 'lucide-react';
import { usePartner } from '@contexts/PartnerContext';
import { formatCurrency } from '@lib/utils';

const container = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: { staggerChildren: 0.1 }
    }
};

const item = {
    hidden: { y: 20, opacity: 0 },
    show: { y: 0, opacity: 1 }
};

const PARTNER_QUICK_ACCESS = [
    { label: 'Portal', icon: BarChart3, color: 'bg-blue-500', path: '/partner/portal', desc: 'Visão Geral do Negócio' },
    { label: 'Pedidos', icon: ShoppingCart, color: 'bg-orange-500', path: '/partner/orders', desc: 'Gerenciar Pedidos' },
    { label: 'Menu', icon: Package, color: 'bg-emerald-500', path: '/partner/menu', desc: 'Produtos e Serviços' },
    { label: 'Avaliações', icon: Star, color: 'bg-yellow-500', path: '/partner/reviews', desc: 'Feedback de Clientes' },
    { label: 'Finanças', icon: DollarSign, color: 'bg-green-500', path: '/partner/finance', desc: 'Receitas e Pagamentos' },
    { label: 'Marketing', icon: Megaphone, color: 'bg-purple-500', path: '/partner/marketing', desc: 'Promoções e Anúncios' },
    { label: 'Agenda', icon: Calendar, color: 'bg-pink-500', path: '/partner/schedule', desc: 'Disponibilidade' },
    { label: 'Chat', icon: MessageSquare, color: 'bg-cyan-500', path: '/partner/chat', desc: 'Mensagens' },
    { label: 'Relatórios', icon: TrendingUp, color: 'bg-indigo-500', path: '/partner/reports', desc: 'Análises e Insights' },
    { label: 'Configurações', icon: Settings, color: 'bg-zinc-500', path: '/partner/settings', desc: 'Ajustes da Conta' },
];

// Mapeamento de cores para ícones
const getIconColorClass = (color: string) => {
    const colorMap: Record<string, string> = {
        'bg-blue-500': 'text-blue-400',
        'bg-orange-500': 'text-orange-400',
        'bg-emerald-500': 'text-emerald-400',
        'bg-yellow-500': 'text-yellow-400',
        'bg-green-500': 'text-green-400',
        'bg-purple-500': 'text-purple-400',
        'bg-pink-500': 'text-pink-400',
        'bg-cyan-500': 'text-cyan-400',
        'bg-indigo-500': 'text-indigo-400',
        'bg-zinc-500': 'text-zinc-400',
    };
    return colorMap[color] || 'text-zinc-400';
};

export default function PartnerPortal() {
    const { stats, orders, reviews } = usePartner();

    return (
        <div className="p-6 max-w-7xl mx-auto space-y-10 relative min-h-screen">

            {/* Hero Section */}
            <motion.div
                variants={container}
                initial="hidden"
                animate="show"
                className="space-y-8"
            >
                {/* Header Title */}
                <motion.div variants={item} className="text-center md:text-left max-w-2xl">
                    <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-white leading-tight">
                        Bem-vindo ao <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Portal do Parceiro</span>
                    </h1>
                    <p className="text-zinc-400 mt-3 text-lg">
                        Gerencie seu negócio de forma simples e eficiente
                    </p>
                </motion.div>

                {/* Stats Cards */}
                <motion.div variants={item} className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-5 flex flex-col gap-2">
                        <div className="flex items-center gap-2">
                            <div className="p-2 bg-primary/20 rounded-lg text-primary">
                                <DollarSign size={18} />
                            </div>
                            <p className="text-xs text-zinc-500 font-medium">Vendas Hoje</p>
                        </div>
                        <p className="text-2xl font-bold text-white">{formatCurrency(stats.salesToday)}</p>
                    </div>

                    <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-5 flex flex-col gap-2">
                        <div className="flex items-center gap-2">
                            <div className="p-2 bg-blue-500/20 rounded-lg text-blue-500">
                                <ShoppingCart size={18} />
                            </div>
                            <p className="text-xs text-zinc-500 font-medium">Pedidos Ativos</p>
                        </div>
                        <p className="text-2xl font-bold text-white">{stats.activeOrdersCount}</p>
                    </div>

                    <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-5 flex flex-col gap-2">
                        <div className="flex items-center gap-2">
                            <div className="p-2 bg-yellow-500/20 rounded-lg text-yellow-500">
                                <Star size={18} />
                            </div>
                            <p className="text-xs text-zinc-500 font-medium">Avaliação</p>
                        </div>
                        <p className="text-2xl font-bold text-white">{stats.averageRating.toFixed(1)}</p>
                    </div>

                    <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-5 flex flex-col gap-2">
                        <div className="flex items-center gap-2">
                            <div className="p-2 bg-emerald-500/20 rounded-lg text-emerald-500">
                                <TrendingUp size={18} />
                            </div>
                            <p className="text-xs text-zinc-500 font-medium">Saldo</p>
                        </div>
                        <p className="text-2xl font-bold text-white">{formatCurrency(stats.balanceAvailable)}</p>
                    </div>
                </motion.div>

                {/* Quick Access Grid */}
                <motion.div variants={item} className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                    {PARTNER_QUICK_ACCESS.map((card) => (
                        <Link
                            key={card.label}
                            to={card.path}
                            className="group relative overflow-hidden rounded-2xl glass p-5 hover:bg-surfaceHighlight transition-all duration-300 border border-border hover:border-zinc-600 flex flex-col justify-between min-h-[140px]"
                        >
                            <div className={`w-10 h-10 rounded-lg ${card.color} bg-opacity-20 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300`}>
                                <card.icon className={getIconColorClass(card.color)} size={20} />
                            </div>
                            <div>
                                <h3 className="font-semibold text-base leading-tight mb-1">{card.label}</h3>
                                <p className="text-[10px] text-zinc-500 leading-tight">{card.desc}</p>
                            </div>
                            <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity -translate-x-2 group-hover:translate-x-0">
                                <ArrowRight size={14} className="text-zinc-400" />
                            </div>
                        </Link>
                    ))}
                </motion.div>
            </motion.div>

            {/* Recent Orders Section */}
            <motion.section
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="space-y-4"
            >
                <div className="flex justify-between items-center">
                    <h2 className="text-xl font-bold flex items-center gap-2">
                        <ShoppingCart className="text-primary" size={20} />
                        Pedidos Recentes
                    </h2>
                    <Link to="/partner/orders" className="text-sm text-primary hover:text-primary/80 font-medium">Ver todos</Link>
                </div>

                <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-zinc-900 border-b border-zinc-800">
                                <tr>
                                    <th className="p-4 font-medium text-zinc-500 text-sm uppercase">Pedido</th>
                                    <th className="p-4 font-medium text-zinc-500 text-sm uppercase">Cliente</th>
                                    <th className="p-4 font-medium text-zinc-500 text-sm uppercase">Total</th>
                                    <th className="p-4 font-medium text-zinc-500 text-sm uppercase">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-zinc-800">
                                {orders.slice(0, 5).map(order => (
                                    <tr key={order.id} className="hover:bg-zinc-800/30 transition-colors">
                                        <td className="p-4 font-bold text-zinc-200">{order.id}</td>
                                        <td className="p-4 text-zinc-400">{order.customer}</td>
                                        <td className="p-4 font-medium text-white">{formatCurrency(order.total)}</td>
                                        <td className="p-4">
                                            <span className={`px-2 py-1 rounded text-xs font-bold ${order.status === 'pending' ? 'bg-yellow-500/10 text-yellow-500' :
                                                order.status === 'preparing' ? 'bg-blue-500/10 text-blue-500' :
                                                    order.status === 'ready' ? 'bg-purple-500/10 text-purple-500' :
                                                        order.status === 'delivering' ? 'bg-orange-500/10 text-orange-500' :
                                                            order.status === 'completed' ? 'bg-emerald-500/10 text-emerald-500' :
                                                                'bg-red-500/10 text-red-500'
                                                }`}>
                                                {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </motion.section>

            {/* Recent Reviews Section */}
            <motion.section
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="space-y-4"
            >
                <div className="flex justify-between items-center">
                    <h2 className="text-xl font-bold flex items-center gap-2">
                        <Sparkles className="text-accent" size={20} />
                        Avaliações Recentes
                    </h2>
                    <Link to="/partner/reviews" className="text-sm text-primary hover:text-primary/80 font-medium">Ver todas</Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {reviews.slice(0, 3).map((review) => (
                        <div key={review.id} className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-5 space-y-3">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <img src={review.userAvatar} alt={review.userName} className="w-10 h-10 rounded-full object-cover" />
                                    <div>
                                        <p className="font-bold text-sm text-white">{review.userName}</p>
                                        <p className="text-xs text-zinc-500">{review.date}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-1 text-yellow-500">
                                    <Star size={14} fill="currentColor" />
                                    <span className="text-sm font-bold">{review.rating}</span>
                                </div>
                            </div>
                            <p className="text-sm text-zinc-400 line-clamp-3">{review.comment}</p>
                        </div>
                    ))}
                </div>
            </motion.section>
        </div>
    );
}
