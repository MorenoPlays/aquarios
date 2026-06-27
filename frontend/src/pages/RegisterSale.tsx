import { useState } from 'react';
import { useSales } from '../features/useSales';
import { useNavigate } from 'react-router-dom';
import { Droplets, CreditCard, User, Hash, DollarSign, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function RegisterSale() {
  const [form, setForm] = useState({ id: '', customerName: '', liters: '', pricePerLiter: '', paymentMethod: 'cash' });
  const { registerSale, loading } = useSales();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await registerSale({
        id: form.id,
        customerName: form.customerName,
        liters: parseFloat(form.liters),
        pricePerLiter: parseFloat(form.pricePerLiter),
        paymentMethod: form.paymentMethod,
      });
      navigate('/');
    } catch (err: any) {
      alert(err.message);
    }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="min-h-[70vh] flex items-center justify-center p-6">
      <div className="w-full max-w-lg bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl shadow-sky-950/10">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-xl bg-sky-500/10 text-sky-400">
            <Droplets className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-100">Nova Venda</h1>
            <p className="text-xs text-slate-500">Registre uma venda de água no sistema</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <Field label="ID da venda" icon={<Hash className="w-4 h-4" />} required>
            <input
              className="mt-1 w-full rounded-lg border border-slate-800 bg-slate-950 px-3 py-2 text-sm text-slate-200 placeholder:text-slate-600 focus:border-sky-500/50 focus:outline-none"
              placeholder="EX-001"
              value={form.id}
              onChange={(e) => setForm({ ...form, id: e.target.value })}
              required
            />
          </Field>

          <Field label="Nome do cliente" icon={<User className="w-4 h-4" />} required>
            <input
              className="mt-1 w-full rounded-lg border border-slate-800 bg-slate-950 px-3 py-2 text-sm text-slate-200 placeholder:text-slate-600 focus:border-sky-500/50 focus:outline-none"
              placeholder="Maria Silva"
              value={form.customerName}
              onChange={(e) => setForm({ ...form, customerName: e.target.value })}
              required
            />
          </Field>

          <div className="grid grid-cols-2 gap-3">
            <Field label="Litros" icon={<Droplets className="w-4 h-4" />} required>
              <input
                type="number"
                step="0.01"
                className="mt-1 w-full rounded-lg border border-slate-800 bg-slate-950 px-3 py-2 text-sm text-slate-200 placeholder:text-slate-600 focus:border-sky-500/50 focus:outline-none"
                placeholder="0.00"
                value={form.liters}
                onChange={(e) => setForm({ ...form, liters: e.target.value })}
                required
              />
            </Field>

            <Field label="Preço por litro (AOA)" icon={<DollarSign className="w-4 h-4" />} required>
              <input
                type="number"
                step="0.01"
                className="mt-1 w-full rounded-lg border border-slate-800 bg-slate-950 px-3 py-2 text-sm text-slate-200 placeholder:text-slate-600 focus:border-sky-500/50 focus:outline-none"
                placeholder="0.00"
                value={form.pricePerLiter}
                onChange={(e) => setForm({ ...form, pricePerLiter: e.target.value })}
                required
              />
            </Field>
          </div>

          <Field label="Método de pagamento" icon={<CreditCard className="w-4 h-4" />}>
            <select
              className="mt-1 w-full rounded-lg border border-slate-800 bg-slate-950 px-3 py-2 text-sm text-slate-200 focus:border-sky-500/50 focus:outline-none"
              value={form.paymentMethod}
              onChange={(e) => setForm({ ...form, paymentMethod: e.target.value })}
            >
              <option value="cash">Dinheiro</option>
              <option value="card">Cartão</option>
              <option value="transfer">Transferência</option>
            </select>
          </Field>

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 rounded-lg bg-sky-500 px-4 py-2.5 text-sm font-semibold text-white hover:bg-sky-400 disabled:opacity-50 disabled:hover:bg-sky-500 transition-colors"
          >
            {loading ? 'Salvando...' : 'Registrar Venda'}
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      </div>
    </motion.div>
  );
}

function Field({ label, icon, children, required }: { label: string; icon: React.ReactNode; children: React.ReactNode; required?: boolean }) {
  return (
    <div>
      <label className="flex items-center gap-2 text-xs font-semibold text-slate-400">
        <span className="text-slate-500">{icon}</span>
        {label} {required && <span className="text-sky-500">*</span>}
      </label>
      {children}
    </div>
  );
}
