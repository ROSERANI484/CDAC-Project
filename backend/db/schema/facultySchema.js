import mongoose from "mongoose";

const facultySchema = new mongoose.Schema({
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
  },
  email: {
    type: String,
    requird: true,
  },
  password: {
    type: String,
    required: true,
    minLength: 6,
    // select:false,
  },
  address:{
    type:String,
    required:true,
  },
  department: {
    type: String,
    required: true,
  },
  employeeId: {
    type: String,
    required: true,
  },
  subjects: {
    type: [String], // 👈 this makes it an array of strings
    requird: true,
  },
});
const Faculty = mongoose.model("Faculty", facultySchema);

export default Faculty;
