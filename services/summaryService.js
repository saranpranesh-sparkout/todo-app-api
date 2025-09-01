import cron from 'node-cron';
import Task from '../models/Task.js';
import User from '../models/User.js';
import { sendEmail } from './emailService.js';

cron.schedule('* * * * *', async () => {
  try {
    const users = await User.find();
for (const user of users) {
      const tasks = await Task.find({ user: user._id }).sort({ deadline: 1 });
if (tasks.length === 0) continue;
let message = `Hi ${user.name},\n\nHere is your task summary:\n\n`;
 tasks.forEach(task => {
 const deadline = task.deadline.toLocaleString();
message += `Title: ${task.title}\nStatus: ${task.status}\nDeadline: ${deadline}\n\n`;
      });

      message += 'Keep up the good work!\n\n- To-Do App';

      await sendEmail(user.email, 'Daily Task Summary (Test)', message);
    }

    console.log(' Test summary email sent!');
  } catch (error) {
    console.error(' Daily summary error:', error.message);
  }
});
