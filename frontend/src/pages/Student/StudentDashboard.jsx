import axios from "axios";
import { BookOpen, User, Award, Clock, Users, Calendar, Bell,Trash2  } from "lucide-react";
import StudLayout from "./StudLayout";
import { useLocation } from "react-router-dom";
import {
  FaClipboardCheck,
  FaBook,
  FaClipboardList,
  FaMoneyBillWave,
  FaMapMarkerAlt,
  FaEdit,
  FaEnvelope,
  FaPhone,
} from "react-icons/fa";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import StudFeeDetails from "../../components/StudentDashboardComponent/StudFeeDetails";

export default function StudentDashboard() {
  const navigate = useNavigate();
  const location = useLocation();
  const { _id } = location.state;
  const userData=location.state;
  const [subjectEnrolled, setSubjectEnrolled] = useState([]);
  const [feeStructure, setFeeStructure] = useState([]);
  const [notices, setNotices] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [openFeeModal, setOpenFeeModal] = useState(false);
  const [assignment, setAssignment] = useState([]);
  console.log("userData is:",userData);
  console.log("id value is:",_id);
  const fetchAllDetails = async () => {
    try {
      const subjectEnrolledData = await axios.get(
        `http://localhost:3000/subject/participant/${_id}`
      );
      const feeStructureData = await axios.get(
        `http://localhost:3000/fee/student-fee-structure/${_id}`
      );
      const noticesData = await axios.get(
        "http://localhost:3000/notice/allNotices"
      );
      const subjectsData = await axios.get(
        "http://localhost:3000/subject/allSubjects"
      );
      const assignmentData=await axios.get(`http://localhost:3000/assignment/all-assignment/${userData._id}`);
      console.log("assignmentData value is:",assignmentData);

      if(subjectEnrolledData.status==200 && feeStructureData.status==200 && noticesData.status==200 && subjectsData.status==200){
        setSubjectEnrolled(subjectEnrolledData.data.subjectsEnrolledIn);
        setFeeStructure(feeStructureData.data.studentFeeStructure);
        setNotices(noticesData.data.notices);
        setSubjects(subjectsData.data.subjects);
        setAssignment(assignmentData.data.assignments);

      }
    } catch (error) {
      console.log("error occured in fetchAllDetails", error);
    }
  };

  useEffect(() => {
    fetchAllDetails();
  }, []);

  const colorMap = {
    exam: "text-red-600 font-semibold",
    holiday: "text-indigo-600 font-semibold",
    event: "text-blue-600 font-semibold",
    fee: "text-purple-600 font-semibold",
    placement: "text-pink-600 font-semibold",
    workshop: "text-yellow-600 font-semibold",
    seminar: "text-orange-600 font-semibold",
  };
  const bgColorMap = {
    exam: "bg-red-100",
    holiday: "bg-green-100",
    event: "bg-blue-100",
    fee: "bg-purple-100",
    placement: "bg-pink-100",
    workshop: "bg-yellow-100",
    seminar: "bg-orange-100",
  };
console.log("assignments",assignment);
  return (
    <StudLayout userData={userData} >
      {/* Top Cards */}
      {/* Welcome section */}
        <div className="mb-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-6 text-white">
        <h2 className="text-3xl font-bold mb-1">Welcome back, {userData.firstName} {userData.lastName}!</h2>
        <p className="text-blue-100">Here's what's happening in college recently.</p>
        </div>
      <div className="flex justify-between gap-6 mb-6">
        {/* Attendence */}
        <div className="bg-white shadow-md rounded-xl p-4 flex items-center sm:flex-row flex-col text-center sm:text-left gap-3 w-60 cursor-pointer"
             onClick={()=>navigate("/student/assignment/all-assignment",{state:{userData,assignment}})}
        >
          <div className="bg-blue-100 p-3 rounded-lg flex-shrink-0">
            <FaClipboardCheck className="text-2xl text-blue-600" />
          </div>
          <div className="flex-1">
            <h5 className="text-sm font-semibold">Assignments</h5>
            <p className="text-lg font-bold">{assignment.length}</p>
          </div>
        </div>
        {/* Subject Enrolled */}
        <div className="bg-white shadow-md rounded-xl p-4 flex items-center sm:flex-row flex-col text-center sm:text-left gap-3 w-60 cursor-pointer"
             onClick={()=>navigate("/student/subjects/enrolled-subjects",{state:userData})}
        >
          <div className="bg-purple-100 p-3 rounded-lg flex-shrink-0">
            <FaBook className="text-2xl text-purple-600" />
          </div>
          <div className="flex-1">
            <h5 className="text-sm font-semibold">Subjects Enrolled</h5>
            <p className="text-lg font-bold">{subjectEnrolled.length}</p>
          </div>
        </div>
        {/* Fee Pending */}
        <div
          onClick={() => setOpenFeeModal(true)}
          className={`bg-white shadow-md rounded-xl p-4 flex items-center sm:flex-row flex-col text-center sm:text-left gap-3 w-60 cursor-pointer`}
        >
          <div className="bg-green-100 p-3 rounded-lg flex-shrink-0">
            <FaClipboardList className="text-2xl text-green-600" />
          </div>
          <div className="flex-1">
            <h5 className="text-sm font-semibold">Fee Pending</h5>
            <p className="text-lg font-bold">
              Rs. {feeStructure?.pendingAmount || 0}
            </p>
          </div>
        </div>
        <div
          className={`fixed ${
            openFeeModal ? "visible" : "hidden"
          } inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50`}
          onClick={() => setOpenFeeModal(false)}
        >
          <StudFeeDetails id={_id} />
        </div>

        {/* Notices */}
        <div
          className="bg-white shadow-md rounded-xl p-4 flex items-center sm:flex-row flex-col text-center sm:text-left gap-3 w-60 cursor-pointer"
          onClick={() => navigate("/student/notice/allNotices",{state:userData})}
        >
          <div className="bg-yellow-100 p-3 rounded-lg flex-shrink-0">
            <Bell className="text-2xl text-yellow-600" />
          </div>
          <div className="flex-1">
            <h5 className="text-sm font-semibold">Notices</h5>
            <p className="text-lg font-bold">{notices.length}</p>
          </div>
        </div>
      </div>

      {/* Assignment + Notices */}
      <div className="flex flex-col lg:flex-row gap-6 mb-6">
        {/* Assignment */}
        <div className="lg:w-1/4 w-full">
           {assignment.slice(0,1).map((assignment) => {              
              return (
                <div
                  key={assignment._id}
                  className="bg-white rounded-xl pb-6 shadow-md hover:shadow-xl transition duration-300 overflow-hidden"
                >
                  {/* Card Header */}
                  <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-4">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <p className="text-blue-100 text-sm font-medium">{assignment.subjectName}</p>
                        <h3 className="text-white font-bold text-lg mt-1">{assignment.title}</h3>
                      </div>
                      <span className="bg-white bg-opacity-20 px-3 py-1 border border-full rounded-full text-white text-xs font-semibold">
                        {assignment.department}
                      </span>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-5 space-y-4">
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div className="bg-gray-50 p-3 rounded-lg">
                        <p className="text-gray-600 text-xs font-semibold">Department</p>
                        <p className="text-gray-800 font-bold">{assignment.department}</p>
                      </div>
                      <div className="bg-gray-50 p-3 rounded-lg flex justify-around ">
                        <div className='mr-2'>
                        <p className="text-gray-600 text-xs font-semibold">Year</p>
                        <p className="text-gray-800 font-bold">{assignment.year}</p>
                        </div>
                        <div>
                        <p className="text-gray-600 text-xs font-semibold">Sem</p>
                        <p className="text-gray-800 font-bold">{assignment.semester}</p>
                        </div>
                      </div>
                    </div>

                    <p className="text-gray-600 text-sm line-clamp-2">{assignment.description}</p>

                    {/* Due Date */}
                    <div className="flex items-center gap-2 p-3 bg-blue-50 rounded-lg">
                      <Clock size={16} className="text-blue-600" />
                      <div className="flex-1">
                        <p className="text-xs text-gray-600">Due: {new Date(assignment.dueDate).toLocaleDateString()}</p>
                      </div>
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div className="flex gap-2 p-4 bg-gray-50 border-t border-gray-100">
                    <button className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium">
                      View Full
                    </button>
                    <button 
                    className="px-3 py-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              );
            })}
        </div>

        {/* Notices */}
        <div className="lg:w-3/4 w-full">
          <div className="bg-white shadow-lg rounded-2xl p-6 w-full">
            <div className="flex justify-between">
                <h3 className="text-lg font-bold text-gray-800 mb-3">
              College Notices & Upcoming Events
            </h3>
            <h3 className="text-blue-500 font-semibold hover:cursor-pointer mr-1"
                onClick={() => navigate("/student/notice/allNotices",{state:userData})}
            >View All</h3>
            </div>
            
            <div className="space-y-2">
              {notices.slice(0, 3).map((notice) => (
                <div
                  key={notice.id}
                  className="py-2 border-l-4 pl-4 border-blue-500 rounded mb-1"
                >
                  <div className="flex justify-between items-start mb-2">
                    <p className="font-semibold text-gray-800">
                      {notice.title}
                    </p>
                    <p
                      className={`${
                        colorMap[notice.category.toLowerCase()] ||
                        "text-green-600"
                      } font-semibold text-sm px-2 py-1 rounded ${
                        bgColorMap[notice.category.toLowerCase()] ||
                        "bg-green-100"
                      }`}
                    >
                      {notice.category}
                    </p>
                  </div>
                  <p className="text-sm line-clamp-2 text-gray-600 mb-2">
                    {notice.description}
                  </p>
                  <p className="text-xs text-gray-500">
                    Date: {new Date(notice.createdAt).toLocaleDateString()}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="w-full flex flex-col lg:flex-row gap-6">
        {/* Assignment */}
        <div className="lg:w-1/4 w-full">
           {assignment.slice(0,1).map((assignment) => {              
              return (
                <div
                  key={assignment._id}
                  className="bg-white rounded-xl pb-20 shadow-md hover:shadow-xl transition duration-300 overflow-hidden"
                >
                  {/* Card Header */}
                  <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-4">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <p className="text-blue-100 text-sm font-medium">{assignment.subjectName}</p>
                        <h3 className="text-white font-bold text-lg mt-1">{assignment.title}</h3>
                      </div>
                      <span className="bg-white bg-opacity-20 px-3 py-1 border border-full rounded-full text-white text-xs font-semibold">
                        {assignment.department}
                      </span>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-5 space-y-4">
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div className="bg-gray-50 p-3 rounded-lg">
                        <p className="text-gray-600 text-xs font-semibold">Department</p>
                        <p className="text-gray-800 font-bold">{assignment.department}</p>
                      </div>
                      <div className="bg-gray-50 p-3 rounded-lg flex justify-around ">
                        <div className='mr-2'>
                        <p className="text-gray-600 text-xs font-semibold">Year</p>
                        <p className="text-gray-800 font-bold">{assignment.year}</p>
                        </div>
                        <div>
                        <p className="text-gray-600 text-xs font-semibold">Sem</p>
                        <p className="text-gray-800 font-bold">{assignment.semester}</p>
                        </div>
                      </div>
                    </div>

                    <p className="text-gray-600 text-sm line-clamp-2">{assignment.description}</p>

                    {/* Due Date */}
                    <div className="flex items-center gap-2 p-3 bg-blue-50 rounded-lg">
                      <Clock size={16} className="text-blue-600" />
                      <div className="flex-1">
                        <p className="text-xs text-gray-600">Due: {new Date(assignment.dueDate).toLocaleDateString()}</p>
                      </div>
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div className="flex gap-2 p-4 bg-gray-50 border-t border-gray-100">
                    <button className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium">
                      View Full
                    </button>
                    <button 
                    className="px-3 py-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              );
            })}
        </div>
        {/* Right Column - Academics */}
        <div className="lg:w-3/4 bg-white rounded-2xl p-6 shadow space-y-4">
          {/* Subjects Open to Enroll */}
          <div className="mt-0" >
            <div className="flex justify-between text-sm border">
            <h3 className="text-lg font-bold text-gray-800 ">
              Subjects Open to Enroll
            </h3>
              <h3 className="text-blue-500 font-semibold hover:cursor-pointer mr-1" 
                  onClick={()=>navigate("/student/subjects/all-subjects",{state:userData})}>
                  View All
              </h3>
            </div>
            {subjects?.slice(0,2)?.map((subject, idx) => (
              <div
                key={idx}
                className="border mb-1 border-slate-200 rounded-xl p-4 hover:border-blue-300 hover:shadow-md transition-all"
              >
                {/* Heading */}
                <div className="flex justify-between w-full">
                  {/* SubName */}
                  <h4 className="font-semibold text-slate-800 mb-1">
                    {subject.subName}
                  </h4>
                  {/* SubCode and Depart */}
                  <div className="flex items-center gap-2 mb-2 ">
                    {/*SubCode  */}
                    <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs font-bold rounded">
                      {subject.subCode}
                    </span>
                    {/* Depart */}
                    <span className="px-2 py-1 bg-slate-100 text-slate-700 text-xs font-semibold rounded">
                      {subject.department}
                    </span>
                  </div>
                </div>
                <div className="flex  items-center gap-2 text-md text-slate-600">
                  <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-600 rounded-full flex items-center justify-center">
                                      <User className="w-5 h-5 text-white" />
                                    </div>
                  <div>
                    <p className="text-xs text-slate-500 font-medium">Instructor</p>
                    <p className="text-sm font-semibold text-slate-800">{subject?.facultyId?.firstName} {subject.facultyId?.lastName}</p>
                  </div>
                  {/* <span>{subject.facultyId.firstName}</span> */}
                </div>
                {/* Credits, Semester, Seats  */}
                <div className="grid grid-cols-3 gap-2 mb-3 mt-3">
                  <div className="bg-blue-50 rounded-lg p-2 text-center">
                    <p className="text-xs text-slate-500">Credits</p>
                    <p className="text-sm font-bold text-slate-800">
                      {subject.credits}
                    </p>
                  </div>
                  <div className="bg-purple-50 rounded-lg p-2 text-center">
                    <p className="text-xs text-slate-500">Semester</p>
                    <p className="text-sm font-bold text-slate-800">
                      {subject.semesterAllowed.join(", ")}
                    </p>
                  </div>
                  <div className="bg-emerald-50 rounded-lg p-2 text-center">
                    <p className="text-xs text-slate-500">Seats</p>
                    <p className="text-sm font-bold text-slate-800">
                      {subject.totalEnrollment}/{subject.totalEnrollmentAllowed}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-xs text-slate-500">
                    <Calendar className="w-3 h-3" />
                    <span>
                      {new Date(subject.startDate).toLocaleDateString()} -{" "}
                      {new Date(subject.endDate).toLocaleDateString()}
                    </span>
                  </div>
                  <button className="px-4 py-1.5 bg-gradient-to-r from-blue-500 to-purple-600 text-white text-xs font-semibold rounded-lg hover:shadow-lg transition-all">
                    Enroll
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </StudLayout>
  );
}
