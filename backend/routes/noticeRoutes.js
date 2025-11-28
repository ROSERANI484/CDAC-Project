import express from 'express';
import { noticeCreate,noticeDelete,allNotices } from '../controllers/noticeController.js'

const Router=express.Router();

Router.post("/create",noticeCreate);
Router.delete("/delete/:id",noticeDelete);
Router.get("/allNotices",allNotices);

export default Router;