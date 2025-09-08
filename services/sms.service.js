const twilio = require("twilio");
require("dotenv").config();

exports.sendSMS = async (to, smsPayload) => {
  try {
    const client = new twilio(
      process.env.TWILIO_SID,
      process.env.TWILIO_AUTH_TOKEN
    );

    // message to be set
    const message = ``;

    return client.messages.create({
      body: message,
      from: process.env.TWILIO_PHONE_NUMBER,
      to,
    });
  } catch (error) {
    console.log(error);
  }
};
