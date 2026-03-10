// ============================================
// MOTO SPACE — Subscribe Controller
// ============================================

const Subscriber = require('../models/Subscriber');
const { sendWelcomeEmail } = require('../config/mailer');

// POST /api/subscribe
exports.subscribe = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ message: 'Email is required.' });
    }

    // Check if already subscribed
    const existing = await Subscriber.findOne({ email: email.toLowerCase() });
    if (existing) {
      if (existing.status === 'unsubscribed') {
        existing.status = 'active';
        await existing.save();
        return res.status(200).json({ message: 'Welcome back to the tribe! 🏍️' });
      }
      return res.status(409).json({ message: 'This email is already subscribed!' });
    }

    // Save new subscriber
    await Subscriber.create({ email });

    // Send welcome email (non-blocking)
    sendWelcomeEmail(email).catch(err => console.error('Email error:', err));

    res.status(201).json({ message: 'Subscribed successfully! Welcome to Moto Space 🔥' });

  } catch (err) {
    if (err.name === 'ValidationError') {
      return res.status(400).json({ message: 'Please provide a valid email address.' });
    }
    console.error('Subscribe error:', err);
    res.status(500).json({ message: 'Server error. Please try again later.' });
  }
};

// POST /api/subscribe/unsubscribe
exports.unsubscribe = async (req, res) => {
  try {
    const { email } = req.body;
    const subscriber = await Subscriber.findOne({ email: email.toLowerCase() });
    if (!subscriber) {
      return res.status(404).json({ message: 'Email not found.' });
    }
    subscriber.status = 'unsubscribed';
    await subscriber.save();
    res.json({ message: 'You have been unsubscribed.' });
  } catch (err) {
    res.status(500).json({ message: 'Server error.' });
  }
};
