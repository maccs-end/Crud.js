const { Router } = require('express');
const {
  listTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
  toggleComplete,
  importCSV,
} = require('../controllers/taskController');
const upload = require('../middlewares/upload');

const router = Router();

router.get('/tasks', listTasks);
router.get('/tasks/:id', getTaskById);
router.post('/tasks', createTask);
router.put('/tasks/:id', updateTask);
router.delete('/tasks/:id', deleteTask);
router.patch('/tasks/:id/complete', toggleComplete);
router.post('/tasks/import', upload.single('file'), importCSV);

module.exports = router;
