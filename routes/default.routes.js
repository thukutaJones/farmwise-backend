/**
 * @swagger
 * /:
 *   get:
 *     summary: Default endpoint
 *     description: Returns a default response from the server.
 *     responses:
 *       200:
 *         description: Successful response
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               example:
 *                 message: "Default response"
 */

/**
 * Express router for default routes.
 * @module routes/default
 */


const express = require("express");
const { defaultController } = require("../controllers/default.controller");

const router = express.Router();

router.get("/", defaultController);

module.exports = router;
