import Faculty from "../db/schema/facultySchema.js";
import jwt from "jsonwebtoken";
import bcrypt from 'bcrypt';
import "dotenv/config";
const JWTSecret = process.env.JWT_SECRET;


// faculty Login ---- No need----
const facultyLogin= async (req, res) => {

  const { email, password } = req.body;

  if (!email || !password)
    return res.status(200).json({ message: "All fields are required" });

  const isFacultyExist = await Faculty.findOne({ email });
  if (!isFacultyExist) {
    return res.status(402).json({ message: "Faculty with this email don't exist" });
  }
  const isPasswordCorrect = await bcrypt.compare(password,isFacultyExist.password);
  if (!isPasswordCorrect)
    return res.status(402).json({ message: "Password is incorrect" });

  const token = jwt.sign({ id: isFacultyExist._id }, JWTSecret, {expiresIn: "1d"});

  res.cookie("token", token, {
    httpOnly: true,
    secure: false, // set true if using https
    maxAge: 1000 * 60 * 60 * 24, // 1 day in ms
  });

  res.status(200).json({ message: "Faculty LoggedIn Successfully" });
};

// Faculty register
const facultyRegister=async (req, res) => {

  const {firstName,lastName,phoneNo,email,password,department,employeeId,subjects, address} = req.body;

  if (!firstName ||!phoneNo || !address ||!email || !password || !department ||!employeeId ||!subjects)
    return res.json({ message: "All fields are required" });

  const isFacultyExist = await Faculty.findOne({
    $or: [{ email }, { employeeId }],
  });

  if (isFacultyExist) {
    if (isFacultyExist.email === email) {
      return res.json({ message: "Email already exist"});
    } else if (isFacultyExist.employeeId === employeeId) {
      return res.json({ message: "EmployeeId no. already exist" });
    }
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const newFaculty = await Faculty.create({
    firstName,
    lastName,
    address,
    phoneNo,
    email,
    password: hashedPassword,
    department,
    employeeId,
    subjects,
  });
  return res.json({ message: "Faculty has been created successfully" });
};

// Faculty Delete
const facultyDelete =async (req, res) => { 
  const {id}=req.params;
  if(!id){
    return res.status(402).json({ message: "Id not sent from frontend" });
  }
  // Checking if Faculty Exist
  const isFacultyExist = await Faculty.findOneAndDelete({ _id:id});
  if (!isFacultyExist) {
    return res.status(402).json({ message: "Faculty with this Id doesn't exist" });
  }
  return res.status(200).json({ message: "Faculty Deleted Successfully" });
};

// All Faculties
const allFacultyDetails=async(req,res)=>{
  const faculties=await Faculty.find().sort({ createdAt: -1 });
  return res.status(200).json({faculties});
}

// Faculty details
const facultyDetails=async(req,res)=>{
  const {id}=req.params;
  if(!id){
    return res.status(404).json({ message: "id is not present" });
  }
  const isFacultyExist =await Faculty.findById(id);
  if (!isFacultyExist)
    return res.status(404).json({ message: "Faculty not found" });

  return res.status(200).json({facultyDetails:isFacultyExist});
}


// Faculty Logout
const logoutFaculty = (req, res) => {
  res.clearCookie("authToken");
  return res.json({
    msg: "Logout Successfully",
  });

};

export {facultyLogin,facultyRegister,facultyDelete,allFacultyDetails,logoutFaculty,facultyDetails};