/**
 * @swagger
 * tags:
 *   name: Schedule
 *   description: API endpoints for managing schedules and classes

 * /api/v1/schedule/:
 *   post:
 *     summary: Add a new schedule
 *     tags: [Schedule]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Schedule'
 *     responses:
 *       201:
 *         description: Schedule created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Schedule'
 *       400:
 *         description: Bad request
 *   get:
 *     summary: Get all schedules
 *     tags: [Schedule]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of schedules
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Schedule'

 * /api/v1/schedule/{id}:
 *   delete:
 *     summary: Delete a schedule by ID
 *     tags: [Schedule]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Schedule ID
 *     responses:
 *       200:
 *         description: Schedule deleted successfully
 *       404:
 *         description: Schedule not found

 * /api/v1/schedule/file-upload:
 *   post:
 *     summary: Upload timetable file and create schedules (only working for MZUNI and MUST must be .xlsx format) other using seeding
 *     tags: [Schedule]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               file:
 *                 type: string
 *                 format: binary
 *     responses:
 *       200:
 *         description: Timetable uploaded and schedules created
 *       400:
 *         description: Bad request

 * /api/v1/schedule/clear-all/{institutionId}:
 *   delete:
 *     summary: Clear all schedules for an institution
 *     tags: [Schedule]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: institutionId
 *         required: true
 *         schema:
 *           type: string
 *         description: Institution ID
 *     responses:
 *       200:
 *         description: All schedules cleared for institution
 *       404:
 *         description: Institution not found

 * /api/v1/schedule/{institutionId}:
 *   get:
 *     summary: Get all schedules for an institution
 *     tags: [Schedule]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: institutionId
 *         required: true
 *         schema:
 *           type: string
 *         description: Institution ID
 *     responses:
 *       200:
 *         description: List of institution schedules
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Schedule'
 *       404:
 *         description: Institution not found

 * /api/v1/schedule/program/today-schedule/{institutionId}/{day}:
 *   post:
 *     summary: Get today's program schedule for an institution
 *     tags: [Schedule]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: institutionId
 *         required: true
 *         schema:
 *           type: string
 *         description: Institution ID
 *       - in: path
 *         name: day
 *         required: true
 *         schema:
 *           type: string
 *         description: Day of the week
 *     responses:
 *       200:
 *         description: Program schedule for today
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Schedule'

 * /api/v1/schedule/program/today-classes/{institutionId}/{day}:
 *   post:
 *     summary: Get today's program classes for an institution
 *     tags: [Schedule]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: institutionId
 *         required: true
 *         schema:
 *           type: string
 *         description: Institution ID
 *       - in: path
 *         name: day
 *         required: true
 *         schema:
 *           type: string
 *         description: Day of the week
 *     responses:
 *       200:
 *         description: Program classes for today
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Classes'

 * /api/v1/schedule/class/{id}:
 *   patch:
 *     summary: Update a class by ID
 *     tags: [Schedule]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Class ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Classes'
 *     responses:
 *       200:
 *         description: Class updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Classes'
 *       404:
 *         description: Class not found

 * /api/v1/schedule/program/{institutionId}:
 *   post:
 *     summary: Get all program classes for an institution
 *     tags: [Schedule]
 *     parameters:
 *       - in: path
 *         name: institutionId
 *         required: true
 *         schema:
 *           type: string
 *         description: Institution ID
 *     responses:
 *       200:
 *         description: List of program classes
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Classes'

 * components:
 *   schemas:
 *     Schedule:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *         institution:
 *           type: string
 *           description: Institution ID
 *         day:
 *           type: string
 *         programLevelCodes:
 *           type: array
 *           items:
 *             type: string
 *         course:
 *           type: string
 *         classRoom:
 *           type: string
 *         time:
 *           type: string
 *         lecturer:
 *           type: string
 *         createdAt:
 *           type: string
 *           format: date-time
 *         updatedAt:
 *           type: string
 *           format: date-time
 *     Classes:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *         schedule:
 *           type: string
 *           description: Schedule ID
 *         status:
 *           type: string
 *           enum: [yamwa, on]
 *         lecture:
 *           type: string
 *         createdAt:
 *           type: string
 *           format: date-time
 *         updatedAt:
 *           type: string
 *           format: date-time
 */
const {
  uploadTimetable,
  clearInstitutionSchedule,
  getInstitutionSchedules,
  getProgramSchedule,
  getSchedules,
  addSchedule,
  deleteSchedule,
  getProgramSchedules,
  updateClass,
  getProgramClasses,
} = require("../controllers/schedules.controller");
const express = require("express");
const {
  uploadTimetableFile,
} = require("../middleware/uploadTimetable.middleware");
const { authorize } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", authorize(["admin"]), addSchedule);
router.get("/", authorize(["classRep", "student", "admin"]), getSchedules);
router.delete("/:id", authorize(["admin"]), deleteSchedule);
router.post(
  "/file-upload",
  authorize(["admin"]),
  uploadTimetableFile,
  uploadTimetable
);
router.delete(
  "/clear-all/:institutionId",
  authorize(["admin"]),
  clearInstitutionSchedule
);
router.get(
  "/:institutionId",
  authorize(["classRep", "student", "admin"]),
  getInstitutionSchedules
);
router.post(
  "/program/today-schedule/:institutionId/:day",
  authorize(["classRep", "student", "admin"]),
  getProgramSchedule
);
router.post(
  "/program/today-classes/:institutionId/:day",
  authorize(["classRep", "student", "admin"]),
  getProgramSchedules
);
router.patch("/class/:id", authorize(["classRep", "admin"]), updateClass);
router.post("/program/:institutionId", getProgramClasses);

module.exports = router;
