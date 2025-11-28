import express from 'express';
import {subjectCreate,subjectDelete,subjectEnrollment,allSubjectsDetails,isParticipant,getFacultySubjects} from '../controllers/subjectController.js'

const Router=express.Router();

Router.post("/create",subjectCreate);
Router.delete("/delete/:subCode",subjectDelete);
Router.post("/enroll",subjectEnrollment);
Router.get("/allSubjects",allSubjectsDetails);
// Router.get("/all-subject-students",)
Router.get("/participant/:id",isParticipant)
Router.get("/instructorOf/:facultyId",getFacultySubjects)

export default Router;