const swaggerJsDoc = require("swagger-jsdoc");
const swaggerUi = require("swagger-ui-express");
require("dotenv").config();

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Silent shield Management API",
      version: "1.0.0",
      description: "API documentation for Silent shield backend",
    },
    servers: [
      {
        url: "http://localhost:3001",
        description: "Local server",
      },
      {
        url: "https://silent-shield.onrender.com",
        description: "Production server",
      },
    ],
  },
  apis: ["./routes/*.js"],
};

const swaggerSpec = swaggerJsDoc(options);

module.exports = { swaggerUi, swaggerSpec };
