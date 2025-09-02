import express from 'express';
import cors from 'cors';
import { readFileSync } from 'fs';

let resources = [];
try {
  const dataPath = new URL('./data.json', import.meta.url);
  const raw = readFileSync(dataPath, 'utf8');
  if (!raw || raw.trim().length === 0) throw new Error('data.json is empty');
  resources = JSON.parse(raw);
} catch (err) {
  console.error('Could not load data:', err.message);
  resources = [];
}
// ...existing code...
const app = express();
app.use(cors());
app.use(express.json());

// list + optional filter ?type=job
app.get('/api/resources', (req, res) => {
  const { type } = req.query;
  if (type) {
    const types = type.split(',').map(t => t.trim());
    return res.json(resources.filter(r => types.includes(r.type)));
  }
  res.json(resources);
});

// single item
app.get('/api/resources/:id', (req, res) => {
  const id = Number(req.params.id);
  const item = resources.find(r => r.id === id);
  if (!item) return res.status(404).json({ error: 'Not found' });
  res.json(item);
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Backend running on http://localhost:${PORT}`));