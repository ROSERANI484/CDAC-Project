import Student from "../db/schema/studentSchema.js";
import FeeTemplate from "../db/schema/feeTemplateSchema.js";
import bcrypt from "bcrypt";
import Fee from "../db/schema/feeSchema.js";

const JWTSecret = process.env.JWT_SECRET;

// Register Student
const studentRegister = async (req, res) => {
  // Extracting user data from req.body
  const {firstName,lastName,phoneNo,email,password,year,semester,rollNo,address, depart, amountPaid, hosteler} = req.body;

  // Checking all fields are provided or not?
  if (!firstName ||  !phoneNo || !email || !password || !year || !semester || !rollNo || !address || !depart || !amountPaid || !hosteler )
       return res.status(402).json({ message: "All fields are required" });

  // Does the email or rollno already present in database
  const isStudentExist = await Student.findOne({
    $or: [{ email }, { rollNo }],
  });

  // If yes
  if (isStudentExist) {
    if (isStudentExist.email === email) {
      return res.status(402).json({ message: "Email already exist"});
    } else if (isStudentExist.rollNo === rollNo) {
      return res.status(402).json({ message: "Roll no. already exist"});
    }
  }

  // Selecting Fee Template
  const selectedFeeTemplate = await FeeTemplate.findOne({
    semester: Number(semester),
  });
  // Making password hashed before saving it.
  const hashedPassword = await bcrypt.hash(password, 10);

  // Saving Student details into Database
  const newStudent = await Student.create({
    firstName,
    lastName,
    phoneNo,
    email,
    password: hashedPassword,
    year,
    semester,
    rollNo,
    address,
    depart,  
  });
  console.log(newStudent);
  const hostelFee = hosteler == "yes" ? 15000 : 0;
  const totalFee = selectedFeeTemplate.totalFee + hostelFee;

  // Creating Student Fee
  const newFee=await Fee.create({
    studentId: newStudent._id, 
    feeTemplate: selectedFeeTemplate._id,
    hostelFee,
    coreSubjects: selectedFeeTemplate.subjects,
    totalFee,
    amountPaid,
    pendingAmount: totalFee - Number(amountPaid),
    status: Number(amountPaid) < totalFee ? "Partial" : "Paid",
    lastUpdated: Date.now(),
  });
  console.log("Fee created for student is: ",newFee);
  // Sending message to frontend that user is registerd successfully
  return res.json({ message: "Student Registered Successfully" });
};

// Delete Student
const studentDelete = async (req, res) => {
  const { id } = req.params;
  if (!id) {
    return res.status(402).json({ message: "Id not sent from frontend" });
  }
  // Checking if Student Exist
  const isStudentExist = await Student.findOneAndDelete({ _id:id });
  if (!isStudentExist) {
    return res
      .status(402)
      .json({ message: "Student with this Id doesn't exist" });
  }

  const deleteFeeStructure=await Fee.findByIdAndDelete({studentId:id});

  return res.status(200).json({ message: "Student Deleted Successfully" });
};

// List of All Students
const allStudentsDetails = async (req, res) => {
  const students = await Student.find().sort({ createdAt: -1 });
  return res.status(200).json({ students });
};

// Student-details
const studentDetails = async (req, res) => {
  const { id } = req.params;
  console.log("id value before is:",id);
  if(!id){
    return res.status(404).json({ message: "id is not present" });
  }
  console.log("id value is:",id);
  const isStudentExist =await Student.findById(id);
  if (!isStudentExist)
    return res.status(404).json({ message: "Student not found" });

  return res.status(200).json({studentDetails:isStudentExist});
};

// Student Logout
const logoutStudent = (req, res) => {
  res.clearCookie("authToken");
  return res.json({
    msg: "Logout Successfully",
  });

};
export { studentRegister, studentDelete, allStudentsDetails,studentDetails, logoutStudent};
