import { FaClipboardList, FaClipboardCheck, FaBook } from "react-icons/fa";
import { useNavigate, useLocation } from "react-router-dom";
import { User, Trash2, Calendar, Bell, UserRoundPen,BookOpen,UserRound, } from "lucide-react";
import Facultylayout from "./FacultyLayout";
import { useEffect, useState } from "react";
import axios from "axios";

export default function Dashboard() {
  const navigate = useNavigate();
  const location = useLocation();
  const userData = location.state;
  const [notices, setNotices] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [instructorOf, setInstructorOf] = useState([]);
  const [assignment, setAssignment] = useState([]);

  const fetchAllDetails = async () => {
    try {
      const noticesData = await axios.get(
        "http://localhost:3000/notice/allNotices"
      );
      const instructorOfData = await axios.get(
        `http://localhost:3000/subject/instructorOf/${userData._id}`
      );
      const subjectsData = await axios.get(
        "http://localhost:3000/subject/allSubjects"
      );
      const assignmentData = await axios.get(
        `http://localhost:3000/assignment/assignedByFaculty/${userData.employeeId}`
      );

      if (
        noticesData.status == 200 &&
        instructorOfData.status == 200 &&
        subjectsData.status == 200 &&
        assignmentData.status == 200
      ) {
        setNotices(noticesData.data.notices);
        setInstructorOf(instructorOfData.data.subjects);
        setSubjects(subjectsData.data.subjects);
        setAssignment(assignmentData.data.allAssignment);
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

  return (
    <>
      <Facultylayout userData={userData}>
        <div className="space-y-6 mr-100">
          {/* Welcome section */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-6 text-white">
            <h2 className="text-2xl font-bold mb-1">
              Welcome back, {userData.firstName} {userData.lastName}!
            </h2>
            <p className="text-blue-100">
              Here's what's happening with your classes today.
            </p>
          </div>

          <div className="flex justify-between gap-6 mb-6">
            {/* Attendence */}
            <div className="bg-white shadow-md rounded-xl p-4 flex items-center sm:flex-row flex-col text-center sm:text-left gap-3 w-60 cursor-pointer">
              <div className="bg-blue-100 p-3 rounded-lg flex-shrink-0">
                <FaClipboardCheck className="text-2xl text-blue-600" />
              </div>
              <div className="flex-1">
                <h5 className="text-md font-semibold">Upload Material</h5>
                <p className="text-lg font-bold"></p>
              </div>
            </div>
            {/* Subject Enrolled */}
            <div
              className="bg-white shadow-md rounded-xl p-4 flex items-center sm:flex-row flex-col text-center sm:text-left gap-3 w-60 cursor-pointer"
              onClick={() =>
                navigate("/faculty/instructorOf", { state: userData })
              }
            >
              <div className="bg-purple-100 p-3 rounded-lg flex-shrink-0">
                <FaBook className="text-2xl text-purple-600" />
              </div>
              <div className="flex-1">
                <h5 className="text-sm font-semibold">Your Subjects</h5>
                <p className="text-lg font-bold">{instructorOf.length}</p>
              </div>
            </div>
            {/* Assignment */}
            <div
              onClick={() => navigate("/faculty/assignment/allAssignment",{state:{userData,assignment}})}
              className={`bg-white shadow-md rounded-xl p-4 flex items-center sm:flex-row flex-col text-center sm:text-left gap-3 w-60 cursor-pointer`}
            >
              <div className="bg-green-100 p-3 rounded-lg flex-shrink-0">
                <FaClipboardList className="text-2xl text-green-600" />
              </div>
              <div className="flex-1">
                <h5 className="text-sm font-semibold">Assignment</h5>
                <p className="text-lg font-bold">{assignment.length}</p>
              </div>
            </div>

            {/* Notices */}
            <div
              className="bg-white shadow-md rounded-xl p-4 flex items-center sm:flex-row flex-col text-center sm:text-left gap-3 w-60 cursor-pointer"
              onClick={() =>
                navigate("/faculty/notice/allNotices", { state: userData })
              }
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

            {/* Notices and Subjects */}
          <div className=" mt-8">
            <div className="min-w-full rounded-lg flex justify-between gap-x-20">
              {/* Recent Notices Body */}
              <div className="w-[50%] bg-white px-5 rounded-lg space-y-2 pb-5 shadow-lg">
                <div className="flex justify-between">
                  <h2 className="text-lg font-semibold mt-5 mb-3">
                    Recent Notices
                  </h2>
                  <h3
                    className="text-blue-500 font-semibold hover:cursor-pointer mr-1 mt-6"
                      onClick={() =>
                        navigate("/admin/notice/allNotices", { state: userData })
                      }
                  >
                    View All
                  </h3>
                </div>
                {/* Notice */}
                {notices.slice(0, 3).map((notice) => (
                  <div
                    key={notice._id}
                    className="py-2 pr-3 border-l-4 pl-4 border-l-blue-500 hover: rounded mb-1 border-t border-t-gray-300 border-r border-r-gray-300 border-b border-b-gray-300 "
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
                    <p className="text-sm line-clamp-3 text-gray-600 mb-2">
                      {notice.description}
                    </p>
                    <p className="text-xs text-gray-500">
                      Date: {new Date(notice.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                ))}
              </div>

              {/* Recent Courses Body */}
              <div className="w-[50%] bg-white px-5 rounded-lg pb-3 shadow-lg">
                <div className="flex justify-between">
                  <h2 className="text-lg font-semibold mt-5 mb-5">
                    Latest Courses
                  </h2>
                  <h3
                    className="text-blue-500 font-semibold hover:cursor-pointer mr-1 mt-5"
                    //   onClick={() =>
                    //     navigate("/admin/subject/all-subjects", { state: userData })
                    //   }
                  >
                    View All
                  </h3>
                </div>
                {/*Subject */}
                {subjects?.slice(0, 2)?.map((subject, idx) => (
                  <div
                    key={idx}
                    className="border mb-2  border-slate-200 rounded-xl p-4 hover:border-blue-300 hover:shadow-md transition-all"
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
                        <p className="text-xs text-slate-500 font-medium">
                          Instructor
                        </p>
                        <p className="text-sm font-semibold text-slate-800">
                          {subject?.facultyId?.firstName}{" "}
                          {subject.facultyId?.lastName}
                        </p>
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
                          {subject.totalEnrollment}/
                          {subject.totalEnrollmentAllowed}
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
                      <button className="px-2 py-2 mt-2  flex rounded-full border hover:border-red-500">
                        <Trash2 className="mr-1" color={`red`} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

           
        </div>
      </Facultylayout>

      
    </>
  );
}
