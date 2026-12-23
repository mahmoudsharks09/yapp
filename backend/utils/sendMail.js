const nodemailer = require('nodemailer');

const sendMail = async (to, subject, text) => {
  if (!process.env.MAIL_USER) {
    console.log('Mail skipped: MAIL_USER is empty in .env');
    return;
  }

  const transporter = nodemailer.createTransport({
    host: process.env.MAIL_HOST,
    port: process.env.MAIL_PORT,
    auth: { user: process.env.MAIL_USER, pass: process.env.MAIL_PASS },
  });

  // A mail problem should not stop the request
  try {
    await transporter.sendMail({ from: process.env.MAIL_USER, to, subject, text });
    console.log('Mail sent to', to);
  } catch (err) {
    console.error('Mail failed:', err.message);
  }
};

module.exports = sendMail;
