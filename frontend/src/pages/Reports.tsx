import { useSales } from '../features/useSales';
import { formatCurrency } from '../utils/format';
import { FileText, Calendar, User, Droplets, DollarSign, Tag } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Reports() {
  const { sales, loading } = useSales();

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[60vh]">
        <div className="text-slate-500 animate-pulse">Carregando relatórios...</div>
      </div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="max-w-6xl mx-auto space-y-6 p-6">
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-xl bg-sky-500/10 text-sky-400">
          <FileText className="w-5 h-5" />
        </div>
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-100">Relatórios</h1>
          <p className="text-sm text-slate-500">Histórico de vendas registradas</p>
        </div>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl shadow-sky-950/10">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-800 bg-slate-950/60">
                <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  <div className="flex items-center gap-2"><Calendar className="w-3.5 h-3.5" /> Data</div>
                </th>
                <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  <div className="flex items-center gap-2"><User className="w-3.5 h-3.5" /> Cliente</div>
                </th>
                <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  <div className="flex items-center gap-2"><Droplets className="w-3.5 h-3.5" /> Litros</div>
                </th>
                <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  <div className="flex items-center gap-2"><DollarSign className="w-3.5 h-3.5" /> Total</div>
                </th>
                <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  <div className="flex items-center gap-2"><Tag className="w-3.5 h-3.5" /> Pagamento</div>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {sales.map((sale) => (
                <tr key={sale.id} className="hover:bg-slate-800/40 transition-colors">
                  <td className="px-4 py-3 text-slate-300 tabular-nums">{new Date(sale.saleDate).toLocaleDateString()}</td>
                  <td className="px-4 py-3 text-slate-200 font-medium">{sale.customerName}</td>
                  <td className="px-4 py-3 text-slate-300 tabular-nums">{sale.volume.toFixed(1)} L</td>
                  <td className="px-4 py-3 text-sky-300 tabular-nums font-semibold">{formatCurrency(sale.totalAmount)}</td>
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center rounded-full border border-sky-500/20 bg-sky-500/10 px-2.5 py-0.5 text-xs font-medium text-sky-300 capitalize">
                      {sale.paymentMethod}
                    </span>
                  </td>
                </tr>
              ))}
              {sales.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-4 py-10 text-center text-slate-600">
                    Nenhuma venda registrada ainda
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
}
