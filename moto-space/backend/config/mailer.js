// ============================================
// MOTO SPACE — Mailer (Nodemailer + Gmail)
// ============================================

const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS  // Use Gmail App Password, not your real password
  }
});

// ---- Welcome Email to New Subscriber ----
exports.sendWelcomeEmail = async (toEmail) => {
  await transporter.sendMail({
    from: `"Moto Space" <${process.env.EMAIL_USER}>`,
    to: toEmail,
    subject: '🏍️ Welcome to Moto Space!',
    html: `
      <div style="background:#0A0A0A;padding:40px;font-family:sans-serif;color:#F0EDE8;">
        <h1 style="font-size:2rem;color:#E81F1F;letter-spacing:4px;">MOTO<span style="color:#F0EDE8;">.</span>SPACE</h1>
        <h2 style="margin-top:1.5rem;">You're in the tribe! 🔥</h2>
        <p style="color:#888;line-height:1.8;margin-top:1rem;">
          Thanks for subscribing. Every week you'll get bike spotlights, ride diaries, 
          mod showcases, and community ride invites straight to your inbox.
        </p>
        <p style="color:#FF6B00;margin-top:2rem;font-weight:bold;">Ride safe. Ride free.</p>
        <p style="color:#555;font-size:0.75rem;margin-top:3rem;">
          To unsubscribe, reply with "unsubscribe" to this email.
        </p>
      </div>
    `
  });
};

// ---- Contact Notification to Admin ----
exports.sendContactNotification = async ({ name, email, subject, message }) => {
  await transporter.sendMail({
    from: `"Moto Space Contact" <${process.env.EMAIL_USER}>`,
    to: process.env.ADMIN_EMAIL,
    subject: `📬 New Contact: ${subject || 'No Subject'}`,
    html: `
      <div style="background:#0A0A0A;padding:30px;font-family:sans-serif;color:#F0EDE8;">
        <h2 style="color:#E81F1F;">New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Subject:</strong> ${subject || '—'}</p>
        <p><strong>Message:</strong></p>
        <p style="background:#1E1E1E;padding:1rem;border-left:3px solid #E81F1F;">${message}</p>
      </div>
    `
  });
};
