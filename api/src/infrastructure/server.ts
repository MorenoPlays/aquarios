import express from 'express';
import cors from 'cors';
import { Container } from './config/Container';
import { GetSalesReport } from '../application/use-cases/GetSalesReport';
import { RegisterSale } from '../application/use-cases/RegisterSale';
import { PaymentMethod } from '../domain/entities/WaterSale';

const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'aquarios-api' });
});

app.get('/api/report', async (req, res) => {
  try {
    const useCase = new GetSalesReport(Container.getRepository());
    const report = await useCase.execute();
    res.json(report);
  } catch (error) {
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

app.post('/api/sales', async (req, res) => {
  try {
    const sale = await new RegisterSale(Container.getRepository()).execute({
      id: req.body.id,
      customerName: req.body.customerName,
      liters: req.body.liters,
      pricePerLiter: req.body.pricePerLiter,
      paymentMethod: req.body.paymentMethod as PaymentMethod,
    });
    res.status(201).json(sale.toJSON());
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

app.get('/api/sales', async (req, res) => {
  try {
    const sales = await Container.getRepository().findAll();
    res.json(sales.map((s) => s.toJSON()));
  } catch (error) {
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Aquario API running on http://localhost:${PORT}`);
});
