import express from 'express';
import { adminRegister,adminDetails,logoutAdmin} from '../controllers/adminController.js';

const Router=express.Router();

Router.post("/register",adminRegister);
Router.get("/details/:id",adminDetails);
Router.get("/logout",logoutAdmin);

export default Router;