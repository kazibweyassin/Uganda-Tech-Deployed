import express from 'express';
import cors from 'cors';
import { readFileSync, writeFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

// Get the directory name
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Path to the data file
const dataPath = new URL('./data.json', import.meta.url);

// Load resources from data file
let resources = [];
try {
  const raw = readFileSync(dataPath, 'utf8');
  if (!raw || raw.trim().length === 0) throw new Error('data.json is empty');
  resources = JSON.parse(raw);
} catch (err) {
  console.error('Could not load data:', err.message);
  resources = [];
}

// Function to save resources to file
const saveResources = () => {
  try {
    writeFileSync(dataPath, JSON.stringify(resources, null, 2), 'utf8');
    return true;
  } catch (err) {
    console.error('Error saving data:', err.message);
    return false;
  }
};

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

// create new resource
app.post('/api/resources', (req, res) => {
  const { title, url, type } = req.body;
  
  // Validate required fields
  if (!title || !url || !type) {
    return res.status(400).json({ error: 'Missing required fields' });
  }
  
  // Validate resource type
  const validTypes = ['job', 'tutorial', 'meetup'];
  if (!validTypes.includes(type)) {
    return res.status(400).json({ error: 'Invalid resource type' });
  }
  
  // Create new resource with unique ID
  const newId = resources.length > 0 
    ? Math.max(...resources.map(r => r.id)) + 1 
    : 1;
    
  const newResource = {
    id: newId,
    title,
    url,
    type
  };
  
  // Add to resources array
  resources.push(newResource);
  
  // Save to file
  const saved = saveResources();
  if (!saved) {
    return res.status(500).json({ error: 'Failed to save resource' });
  }
  
  res.status(201).json(newResource);
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Backend running on http://localhost:${PORT}`));