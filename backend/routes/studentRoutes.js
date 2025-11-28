import express from 'express';
import { studentRegister,studentDelete,allStudentsDetails,studentDetails,logoutStudent } from '../controllers/studentController.js';

const Router=express.Router();

Router.post("/register", studentRegister);
Router.delete("/delete/:id",studentDelete);
Router.get("/allStudents",allStudentsDetails);
Router.get("/student-details/:id",studentDetails)
Router.get("/logout",logoutStudent);

export default Router;