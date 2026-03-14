import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_PASS,
  },
});

export const sendOTPEmail = async (email, otp) => {
  const mailOptions = {
    from: `"CoreInventory" <${process.env.GMAIL_USER}>`,
    to: email,
    subject: 'Your CoreInventory Password Reset OTP',
    html: `
      <div style="font-family: sans-serif; padding: 20px;">
        <h2>Password Reset Requested</h2>
        <p>Use the following code to reset your password. This code expires in 10 minutes.</p>
        <h1 style="color: #4F46E5; letter-spacing: 5px;">${otp}</h1>
        <p>If you didn't request this, please ignore this email.</p>
      </div>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    return true;
  } catch (error) {
    console.error('Email sending failed:', error);
    return false;
  }
};
