import express from 'express';
import {
  createTask,
  getTasks,
  getTodayTasks,
  updateTask,
  deleteTask,
  getPastTasks,
  addComment,
  updateTaskStatus
} from '../controllers/taskController.js';
import { protect } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.post('/', protect, createTask);
router.get('/', protect, getTasks);
router.get('/today', protect, getTodayTasks);
router.put('/:id', protect, updateTask);
router.delete('/:id', protect, deleteTask);
router.get('/past', protect, getPastTasks);
router.post('/:id/comment', protect, addComment);
router.put('/:id/status', protect, updateTaskStatus); 

export default router;
