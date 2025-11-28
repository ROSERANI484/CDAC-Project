import express from 'express';
import {allFeeData,pendingFeeStudents,studentFeeStructure,deleteStudentFee} from '../controllers/feeController.js';
const Router=express.Router();

Router.get("/all-fees-data",allFeeData);
Router.get("/pending-fees",pendingFeeStudents);
Router.get("/student-fee-structure/:id",studentFeeStructure);
Router.delete("/delete",deleteStudentFee);

export default Router;
