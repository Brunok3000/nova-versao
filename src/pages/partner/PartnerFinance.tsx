import React from 'react';
import { usePartner } from '../../context/PartnerContext';
import { formatCurrency } from '../../lib/utils';
import { DollarSign, TrendingUp, CreditCard } from 'lucide-react';

export default function PartnerFinance() {
  const { transactions, stats, requestWithdrawal } = usePartner();

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6 min-h-screen pb-24">
      <h1 className="text-3xl font-bold">Financeiro</h1>
      <p className="text-zinc-400">Gerencie suas transações e solicite saques.</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-5 flex items-center gap-4">
          <div className="p-3 bg-emerald-500/20 rounded-full text-emerald-500">
            <TrendingUp size={20} />
          </div>
          <div>
            <p className="text-sm text-zinc-400">Saldo Disponível</p>
            <p className="text-xl font-bold text-white">{formatCurrency(stats.balanceAvailable)}</p>
          </div>
        </div>
        <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-5 flex items-center gap-4">
          <div className="p-3 bg-blue-500/20 rounded-full text-blue-500">
            <CreditCard size={20} />
          </div>
          <div>
            <p className="text-sm text-zinc-400">Próximo Saque</p>
            <p className="text-xl font-bold text-white">R$ 0,00 (Disponível)</p>
          </div>
        </div>
      </div>

      <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-5">
        <h2 className="text-lg font-bold text-white mb-4">Solicitar Saque</h2>
        <p className="text-zinc-400 text-sm mb-4">O valor disponível será transferido para sua conta bancária cadastrada em até 1 dia útil.</p>
        <button
          onClick={requestWithdrawal}
          className="bg-primary hover:bg-primary/90 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition-colors shadow-lg shadow-primary/20"
        >
          <DollarSign size={20} /> Solicitar Saque
        </button>
      </div>

      <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl overflow-hidden">
        <div className="p-5 border-b border-zinc-800">
          <h2 className="text-lg font-bold text-white">Histórico de Transações</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-zinc-900 border-b border-zinc-800">
              <tr>
                <th className="p-4 font-medium text-zinc-500 text-sm uppercase">Data</th>
                <th className="p-4 font-medium text-zinc-500 text-sm uppercase">Descrição</th>
                <th className="p-4 font-medium text-zinc-500 text-sm uppercase">Tipo</th>
                <th className="p-4 font-medium text-zinc-500 text-sm uppercase text-right">Valor</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800">
              {transactions.map(transaction => (
                <tr key={transaction.id} className="hover:bg-zinc-800/30 transition-colors">
                  <td className="p-4 text-zinc-400">{transaction.date}</td>
                  <td className="p-4 font-bold text-zinc-200">{transaction.description}</td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded text-xs font-bold ${
                      transaction.type === 'sale' ? 'bg-emerald-500/10 text-emerald-500' :
                      transaction.type === 'withdrawal' ? 'bg-red-500/10 text-red-500' :
                      'bg-yellow-500/10 text-yellow-500'
                    }`}>
                      {transaction.type.charAt(0).toUpperCase() + transaction.type.slice(1)}
                    </span>
                  </td>
                  <td className={`p-4 font-medium text-right ${transaction.amount > 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                    {formatCurrency(transaction.amount)}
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