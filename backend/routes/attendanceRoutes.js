import express from "express";
import {markAttendance,getSubjectAttendance,getStudentAttendance} from "../controllers/attendanceController.js";

const router = express.Router();

// Faculty
router.post("/mark", markAttendance);
router.get("/subject/:subjectId", getSubjectAttendance);

// Student
router.get("/student/:studentId", getStudentAttendance);

export default router;
