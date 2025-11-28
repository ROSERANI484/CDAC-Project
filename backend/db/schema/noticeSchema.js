import mongoose from "mongoose";

const noticeSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    minLength: 10,
  },
  description: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    enum: ["General", "Exam", "Holiday", "Event", "Fee", "Placement","Workshop","Seminar"],
    default: "General",
  },
  department: {
    type: String,
    default: "All",
  },
},{timestamps:true});

const Notice = mongoose.model("Notice", noticeSchema);

export default Notice;
