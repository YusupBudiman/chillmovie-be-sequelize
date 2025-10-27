require("dotenv").config();

module.exports = {
  jwtKey: process.env.JWT_SECRET,
  smtp: {
    host: process.env.SMTP_HOST,
    username: process.env.SMTP_USER,
    password: process.env.SMTP_PASSWORD,
    port: process.env.SMTP_PORT,
    sender: process.env.SMTP_SENDER,
  },
};
