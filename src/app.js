import express from 'express';
import dotenv from 'dotenv';
import authorsRouter from './routes/autores.routes.js';
import postsRouter from './routes/entradas.routes.js';

dotenv.config();

const app = express();
app.use(express.json());

app.use('/api/autores', authorsRouter);
app.use('/api/entradas', postsRouter);

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`API running on http://localhost:${port}`);
});
