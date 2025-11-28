import express from 'express';
import { facultyLogin,facultyRegister,allFacultyDetails,facultyDelete,logoutFaculty,facultyDetails } from '../controllers/facultyController.js';

const Router=express.Router();

Router.post("/register",facultyRegister);
Router.delete("/delete/:id",facultyDelete);
Router.post("/login",facultyLogin);
Router.get("/allFaculties",allFacultyDetails);
Router.get("/logout",logoutFaculty);
Router.get("/details/:id",facultyDetails);

export default Router;
