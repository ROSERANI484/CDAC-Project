import express from 'express';
import {createAssignment,getAssignmentsForStudent,deleteAssignment,facultyAssignment} from '../controllers/assignmentController.js';

const Router=express.Router();

Router.post("/create",createAssignment);
Router.get("/all-assignment/:id",getAssignmentsForStudent);
Router.get("/assignedByFaculty/:employeeId",facultyAssignment);
Router.delete("/delete/:id",deleteAssignment);

export default Router;