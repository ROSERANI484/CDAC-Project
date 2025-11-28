import Attendance from "../db/schema/attendanceSchema.js";

export const markAttendance = async (req, res) => {
    const { subjectId, date, attendanceData } = req.body; 

    console.log(attendanceData);
    // attendanceData = [{ studentId, present }, ...]
    const attendance = await Attendance.findOne({ subjectId });
    if (!attendance)
      return res.status(404).json({ message: "Attendance record not found" });

    // Check if attendance already exists for this date
    const isDateExist = attendance.attendanceList.some(
      (record) => record.date.toDateString() === new Date(date).toDateString()
    );
    if (isDateExist)
      return res
        .status(400)
        .json({ message: "Attendance for this date already marked" });


    const cleanAttendanceData = Object.fromEntries(
  Object.entries(attendanceData).filter(([key]) => attendanceData.hasOwnProperty(key))
);

    // Push new day's data
    attendance.attendanceList.push({
      date: new Date().toISOString(),
      students: cleanAttendanceData,
    });

    await attendance.save();

    res.status(200).json({ message: "Attendance marked successfully" });
 
};

export const getSubjectAttendance = async (req, res) => {
  try {
    const { subjectId } = req.params;

    const attendance = await Attendance.findOne({ subjectId })
      .populate("attendanceList.students.studentId", "firstName lastName rollNo");

    if (!attendance)
      return res.status(404).json({ message: "No attendance record found" });

    res.status(200).json(attendance);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

export const getStudentAttendance = async (req, res) => {
  try {
    const { studentId } = req.params;

    // Find all attendance docs where this student is listed
    const attendanceRecords = await Attendance.find({
      "attendanceList.students.studentId": studentId,
    })
      .populate("subjectId", "subCode subName")
      .lean();

    // Calculate present count per subject
    const result = attendanceRecords.map((record) => {
      const totalDays = record.attendanceList.length;
      let presentDays = 0;

      record.attendanceList.forEach((day) => {
        const studentData = day.students.find(
          (s) => s.studentId.toString() === studentId
        );
        if (studentData && studentData.present) presentDays++;
      });

      const percentage = ((presentDays / totalDays) * 100).toFixed(2);

      return {
        subject: record.subjectId,
        totalDays,
        presentDays,
        percentage,
      };
    });

    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
