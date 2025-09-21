const mongoose = require("mongoose");
const server = require("./socket");
const { startDailyClassGenerator } = require("./jobs/classGenerator.job");
const { startNotificationSender } = require("./jobs/notificationSending.job");

const port = process.env.PORT || 3001;

// server starting point
mongoose
  .connect(process.env.DATABASE_URL)
  .then(() => {
    console.log("Databse connected successully!!");
    startDailyClassGenerator();
    startNotificationSender();
    server.listen(port, "0.0.0.0", () => {
      console.log(`Server listening on port: ${port}`);
    });
  })
  .catch((error) => {
    console.log(error);
  });
