import mongoose, { Mongoose } from "mongoose";

const subjectSchema=new mongoose.Schema({
   subCode:{
      type:String,
      required:true,
      unique:true,
   },
   subName:{
      type:String,
      required:true,
   },
   department:{
      type:String,
      required:true,
   },
   facultyId:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"Faculty",
   },
   credits:{
      type:Number,
      default:3,
   },
   totalEnrollmentAllowed:{
      type:Number,
      default:60,
   },
   totalEnrollment:{
      type:Number,
      default:0,
   },
   participants:[
      {  studId:{type:mongoose.Schema.Types.ObjectId,ref:"Student"},
         enrolledOn:{type:Date, default:Date.now},         
      }
   ],   
   semesterAllowed:{
      type:[Number],
      required:true,
   },
   startDate:{
      type:Date,
      required:true,
   },
   endDate:{
      type:Date,
   },
   fee:{
      type:Number,
   },
   createdAt:{
      type:Date,
      default:Date.now,
   }
});

const Subject=mongoose.model("Subject",subjectSchema);

export default Subject;