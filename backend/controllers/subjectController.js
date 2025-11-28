import Attendance from "../db/schema/attendanceSchema.js";
import Subject from "../db/schema/subjectSchema.js";
import Faculty from "../db/schema/facultySchema.js";
import Student from "../db/schema/studentSchema.js";
import Fee from "../db/schema/feeSchema.js";

// Subject Create
const subjectCreate = async (req, res) => {
  const {
    subCode,
    subName,
    facultyId,
    totalEnrollmentAllowed,
    semesterAllowed,
    startDate,
    department,
    endDate,
    fee,
  } = req.body;

  if (
    !subCode ||
    !subName ||
    !facultyId ||
    !department ||
    !totalEnrollmentAllowed ||
    !semesterAllowed ||
    !startDate ||
    !fee
  )
    return res.status(402).json({ message: "All Fields are required" });
  // IsSubjectCode Unique?
  const isSubCodePresent = await Subject.findOne({ subCode });
  if (isSubCodePresent)
    return res.status(402).json({ message: "Subject code already present" });
  // Does Faculty Exist?
  const isFacultyExist = await Faculty.findOne({ employeeId: facultyId });
  if (!isFacultyExist)
    return res.status(402).json({ message: "faculty Id not present" });

  const newSubject=await Subject.create({
    subCode,
    subName,
    department,
    facultyId: isFacultyExist._id,
    totalEnrollmentAllowed,
    semesterAllowed,
    startDate,
    endDate,
    fee,
  });

   await Attendance.create({
    subjectId: newSubject._id,
    facultyId: isFacultyExist._id,
    attendanceList: [] 
  });

  return res
    .status(200)
    .json({ message: "Subject Added Successfully and Attendence Created" });
};

// Subject Delete
const subjectDelete = async (req, res) => {
  const { subCode } = req.params;

  if (!subCode) {
    return res.status(402).json({ message: "Subject code is not provided" });
  }

  const isSubjectPresent = await Subject.findOneAndDelete({ subCode });
  if (!isSubjectPresent)
    return res.status(402).json({ message: "Subject not present" });

  return res.status(200).json({ message: "Subject Deleted" });
};

// Subject Enrollment
const subjectEnrollment = async (req, res) => {
  const { subCode, studId } = req.body;
  if (!subCode || !studId)
    return res.status(401).json({ message: "All Fields are required" });

  //Subject Exist?
  const isSubjectExist = await Subject.findOne({ subCode });
  if (!isSubjectExist)
    return res.status(401).json({ message: "Subject doesn't exist" });

  const isParticipantPresent = isSubjectExist.participants.filter(
    (participant) => participant.studId == studId
  );
  if (isParticipantPresent.length > 0)
    return res.status(401).json({ message: "Already Enrolled" });

  // Adding student in subject's participant array
  isSubjectExist.participants.push({ studId });

  // Fetching student Fee Structure
  const studentFeeStructure = await Fee.findOne({ studentId: studId });
  // Updating Student's extra subject
  studentFeeStructure.extraSubjects.push({
    subjectCode: subCode,
    subjectName: isSubjectExist.subName,
    fee: isSubjectExist.fee,
  });
  // Updating Total Fee
  studentFeeStructure.totalFee += isSubjectExist.fee;
  studentFeeStructure.pendingAmount += isSubjectExist.fee;

  isSubjectExist.save();
  studentFeeStructure.save();

  return res.status(200).json({ message: "Enrolled Successfully" });
};

// Subject Attendence  --- Will do after making the frontend
const subjectAttendence = async (req, res) => {
  const { subId, studAttendence } = req.body;
};
// All Subjects
const allSubjectsDetails = async (req, res) => {
  const subjects = await Subject.find()
    .populate("facultyId")
    .sort({ createdAt: -1 });
  return res.status(200).json({ subjects });
};

// Edit Subject
const editSubjectDetails = async (req, res) => {
  const {
    subCode,
    subName,
    facultyId,
    totalEnrollmentAllowed,
    semesterAllowed,
    startDate,
    department,
    endDate,
    fee,
  } = req.body;

  if (
    !subCode ||
    !subName ||
    !facultyId ||
    !department ||
    !totalEnrollmentAllowed ||
    !semesterAllowed ||
    !startDate ||
    !fee
  )
    return res.status(402).json({ message: "All Fields are required" });

  const isSubjectExist = await Subject.findOne({ subCode });
  if (!isSubjectExist)
    return res.status(402).json({ message: "Subject code not present" });

  const isFacultyExist = await Faculty.findOne({ employeeId: facultyId });
  if (!isFacultyExist)
    return res.status(402).json({ message: "faculty Id not present" });

  isSubjectExist = {
    subCode,
    subName,
    department,
    facultyId: isFacultyExist._id,
    totalEnrollmentAllowed,
    semesterAllowed,
    startDate,
    endDate,
    fee,
  };

  isSubjectExist.save();
};

// Student Participant or not?
const isParticipant=async(req,res)=>{
  const {id}=req.params;
  if(!id){
    return res.status(404).json({ message: "id is not present" });
  }
  const isStudentExist=Student.findById(id);
  if(!isStudentExist)
    return res.status(404).json({ message: "Student not found" });

  const subjectsEnrolledIn=await Subject.find({"participants.studId":id}).populate("facultyId");
  return res.status(200).json({subjectsEnrolledIn});
    
}

// Faculty subjects
const getFacultySubjects = async (req, res) => {
    const { facultyId } = req.params;
    //Find all subjects where this faculty is assigned
    const subjects = await Subject.find({ facultyId })
      .populate("facultyId", "firstName lastName department").populate("participants.studId")

    // If no subjects found
    if (!subjects || subjects.length === 0) {
      return res.status(404).json({ message: "No subjects assigned to this faculty." });
    }
    // Send result
    return res.status(200).json({subjects});

};

export { subjectCreate, subjectDelete, subjectEnrollment, allSubjectsDetails,isParticipant,getFacultySubjects };
