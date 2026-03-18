const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

app.get('/farms', (req, res) => {
  res.json({ message: 'Lista de fazendas' });
});

app.listen(port, () => {
  console.log(`Farm service listening on port ${port}`);
});