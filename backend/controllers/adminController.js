import Admin from "../db/schema/adminSchema.js";
import bcrypt from "bcrypt";
import "dotenv/config";

// Admin Register
const adminRegister = async (req, res) => {
  const { firstName, lastName, phoneNo, email, password, employeeId,address } =
    req.body;
  // All Fields Provided
  if (!firstName || !phoneNo || !email || !password || !employeeId || !address) {
    return res.status(400).json({ message: "All fields are required" });
  }
  // Does Admin Exist?
  const isAdminExist = await Admin.findOne({
    $or: [{ email }, { employeeId }],
  });

  // If yes
  if (isAdminExist) {
    if (isAdminExist.email === email) {
      return res.status(402).json({ message: "Email already exist" });
    } else if (isAdminExist.employeeId === employeeId) {
      return res.status(402).json({ message: "Roll no. already exist" });
    }
  }
  const hashedPassword=await bcrypt.hash(password,10);
  await Admin.create({
    firstName, lastName, phoneNo, email, password:hashedPassword, employeeId,address
  });
  res.json({message:"Registered Successfully"})
};

// Admin details
const adminDetails=async(req,res)=>{
  const {id}=req.params;
  if(!id){
    return res.status(404).json({ message: "id is not present" });
  }
  const isAdminExist =await Admin.findById(id);
  if (!isAdminExist)
    return res.status(404).json({ message: "Admin not found" });

  return res.status(200).json({adminDetails:isAdminExist});
}

// Admin Logout
const logoutAdmin = (req, res) => {

  res.clearCookie("authToken");
  return res.json({
    message: "Logout Successfully",
  });

};

export {adminRegister,adminDetails,logoutAdmin}