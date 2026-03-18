const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

app.get('/users', (req, res) => {
  res.json({ message: 'Lista de usuários' });
});

app.listen(port, () => {
  console.log(`User service listening on port ${port}`);
});