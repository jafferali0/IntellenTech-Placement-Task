const nodemailer = require("nodemailer");

function forgetPassword() {
  const transporter = nodemailer.createTransport({
    host: "smtp.ethereal.email",
    port: 587,
    secure: false,
    auth: {
      user: "saitejagarabapu@gmail.com",
      pass: "",
    },
  });

  (async () => {
    const info = await transporter.sendMail({
      from: '"saitejagarabapu" <saitejagarabapu@gmail.com>',
      to: "bar@example.com",
      subject: "Hello ✔",
      text: "Hello world?",
      html: "<b>Hello world?</b>",
    });
    
    console.log("Message sent:", info.messageId);
  })();
}

module.exports = forgetPassword;
