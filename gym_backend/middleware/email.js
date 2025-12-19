const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false, // true for 465, false for other ports
  auth: {
    user: "vishnu@gmail.com",
    pass: "",//passkey
  },
   tls: {
    rejectUnauthorized: false, // 👈 helps handle Gmail’s auto-close nicely
  },
});

const sendemail=async(to, subject, text, html)=>
{
const info = await transporter.sendMail({
    from: '"vishnu" <vishnu@gmail.com>',
    to,
    subject,
    text, // plain‑text body
    html, // HTML body
  });

  console.log("Message sent:", info.messageId);
}

module.exports=sendemail

