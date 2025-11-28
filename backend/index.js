import seedingFeeTemplate from './db/seed/feeTemplateData.js';
import deleteFeeTemplateData from './db/seed/deleteFeeTemplateData.js'
import adminRegisterRoute from './routes/adminRoute.js'
import generalRoutes from './routes/generalRoutes.js';
import facultyRoutes from './routes/facultyRoutes.js';
import studentRoutes from './routes/studentRoutes.js';
import subjectRoutes from './routes/subjectRoutes.js';
import noticeRouter from './routes/noticeRoutes.js'
// import eventRoutes from './routes/eventRoutes.js';
import assignmentRoutes from './routes/assignmentRoutes.js';
import feeRoutes from './routes/feeRoutes.js';
import connectDB from './db/connection.js';
import cookieParser from "cookie-parser";
import express from "express";
import cors from 'cors';
import "dotenv/config";
import attendanceRoutes from './routes/attendanceRoutes.js'

const JWT_SECRET=process.env.JWT_SECRET;
const app = express();

app.use(express.json());
app.use(cookieParser());

// app.cors(); // General-- open to all
app.use(cors({  // Specific
  origin:["http://localhost:5173","http://localhost:5174"],
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true,
}));

// Is user logged/ Autherized or not?
// const authenticationMiddleware= async (req,res,next)=>{
//   const {token}=req.cookies; //Extraction
//   if(!token){ // Istoken
//      return res.status(401).json({ message: "Access denied. No token provided." }); 
//   }
//   const decoded= jwt.verify(token,JWT_SECRET);
//   if(!decoded)
//      return res.status(401).json({ message: "Wrong Token" });  

//   const id=decoded._id;
  
//   const isUserFound= await Student.find({_id:id});
//   if(!isUserFound){
//     return res.status(402).json({message:"Account might be deleted"});
//   }
//   next();
// }

app.use("/subject",subjectRoutes);
app.use("/student",studentRoutes);
app.use("/faculty",facultyRoutes);
app.use("/notice",noticeRouter);
app.use("/login",generalRoutes);
app.use("/admin/",adminRegisterRoute);
app.use("/fee",feeRoutes);
app.use("/attendance",attendanceRoutes);
app.use("/assignment",assignmentRoutes);


app.listen(3000, () => {
  connectDB();
  seedingFeeTemplate();
  // deleteFeeTemplateData();
  console.log("Server is listening on 3000");
});

