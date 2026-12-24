import cors from 'cors';
import express from 'express';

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

app.listen(port, (error) => {
  if (error) throw error;
  console.log(message);
});
