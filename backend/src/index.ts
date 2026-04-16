import express from 'express';
import cors from 'cors';
import { runCppCode } from './sandbox';

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

// Main endpoint to run code
app.post('/api/run', async (req, res) => {
  const { code, stdin = '' } = req.body;

  if (!code) {
    return res.status(400).json({ error: 'No code provided' });
  }

  try {
    const result = await runCppCode(code, stdin);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: 'Server error during execution', details: error.message });
  }
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.listen(PORT, () => {
  console.log(`Cappier Backend running on http://localhost:${PORT}`);
});
