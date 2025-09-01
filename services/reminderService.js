import cron from 'node-cron';
import Task from '../models/Task.js';
import User from '../models/User.js';
import { sendEmail } from './emailService.js';
cron.schedule('* * * * *', async () => {
  const now = new Date();
  const tasks = await Task.find({ 
    reminderTime: { $lte: now }, 
    status: 'pending' 
  }).populate('user');

  tasks.forEach(async (task) => {
    if (!task.user) return;
    await sendEmail(
      task.user.email,
    `Reminder: ${task.title}`,
    `Your task "${task.title}" is due at ${task.deadline}`
    );
    task.reminderTime = null;
    await task.save();
  });
});
cron.schedule('55 23 * * *', async () => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);

  const tasks = await Task.find({ 
    createdAt: { $gte: today, $lt: tomorrow } 
  }).populate('user');

  const users = {};

  tasks.forEach(task => {
    if (!users[task.user.email]) users[task.user.email] = [];
    users[task.user.email].push(`- ${task.title}: ${task.status}`);
  });

  for (const email in users) {
    const taskList = users[email].join('\n');
    await sendEmail(email, 'End-of-Day Task Summary', `Here are your tasks for today:\n\n${taskList}`);
  }
});
