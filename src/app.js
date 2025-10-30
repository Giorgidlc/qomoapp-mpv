import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import { z } from 'zod';

const app = express();
app.disable('x-powered-by');
app.use(cors());
app.use(express.json());
const PORT = process.env.PORT ?? 3000

app.get('/', (_req, res) => {
  res.send('Hello, World!');
});

app.listen(PORT, () => {
  console.log(`Server is running on port http://localhost:${PORT}`);
});