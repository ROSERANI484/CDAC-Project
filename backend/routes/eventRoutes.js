import express from 'express';
import { eventCreate,eventDelete } from '../controllers/eventController.js';

const Router=express.Router();

Router.post("/create",eventCreate)
Router.post("/delete/:id",eventDelete)

export default Router;