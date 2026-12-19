const ContactMessage = require("../models/ContactMessage");

const createContactMessage = async (req, res) => {
  try {
    const { name, email, topic, message } = req.body;
    if (!name?.trim() || !email?.trim() || !message?.trim()) {
      return res.status(400).json({ message: "Name, email, and message are required" });
    }
    const saved = await ContactMessage.create({
      name: name.trim(),
      email: email.trim(),
      topic: topic || "Order & delivery",
      message: message.trim(),
    });
    res.status(201).json({ ok: true, id: saved._id });
  } catch (error) {
    res.status(500).json({ message: "Failed to save message", error: error.message });
  }
};

module.exports = { createContactMessage };
