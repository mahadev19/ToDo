import cors from 'cors';
import express from 'express';
import tasksRouter from './routes/tasks.routes.js';

const port = process.env.PORT || 4000;
const message = `Hello Guten Tag from Node on port ${port}`;

const app = express();

app.use(cors());
app.use(express.json());

// The React app shows this message at the top of the page.
app.get('/', (req, res) => {
  res.type('text/plain').send(message);
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/v1/tasks', tasksRouter);

// Error handler: must come after the routes and take four arguments.
app.use((error, req, res, next) => {
  if (res.headersSent) return next(error);

  // Bad requests, such as invalid JSON, arrive with their own 4xx status.
  if (error.status >= 400 && error.status < 500) {
    return res.status(error.status).json({ error: error.message });
  }

  console.error(error);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(port, (error) => {
  if (error) throw error;
  console.log(message);
});
