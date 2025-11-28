import mongoose from "mongoose";

const adminSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: true,
    minLength: 3,
    maxLength: 20,
  },
  lastName: {
    type: String,
  },
  phoneNo: {
    type: Number,
    required: true,
    minLength: 10,
    maxLength: 10,
  },
  email: {
    type: String,
    requird: true,
  },
  password: {
    type: String,
    required: true,
    minLength: 6,
  },
  address: {
    type: String,
    required: true,
  },
  employeeId: {
    type: String,
    required: true,
  },
},{timestamps:true});
const Admin = mongoose.model("Admin", adminSchema);

export default Admin;
