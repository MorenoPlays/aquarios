import { useSales } from '../features/useSales';
import WaterTank from '../components/WaterTank';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { formatCurrency } from '../utils/format';
import { DollarSign, ShoppingBag, Droplets, BarChart3, TrendingUp, Wallet } from 'lucide-react';
import { motion } from 'framer-motion';

const fade = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0 },
};

function Card({ title, value, icon, unit }: { title: string; value: string | number; icon: React.ReactNode; unit?: string }) {
  return (
    <motion.div variants={fade} className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg shadow-sky-950/20 hover:border-sky-900/60 transition-colors">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">{title}</span>
        <div className="p-2 rounded-lg bg-sky-500/10 text-sky-400">{icon}</div>
      </div>
      <div className="text-2xl font-bold text-slate-100 tabular-nums">
        {value}
        {unit && <span className="text-sm font-medium text-slate-500 ml-1">{unit}</span>}
      </div>
    </motion.div>
  );
}

export default function Dashboard() {
  const { report, loading } = useSales();

  if (loading && !report) {
    return (
      <div className="flex items-center justify-center h-[60vh]">
        <div className="text-slate-500 animate-pulse">Carregando dados...</div>
      </div>
    );
  }

  const todayLabel = report?.date
    ? format(new Date(report.date), "dd 'de' MMMM 'de' yyyy", { locale: ptBR })
    : '';

  const totalLitros = report?.totalLitros ?? 0;
  const maxCapacity = 1000;
  const remaining = Math.max(maxCapacity - totalLitros, 0);
  const level = remaining / maxCapacity;
  const percentage = Math.round(level * 100);

  return (
    <motion.div initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.06 } } }} className="max-w-6xl mx-auto space-y-6 p-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-100">Dashboard</h1>
          <p className="text-sm text-slate-500 mt-1">Resumo de {todayLabel || 'hoje'}</p>
        </div>
        <span className="inline-flex items-center gap-2 rounded-full border border-sky-500/20 bg-sky-500/10 px-3 py-1 text-xs font-medium text-sky-300">
          <span className="h-1.5 w-1.5 rounded-full bg-sky-400 animate-pulse" />
          Tempo real
        </span>
      </div>

      <motion.div variants={fade} className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 shadow-xl shadow-sky-950/10">
        <div className="flex flex-col lg:flex-row items-center gap-6">
          <div className="flex-1 w-full">
            <h3 className="text-sm font-semibold text-slate-400 mb-2">Nível dos tanques</h3>
            <p className="text-sm text-slate-500 mb-4">
              Representação 3D do volume atual comercializado hoje.
            </p>
            <WaterTank fillLevel={remaining} maxLiters={maxCapacity} />
          </div>

          <div className="w-full lg:w-80 space-y-4">
            <div className="rounded-xl bg-slate-950 border border-slate-800 p-4">
              <div className="flex items-center gap-3 mb-2">
                <Droplets className="w-5 h-5 text-sky-400" />
                <h4 className="text-sm font-medium text-slate-300">Litros no tanque</h4>
              </div>
              <p className="text-3xl font-bold text-slate-100 tabular-nums">
                {percentage}<span className="text-base font-medium text-slate-500">%</span>
              </p>
              <p className="text-xs text-slate-500 mt-1">Capacidade máxima de {maxCapacity} L</p>
            </div>

            <div className="rounded-xl bg-slate-950 border border-slate-800 p-4">
              <div className="flex items-center gap-3 mb-2">
                <TrendingUp className="w-5 h-5 text-emerald-400" />
                <h4 className="text-sm font-medium text-slate-300">Status</h4>
              </div>
              <p className="text-lg font-semibold text-slate-100">
                {level <= 0.2 ? 'Atenção!' : level <= 0.5 ? 'Em operação' : 'Normal'}
              </p>
              <p className="text-xs text-slate-500 mt-1">Com base no volume atual</p>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card title="Vendas Hoje" value={report?.totalSales ?? 0} unit="vendas" icon={<ShoppingBag className="w-5 h-5" />} />
        <Card title="Litros Vendidos" value={(report?.totalLitros ?? 0).toFixed(1)} unit="L" icon={<Droplets className="w-5 h-5" />} />
        <Card title="Receita Hoje" value={formatCurrency(report?.totalRevenue ?? 0)} icon={<DollarSign className="w-5 h-5" />} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <motion.div variants={fade} className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg shadow-sky-950/10">
          <div className="flex items-center gap-2 mb-4">
            <BarChart3 className="w-4 h-4 text-sky-400" />
            <h2 className="text-sm font-semibold text-slate-300">Top Clientes</h2>
          </div>
          {report?.topCustomers && report.topCustomers.length > 0 ? (
            <div className="space-y-3">
              {report.topCustomers.map((c, i) => (
                <div key={c.name} className="flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold text-slate-500 w-5">{i + 1}</span>
                    <span className="text-sm font-medium text-slate-200 truncate max-w-[160px]">{c.name}</span>
                  </div>
                  <span className="text-sm font-semibold text-sky-300 tabular-nums">{c.totalLiters.toFixed(1)} L</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-slate-600">Sem dados de clientes</p>
          )}
        </motion.div>

        <motion.div variants={fade} className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg shadow-sky-950/10">
          <div className="flex items-center gap-2 mb-4">
            <Wallet className="w-4 h-4 text-emerald-400" />
            <h2 className="text-sm font-semibold text-slate-300">Métodos de Pagamento</h2>
          </div>
          {report?.paymentMethods ? (
            <div className="space-y-3">
              {Object.entries(report.paymentMethods).map(([method, value]) => (
                <div key={method} className="flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800">
                  <span className="text-sm font-medium capitalize text-slate-300">{method}</span>
                  <span className="text-sm font-semibold text-emerald-300 tabular-nums">{formatCurrency(value)}</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-slate-600">Sem dados de pagamento</p>
          )}
        </motion.div>
      </div>
    </motion.div>
  );
}
