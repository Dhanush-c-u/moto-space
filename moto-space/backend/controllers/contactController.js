// ============================================
// MOTO SPACE — Contact Controller
// ============================================

const Contact = require('../models/Contact');
const { sendContactNotification } = require('../config/mailer');

// POST /api/contact
exports.sendMessage = async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ message: 'Name, email, and message are required.' });
    }

    const contact = await Contact.create({ name, email, subject, message });

    // Notify admin by email (non-blocking)
    sendContactNotification({ name, email, subject, message }).catch(console.error);

    res.status(201).json({ message: 'Message received! We will get back to you soon.' });
  } catch (err) {
    console.error('Contact error:', err);
    res.status(500).json({ message: 'Server error. Please try again later.' });
  }
};
