import express from 'express';
import { login } from '../controllers/generalController.js';

const Router=express.Router();

Router.post("/",login);

export default Router;