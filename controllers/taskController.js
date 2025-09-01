import Task from '../models/Task.js';
export const createTask = async (req, res) => {
  try {
    const { title, description, deadline, status, reminderTime } = req.body;
    const task = await Task.create({
    user: req.user._id,
    title,
    description,
          deadline,
      status,
      reminderTime
    });
    res.status(201).json({ message: 'Task created', task });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
export const getTasks = async (req, res) => {
  try {
    const { status } = req.query; 
    const filter = { user: req.user._id };

    if (status) {
    if (!['pending', 'in-progress', 'completed', 'overdue'].includes(status)) {
    return res.status(400).json({ message: 'Invalid status filter' });
      }
      filter.status = status;
    }
const tasks = await Task.find(filter).sort({ deadline: 1 });
    res.json({ tasks });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
export const getTodayTasks = async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);
const tasks = await Task.find({
      user: req.user._id,
      deadline: { $gte: today, $lt: tomorrow }
    }).sort({ deadline: 1 });

    res.json({ tasks });
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
};
export const updateTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ message: 'Task not found' });
const { title, description, deadline, status, reminderTime } = req.body;
    task.title = title || task.title;
    task.description = description || task.description;
    task.deadline = deadline || task.deadline;
    task.status = status || task.status;
    task.reminderTime = reminderTime || task.reminderTime
await task.save();
    res.json({ message: 'Task updated', task });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
export const deleteTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id)
    if (!task) return res.status(404).json({ message: 'Task not found' });

    await task.remove();
    res.json({ message: 'Task deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
export const getPastTasks = async (req, res) => {
  try {
    const tasks = await Task.find({
      user: req.user.id,
      deadline: { $lt: new Date() },
    });

    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};
export const addComment = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ message: 'Task not found' });

    const { comment } = req.body;
    if (!comment) return res.status(400).json({ message: 'Comment is required' });

    task.comments.push({ text: comment });
    await task.save();

    res.json({ message: 'Comment added', task });
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
};
export const updateTaskStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const { id } = req.params;

    if (!['pending', 'in-progress', 'completed', 'overdue'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }
const task = await Task.findById(id);
    if (!task) return res.status(404).json({ message: 'Task not found' });

    task.status = status;
    await task.save();
res.json({ message: 'Task status updated', task });
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
};
