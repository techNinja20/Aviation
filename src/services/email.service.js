const nodemailer = require("nodemailer")
const Handlebars = require("handlebars")
const path = require("path")
const fs = require("fs")

const sendEmail = async (fileTemplate, data, sendTo, subject) => {
  try {
    const transporter = nodemailer.createTransport({
      host: process.env.HOST,
      port: 587,
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    })

    const directory = path.join(__dirname + `/../views/${fileTemplate}.hbs`)

    const source = fs.readFileSync(directory, "utf8")

    const template = Handlebars.compile(source)

    const result = template(data)

    const info = await transporter.sendMail({
      from: process.env.MAILFROM,
      to: sendTo,
      subject,
      html: result,
    })

    return info
  } catch (error) {
    console.error("Verification failed:", error)
  }
}

module.exports = sendEmail
