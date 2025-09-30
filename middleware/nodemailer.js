const axios = require('axios')

const sendEmail = async (options) => {
  try {
    const response = await axios.post(
      'https://api.brevo.com/v3/smtp/email',
      {
        sender: { email: process.env.APP_USER, name: 'Morning munch' },
        to: [{ email: options.email }],
        subject: options.subject,
        htmlContent: options.html,
      },
      {
        headers: {
          'api-key': process.env.BREVO_API_KEY,
          'Content-Type': 'application/json',
        },
      }
    )
    console.log('Email sent successfully:', response.data)
  } catch (error) {
    console.error('Error sending email:', error.response ? error.response.data : error.message)
  }
}

module.exports = sendEmail

// module.exports = emailSender

// const nodemailer = require('nodemailer')

// const emailSender = async (options) => {
//   try {
//     // Create transporter
//     const transporter = nodemailer.createTransport({
//       // service: process.env.BREVO_SMTP_SERVER, // e.g., "Gmail"
//       host: process.env.BREVO_HOST, // e.g., "smtp.gmail.com"
//       port: 587,
//       secure: false, // true for 465, false for 587
//       auth: {
//         user: process.env.BREVO_USER, // your verified email
//         pass: process.env.BREVO_APP_KEY, // app password for Gmail
//       },
//     })

//     // Send email
//     const info = await transporter.sendMail({
//       from: `"Morning Munch" <no-reply@yourdomain.com>`,
//       to: options.email,
//       subject: options.subject,
//       html: options.html,
//     })

//     console.log('Email sent successfully:', info.messageId)
//     return info
//   } catch (err) {
//     console.error('Failed to send email:', err)
//     throw err // re-throw so caller can handle it
//   }
// }
