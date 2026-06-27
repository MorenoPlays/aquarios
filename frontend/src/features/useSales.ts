import { useState, useEffect } from 'react';
import axios from 'axios';

export interface Sale {
  id: string;
  customerName: string;
  volume: number;
  pricePerLiter: number;
  paymentMethod: string;
  status: string;
  saleDate: string;
  totalAmount: number;
}

export interface Report {
  date: string;
  totalSales: number;
  totalLitros: number;
  totalRevenue: number;
  paymentMethods: Record<string, number>;
  topCustomers: { name: string; totalLiters: number }[];
}

export function useSales() {
  const [sales, setSales] = useState<Sale[]>([]);
  const [report, setReport] = useState<Report | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchReport = async () => {
    setLoading(true);
    try {
      const res = await axios.get('/api/report');
      setReport(res.data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const fetchSales = async () => {
    setLoading(true);
    try {
      const res = await axios.get('/api/sales');
      setSales(res.data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const registerSale = async (data: {
    id: string;
    customerName: string;
    liters: number;
    pricePerLiter: number;
    paymentMethod: string;
  }) => {
    setLoading(true);
    try {
      const res = await axios.post('/api/sales', data);
      await fetchSales();
      await fetchReport();
      return res.data;
    } catch (e: any) {
      throw new Error(e.response?.data?.error || 'Erro ao registrar venda');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSales();
    fetchReport();
  }, []);

  return { sales, report, loading, registerSale, refetch: fetchReport };
}
