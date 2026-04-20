const { v4: uuidv4 } = require('uuid');
const { parse } = require('csv-parse');
const fs = require('fs');
const db = require('../models/database');

// GET /tasks - Listar tarefas com filtros por título e descrição
const listTasks = (req, res) => {
  const { title, description, completed } = req.query;

  let filtered = [...db.tasks];

  if (title) {
    filtered = filtered.filter((t) =>
      t.title.toLowerCase().includes(title.toLowerCase())
    );
  }

  if (description) {
    filtered = filtered.filter((t) =>
      t.description.toLowerCase().includes(description.toLowerCase())
    );
  }

  if (completed !== undefined) {
    const isCompleted = completed === 'true';
    filtered = filtered.filter((t) => t.completed === isCompleted);
  }

  return res.status(200).json({
    total: filtered.length,
    tasks: filtered,
  });
};

// GET /tasks/:id - Buscar tarefa por ID
const getTaskById = (req, res) => {
  const { id } = req.params;

  const task = db.tasks.find((t) => t.id === id);

  if (!task) {
    return res.status(404).json({ message: 'Tarefa não encontrada.' });
  }

  return res.status(200).json(task);
};

// POST /tasks - Criar tarefa
const createTask = (req, res) => {
  const { title, description } = req.body;

  if (!title || !description) {
    return res
      .status(400)
      .json({ message: 'Os campos title e description são obrigatórios.' });
  }

  const task = {
    id: uuidv4(),
    title,
    description,
    completed: false,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };

  db.tasks.push(task);

  return res.status(201).json(task);
};

// PUT /tasks/:id - Atualizar tarefa
const updateTask = (req, res) => {
  const { id } = req.params;
  const { title, description } = req.body;

  const taskIndex = db.tasks.findIndex((t) => t.id === id);

  if (taskIndex === -1) {
    return res.status(404).json({ message: 'Tarefa não encontrada.' });
  }

  if (!title && !description) {
    return res
      .status(400)
      .json({ message: 'Informe ao menos title ou description para atualizar.' });
  }

  const task = db.tasks[taskIndex];

  if (title) task.title = title;
  if (description) task.description = description;
  task.updated_at = new Date().toISOString();

  db.tasks[taskIndex] = task;

  return res.status(200).json(task);
};

// DELETE /tasks/:id - Remover tarefa
const deleteTask = (req, res) => {
  const { id } = req.params;

  const taskIndex = db.tasks.findIndex((t) => t.id === id);

  if (taskIndex === -1) {
    return res.status(404).json({ message: 'Tarefa não encontrada.' });
  }

  const [removed] = db.tasks.splice(taskIndex, 1);

  return res.status(200).json({ message: 'Tarefa removida com sucesso.', task: removed });
};

// PATCH /tasks/:id/complete - Marcar/desmarcar tarefa como concluída
const toggleComplete = (req, res) => {
  const { id } = req.params;

  const taskIndex = db.tasks.findIndex((t) => t.id === id);

  if (taskIndex === -1) {
    return res.status(404).json({ message: 'Tarefa não encontrada.' });
  }

  const task = db.tasks[taskIndex];
  task.completed = !task.completed;
  task.updated_at = new Date().toISOString();

  db.tasks[taskIndex] = task;

  return res.status(200).json(task);
};

// POST /tasks/import - Importar tarefas via CSV
const importCSV = (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: 'Nenhum arquivo CSV enviado.' });
  }

  const filePath = req.file.path;
  const imported = [];
  const errors = [];

  const fileContent = fs.readFileSync(filePath, 'utf8');

  parse(
    fileContent,
    {
      columns: true,
      skip_empty_lines: true,
      trim: true,
    },
    (err, records) => {
      // Remove o arquivo temporário
      fs.unlinkSync(filePath);

      if (err) {
        return res.status(400).json({ message: 'Erro ao processar o CSV.', error: err.message });
      }

      records.forEach((record, index) => {
        const { title, description } = record;

        if (!title || !description) {
          errors.push({
            line: index + 2,
            error: 'title e description são obrigatórios.',
            record,
          });
          return;
        }

        const task = {
          id: uuidv4(),
          title,
          description,
          completed: false,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        };

        db.tasks.push(task);
        imported.push(task);
      });

      return res.status(201).json({
        message: `Importação concluída. ${imported.length} tarefa(s) criada(s).`,
        imported: imported.length,
        errors: errors.length,
        details: errors.length > 0 ? errors : undefined,
      });
    }
  );
};

module.exports = {
  listTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
  toggleComplete,
  importCSV,
};
