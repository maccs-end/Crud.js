const express = require('express');
const taskRoutes = require('./routes/taskRoutes');

const app = express();

app.use(express.json());

app.use(taskRoutes);

// Rota raiz
app.get('/', (req, res) => {
  res.json({
    message: 'Task API - Gerenciamento de Tarefas',
    endpoints: {
      'GET    /tasks': 'Listar tarefas (filtros: ?title=&description=&completed=)',
      'GET    /tasks/:id': 'Buscar tarefa por ID',
      'POST   /tasks': 'Criar tarefa { title, description }',
      'PUT    /tasks/:id': 'Atualizar tarefa { title?, description? }',
      'DELETE /tasks/:id': 'Remover tarefa',
      'PATCH  /tasks/:id/complete': 'Alternar status de conclusão',
      'POST   /tasks/import': 'Importar tarefas via CSV (multipart/form-data, campo: file)',
    },
  });
});

module.exports = app;
