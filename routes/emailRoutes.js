import express from "express";
import { sendEmail } from "../utils/sendEmail.js"; 

const router = express.Router();
router.post("/send-test-email", async (req, res) => {
  const { to, subject, text } = req.body;

  const result = await sendEmail(to, subject, text);

  if (result.success) {
    res.status(200).json({ success: true, message: result.message });
  } else {
    res.status(500).json({ success: false, message: result.message });
  }
});

export default router;

