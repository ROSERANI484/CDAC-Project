import Faculty from "../db/schema/facultySchema.js";
import Admin from "../db/schema/adminSchema.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import Student from "../db/schema/studentSchema.js";
import 'dotenv/config';


// Login 
const login =async (req, res) => {
  const { email, password,role } = req.body;
  
  if (!email || !password || !role) {
    return res.status(400).json({ message: "All fields are required" });
  }
  let userData;
  if(role=="Student"){
    // Checking in Student Database
    const isStudentExist = await Student.findOne({ email });
    if (!isStudentExist) 
      return res.status(404).json({ message: "Student with this email doesn't exist" });
    
    userData=isStudentExist;
  }
  else if(role=="Faculty"){
     // Checking in Student Database
    const isFacultyExist = await Faculty.findOne({ email });
    if (!isFacultyExist) {
      return res.status(404).json({ message: "Faculty with this email doesn't exist" });
    }
    userData=isFacultyExist;
  }

  else if(role=="Admin"){
     // Checking in Student Database
    const isAdminExist = await Admin.findOne({ email });
    if (!isAdminExist) {
      return res.status(404).json({ message: "Admin with this email doesn't exist" });
    }
    userData=isAdminExist;
  }

  // Comparing new password with password stored in database
  const isPasswordCorrect = await bcrypt.compare(password, userData.password);
  // If password doesn't match, that is, isPasswordCorrect is false
  if (!isPasswordCorrect) {
    return res.status(401).json({ message: "Password is incorrect" });
  }

  // Creating token 
  const token = jwt.sign({ id: userData._id },process.env.JWT_SECRET,{ expiresIn: "1d" });

  // Storing token in cookie section 
  res.cookie("token", token, {
    httpOnly: true,
    secure: false, // set true if using https
    maxAge: 1000 * 60 * 60 * 24, // 1 day
  });
  console.log("role value is:",role);
  return res.status(200).json({ message: `${role} LoggedIn Successfully`,userData });
};

export {login};