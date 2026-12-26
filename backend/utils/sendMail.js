const nodemailer = require("nodemailer");

// Sends a welcome email after register.
// I use Ethereal (fake email service for testing) like we did in the session.
const sendWelcomeMail = (user) => {
  // if there is no mail account in the .env file, just skip the email
  if (!process.env.MAIL_USER) {
    console.log("No MAIL_USER in .env so the welcome email was not sent");
    return;
  }

  const transporter = nodemailer.createTransport({
    host: "smtp.ethereal.email",
    port: 587,
    auth: {
      user: process.env.MAIL_USER,
      pass: process.env.MAIL_PASS,
    },
  });

  const mailOptions = {
    from: process.env.MAIL_USER,
    to: user.email,
    subject: "Welcome to my Social Media Platform",
    text: `Hello ${user.name}, your account was created successfully.`,
  };

  transporter.sendMail(mailOptions, (err) => {
    if (err) {
      console.log("Email error: " + err.message);
    } else {
      console.log("Email sent");
    }
  });
};

module.exports = sendWelcomeMail;
