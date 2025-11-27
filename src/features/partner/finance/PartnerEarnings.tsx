import React from 'react';
import { DollarSign, TrendingUp, Calendar, ArrowUpRight } from 'lucide-react';
import { formatCurrency } from '../../lib/utils';
import { usePartner } from '../../context/PartnerContext';


export default function PartnerEarnings() {
    const { stats, transactions, requestWithdrawal } = usePartner();

    return (
        <div className="p-6 max-w-5xl mx-auto space-y-8 min-h-screen pb-24">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold">Financeiro</h1>
                    <p className="text-zinc-400">Gerencie seus ganhos e saques.</p>
                </div>
                <button
                    onClick={requestWithdrawal}
                    className="bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition-colors shadow-lg shadow-emerald-900/20"
                >
                    <DollarSign size={20} /> Solicitar Saque
                </button>
            </div>

            {/* Cards de Resumo */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="glass p-6 rounded-2xl border border-zinc-800 relative overflow-hidden">
                    <div className="absolute right-0 top-0 p-6 opacity-10">
                        <DollarSign size={100} />
                    </div>
                    <p className="text-zinc-400 text-sm font-medium mb-2">Saldo Disponível</p>
                    <h2 className="text-4xl font-bold text-white mb-4">{formatCurrency(stats.balanceAvailable)}</h2>
                    <p className="text-xs text-zinc-500">Liberado para saque imediato</p>
                </div>

                <div className="glass p-6 rounded-2xl border border-zinc-800">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-blue-500/10 rounded-lg text-blue-500">
                            <TrendingUp size={20} />
                        </div>
                        <p className="text-zinc-400 text-sm font-medium">Vendas Hoje</p>
                    </div>
                    <h2 className="text-2xl font-bold text-white mb-1">{formatCurrency(stats.salesToday)}</h2>
                    <div className="flex items-center gap-1 text-xs text-emerald-500 font-bold">
                        <ArrowUpRight size={12} /> +12% vs ontem
                    </div>
                </div>

                <div className="glass p-6 rounded-2xl border border-zinc-800">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-purple-500/10 rounded-lg text-purple-500">
                            <Calendar size={20} />
                        </div>
                        <p className="text-zinc-400 text-sm font-medium">Vendas este Mês</p>
                    </div>
                    <h2 className="text-2xl font-bold text-white mb-1">{formatCurrency(stats.salesToday * 24)}</h2> {/* Mock projection */}
                    <div className="flex items-center gap-1 text-xs text-emerald-500 font-bold">
                        <ArrowUpRight size={12} /> +5% vs mês anterior
                    </div>
                </div>
            </div>

            {/* Gráfico Simplificado (Mock Visual) */}
            <div className="glass p-6 rounded-2xl border border-zinc-800">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="font-bold text-lg">Histórico de Vendas (7 dias)</h3>
                    <select className="bg-zinc-900 border border-zinc-700 rounded-lg text-xs px-2 py-1 outline-none">
                        <option>Últimos 7 dias</option>
                        <option>Últimos 30 dias</option>
                    </select>
                </div>
                <div className="h-48 flex items-end justify-between gap-2 px-2">
                    {[45, 60, 35, 70, 55, 80, 65].map((h, i) => (
                        <div key={i} className="w-full bg-zinc-800/50 rounded-t-lg relative group hover:bg-primary/20 transition-colors" style={{ height: `${h}%` }}>
                            <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-zinc-900 text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity border border-zinc-700">
                                R$ {h * 10}
                            </div>
                        </div>
                    ))}
                </div>
                <div className="flex justify-between mt-2 text-xs text-zinc-500 px-2">
                    <span>Seg</span><span>Ter</span><span>Qua</span><span>Qui</span><span>Sex</span><span>Sáb</span><span>Dom</span>
                </div>
            </div>

            {/* Lista de Transações */}
            <div className="space-y-4">
                <div className="flex justify-between items-center">
                    <h3 className="font-bold text-xl">Extrato Recente</h3>
                    <button className="text-primary text-sm font-bold flex items-center gap-1 hover:underline">
                        <Download size={16} /> Exportar
                    </button>
                </div>

                <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl overflow-hidden">
                    <table className="w-full text-left">
                        <thead className="bg-zinc-900 border-b border-zinc-800">
                            <tr>
                                <th className="p-4 font-medium text-zinc-500 text-sm">Data</th>
                                <th className="p-4 font-medium text-zinc-500 text-sm">Descrição</th>
                                <th className="p-4 font-medium text-zinc-500 text-sm">Tipo</th>
                                <th className="p-4 font-medium text-zinc-500 text-sm text-right">Valor</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-800">
                            {transactions.map((t) => (
                                <tr key={t.id} className="hover:bg-zinc-800/30 transition-colors">
                                    <td className="p-4 text-zinc-400 text-sm">{t.date}</td>
                                    <td className="p-4 font-medium text-zinc-200">{t.description}</td>
                                    <td className="p-4">
                                        <span className={`text-xs px-2 py-1 rounded font-bold uppercase ${t.type === 'sale' ? 'bg-emerald-500/10 text-emerald-500' :
                                                t.type === 'withdrawal' ? 'bg-blue-500/10 text-blue-500' :
                                                    'bg-red-500/10 text-red-500'
                                            }`}>
                                            {t.type === 'sale' ? 'Venda' : t.type === 'withdrawal' ? 'Saque' : 'Taxa'}
                                        </span>
                                    </td>
                                    <td className={`p-4 text-right font-bold ${t.amount > 0 ? 'text-emerald-500' : 'text-zinc-300'}`}>
                                        {t.amount > 0 ? '+' : ''}{formatCurrency(t.amount)}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
