const express = require('express');
const { body } = require('express-validator');
const {
  createTask,
  getTasks,
  getTask,
  updateTask,
  deleteTask
} = require('../controllers/taskController');
const auth = require('../middleware/auth');

const router = express.Router();

router.route('/')
  .get(auth, getTasks)
  .post(
    auth,
    [
      body('title', 'Title is required').not().isEmpty(),
      body('priority', 'Priority must be low, medium, or high')
        .optional()
        .isIn(['low', 'medium', 'high'])
    ],
    createTask
  );

router.route('/:id')
  .get(auth, getTask)
  .put(
    auth,
    [
      body('title', 'Title is required').not().isEmpty(),
      body('status', 'Status must be pending, in-progress, or completed')
        .optional()
        .isIn(['pending', 'in-progress', 'completed']),
      body('priority', 'Priority must be low, medium, or high')
        .optional()
        .isIn(['low', 'medium', 'high'])
    ],
    updateTask
  )
  .delete(auth, deleteTask);

module.exports = router;