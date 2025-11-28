import mongoose from "mongoose";

const attendanceSchema = new mongoose.Schema({
  subjectId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Subject",
    required: true,
  },
  facultyId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Faculty",
    required: true,
  },
  attendanceList: [
    {
      date: { type: Date, required: true },
      students: [
        {
          studentId: { type: mongoose.Schema.Types.ObjectId, ref: "Student" },
          present: { type: Boolean, default: false }
        }
      ]
    }
  ]
});

const Attendance = mongoose.model("Attendance", attendanceSchema);
export default Attendance;
