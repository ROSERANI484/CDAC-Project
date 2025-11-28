import Assignment from "../db/schema/assignmentSchema.js";
import Faculty from "../db/schema/facultySchema.js";
import Student from "../db/schema/studentSchema.js";

// create Assignment
const createAssignment = async (req, res) => {
  const {
    subjectName,
    department,
    year,
    semester,
    title,
    description,
    dueDate,
    attachments,
    employeeId
  } = req.body;

  if (!subjectName || !department || !year || !semester || !title || !description || !dueDate|| !employeeId)
    return res.status(400).json({ message: "All fields are required" });

  const isFacultyExist=await Faculty.findOne({employeeId});
  if(!isFacultyExist){
    return res.status(400).json({ message: "Faculty Id doesn't exist" });
  }

  const newAssignment = await Assignment.create({
    subjectName,
    department,
    year,
    semester,
    title,
    description,
    dueDate,
    attachments,
    employeeId,
  });

  return res.json({ message: "Assignment created successfully", newAssignment });
};

// Assignments for students
const getAssignmentsForStudent = async (req, res) => {
  const {id} = req.params;
  const isStudentExist=await Student.findById(id);
  
  if(!isStudentExist)
    return res.status(404).json({ message: "Student not found"});

  const assignments = await Assignment.find({year:isStudentExist.year, semester:isStudentExist.semester});
  
  return res.json({assignments});
};

// Assignment by each faculty
const facultyAssignment = async (req, res) => {
  const {employeeId} = req.params;

  const allAssignment=await Assignment.find({employeeId});

  return res.json({allAssignment});
  
};

// Delete Assignment
const deleteAssignment = async (req, res) => {
  const { id } = req.params;

  const assignment = await Assignment.findByIdAndDelete(id);
  if (!assignment)
    return res.status(404).json({ message: "Assignment not found" });

  return res.json({ message: "Assignment deleted successfully" });
};

export {createAssignment,getAssignmentsForStudent,deleteAssignment,facultyAssignment}