import Fee from "../db/schema/feeSchema.js";
import Student from "../db/schema/studentSchema.js";

// All Fee Data
const allFeeData=async(req,res)=>{
  const allStudentFeeDetail= await Fee.find().populate("studentId").populate("feeTemplate");
  if(!allStudentFeeDetail)
    return res.status(402).json({message:"No Fee Data"});

  return res.status(200).json(allStudentFeeDetail);
  
} 
// Pending fees Students
const pendingFeeStudents=async(req,res)=>{

  const allPendingFeeStudents=await Fee.find({status:"Partial"}).populate("studentId").populate("feeTemplate");
  if(!allPendingFeeStudents)
    return res.status(402).json({message:"No student with pending fees"});

  return res.status(200).json({allPendingFeeStudents});

}

// Student-fee-structure
const studentFeeStructure=async(req,res)=>{
  const {id}=req.params;
  if(!id){
    return res.status(404).json({ message: "id is not present" });
  }
  const isStudentExist=await Student.findById(id);
  if(!isStudentExist)
    return res.status(404).json({ message: "Student not found" });
  
  const studentFeeStructure=await Fee.findOne({studentId:id}).populate("studentId").populate("feeTemplate");
  return res.status(200).json({studentFeeStructure});

}

// Delete Fee Structure
const deleteStudentFee=async(req,res)=>{ 
  const allFeeStructure=await Fee.find();
  allFeeStructure.map(async(fee)=>{
    const isStudentExist=await Student.findById(fee.studentId);
    if(!isStudentExist){
      await Fee.findByIdAndDelete(fee.studentId);
    }
  })
  return res.json({message:"All deleted"});

}
export {allFeeData, pendingFeeStudents,studentFeeStructure,deleteStudentFee}