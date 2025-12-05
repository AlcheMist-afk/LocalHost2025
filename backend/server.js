const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Example test route
app.get('/', (req, res) => {
  res.json({ status: 'Backend running successfully!' });
});

// API Router
const apiRouter = require('./routes/api');
app.use('/api', apiRouter);

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
