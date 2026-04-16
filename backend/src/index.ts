import express from 'express';
import cors from 'cors';
import { runCppCode } from './sandbox';

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

// Main endpoint to run code (Execution)
app.post('/api/run', async (req, res) => {
  const { code, stdin = '' } = req.body;

  if (!code) {
    return res.status(400).json({ error: 'No code provided' });
  }

  try {
    const result = await runCppCode(code, stdin);
    res.json(result);
  } catch (error: any) {
    console.error('Execution Error:', error);
    res.status(500).json({ 
      error: 'Execution Failed', 
      details: error.message,
      hint: 'The compilation environment might be under high stress. Please retry.'
    });
  }
});

// Primary Health check (Compatible with new frontend logic)
app.get('/api/run', (req, res) => {
  res.json({ status: 'ok', type: 'Legacy Backend', timestamp: Date.now() });
});

// Legacy Heartbeat
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.listen(PORT, () => {
  console.log(`Cappier Backend running on http://localhost:${PORT}`);
});
