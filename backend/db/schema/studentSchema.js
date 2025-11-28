import mongoose from "mongoose";

const studentSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: true,
    minLength:3,
    maxLength:20,
  },
  lastName: {
    type: String,
  },
  phoneNo: {
    type: Number,
    required: true,
    minLength:10,
    maxLength:10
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
  year: {
    type: String,
    required: true,
  },
  semester: {
    type: String,
    required: true,
  },
  rollNo: {
    type: String,
    required: true,
  },
  address: {
    type: String,
    required: true,
  },
  depart: {
    type: String,
    required: true,
  },

});

const Student = mongoose.model("Student",studentSchema); //--> Model 
export default Student;
