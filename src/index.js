const express = require('express');
const path = require('path');
const cors = require('cors');
const { handleCalc } = require('./calc');

const app = express();
app.use(cors());
app.use(express.json());

// Serve frontend (index.html, styles.css, script.js) from repo root
app.use(express.static(path.join(__dirname, '..')));

app.post('/api/calc', (req, res) => {
  try {
    const result = handleCalc(req.body);
    res.json(result);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

if (require.main === module) {
  const port = process.env.PORT || 3000;
  app.listen(port, () => console.log(`Server listening on http://localhost:${port}`));
}

module.exports = app;
