const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

app.get('/tasks', (req, res) => {
  res.json({ message: 'Lista de tarefas' });
});

app.listen(port, () => {
  console.log(`Task service listening on port ${port}`);
});