import AdminLayout from "./AdminLayout";
import { FaUsers, FaChalkboardTeacher, FaCalendarAlt } from "react-icons/fa";
import {
  UserRoundPen,
  BookOpen,
  Bell,
  UserRound,
  User,
  Trash2,
  Calendar,
} from "lucide-react";
import FacultyRegister from "../../components/AdminDashboardComponents/FacultyRegisterForm";
import StudRegister from "../../components/AdminDashboardComponents/StudentRegisterForm";
import SubjectForm from "../../components/AdminDashboardComponents/SubjectForm";
import { HiCurrencyRupee } from "react-icons/hi";
import { useEffect, useState } from "react";
import NoticeForm from "../../components/AdminDashboardComponents/NoticeForm";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";

export default function Dashboard() {
  const location = useLocation();
  const [isStudentFormVisible, setIsStudentFormVisible] = useState(false);
  const [isFacultyFormVisible, setIsFacultyFormVisible] = useState(false);
  const [isSubjectFormVisible, setIsSubjectFormVisible] = useState(false);
  const [isNoticeFormVisible, setIsNoticeFormVisible] = useState(false);

  const userData = location.state;
  console.log("location value is:", userData);
  const [students, setStudents] = useState([]);
  const [faculties, setFaculties] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [notices, setNotices] = useState([]);
  const [pendingFeeStudent, setPendingFeeStudent] = useState([]);
  const [totalPendingAmount, setTotalPendingAmount] = useState(0);

  const navigate = useNavigate();

  const fetchDetails = async () => {
    const students = await axios.get(
      "http://localhost:3000/student/allStudents"
    );
    const faculties = await axios.get(
      "http://localhost:3000/faculty/allFaculties"
    );
    const subjects = await axios.get(
      "http://localhost:3000/subject/allSubjects"
    );
    const notices = await axios.get("http://localhost:3000/notice/allNotices");

    const pendingfeeStudentDetails = await axios.get(
      "http://localhost:3000/fee/pending-fees"
    );
    console.log("fee data from backend", pendingfeeStudentDetails);

    setPendingFeeStudent(pendingfeeStudentDetails.data.allPendingFeeStudents);
    setStudents(students.data.students);
    setFaculties(faculties.data.faculties);
    setSubjects(subjects?.data?.subjects);
    setNotices(notices?.data.notices);
  };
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

  useEffect(() => {
    fetchDetails();
  }, []);

  useEffect(() => {
    const amount = pendingFeeStudent.reduce(
      (total, s) => total + s.pendingAmount,
      0
    );
    setTotalPendingAmount(amount);
  }, [pendingFeeStudent]);

  return (
    <AdminLayout userData={userData}>
      {/* <div className="container mx-auto px-1 py-1"> */}

      <div className="mb-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-6 text-white">
        <h2 className="text-2xl font-bold mb-1">
          Welcome back, {userData.firstName} {userData.lastName}!
        </h2>
        <p className="text-blue-100">
          Here's what's happening in College today.
        </p>
      </div>
      <div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 ">
          {/* Total Students */}
          <div
            className="bg-white shadow-md rounded-xl p-4 flex items-center sm:flex-row flex-col text-center sm:text-left gap-3 w-full cursor-pointer"
            onClick={() => navigate("/admin/allStudents", { state: userData })}
          >
            <div className="bg-blue-100 p-3 rounded-lg flex-shrink-0">
              <FaUsers className="text-2xl text-blue-600" />
            </div>
            <div className="flex-1 ">
              <h5 className="text-sm font-semibold">Total Student</h5>
              <p className="text-lg font-bold">{students.length}</p>
            </div>
          </div>

          {/* Total Faculty */}
          <div
            className="bg-white shadow-md rounded-xl p-4 flex items-center sm:flex-row flex-col text-center sm:text-left gap-3 w-full cursor-pointer"
            onClick={() => navigate("/admin/allFaculties", { state: userData })}
          >
            <div className="bg-purple-100 p-3 rounded-lg flex-shrink-0">
              <FaChalkboardTeacher className="text-2xl text-purple-600" />
            </div>
            <div className="flex-1">
              <h5 className="text-sm font-semibold">Total Faculty</h5>
              <p className="text-lg font-bold">{faculties.length}</p>
            </div>
          </div>

          {/* Pending Fees */}
          <div
            className="bg-white shadow-md rounded-xl p-4 flex items-center sm:flex-row flex-col text-center sm:text-left gap-3 w-full cursor-pointer"
            onClick={() => navigate("/admin/pending-fees", { state: userData })}
          >
            <div className="bg-green-100 p-3 rounded-lg flex-shrink-0">
              <HiCurrencyRupee className="text-2xl text-green-600" />
            </div>
            <div className="flex-1">
              <h5 className="text-sm font-semibold">Pending Fee</h5>
              <p className="text-lg font-semibold text-red-600">
                ₹{totalPendingAmount.toLocaleString()}
              </p>
            </div>
          </div>

          {/* Notices */}
          <div
            className="bg-white shadow-md rounded-xl p-4 flex items-center sm:flex-row flex-col text-center sm:text-left gap-3 w-full cursor-pointer"
            onClick={() =>
              navigate("/admin/notice/allNotices", { state: userData })
            }
          >
            <div className="bg-yellow-100 p-3 rounded-lg flex-shrink-0">
              <FaCalendarAlt className="text-2xl text-yellow-600" />
            </div>
            <div className="flex-1">
              <h5 className="text-sm font-semibold">Notices</h5>
              <p className="text-lg font-bold">{notices.length}</p>
            </div>
          </div>
        </div>

        {/* Quick Action Section */}
        <div className="bg-white shadow-md rounded-xl p-6 mt-6 ">
          <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>

          {/* Responsive Grid for Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {/*Uploaded Material*/}
            <button
              className="flex flex-col sm:flex-row items-center justify-center gap-2 bg-blue-100 text-blue-600 font-semibold px-4 py-3 rounded "
              onClick={(e) => {
                setIsStudentFormVisible(true);
                e.stopPropagation();
              }}
            >
              <UserRound className="text-1xl flex-shrink-0" />
              <span className="text-sm text-center">Student Registration</span>
            </button>

            {/*Faculty Registration */}
            <button
              className="flex flex-col sm:flex-row items-center justify-center gap-2 bg-purple-100 text-purple-600 font-semibold px-4 py-3 rounded "
              onClick={(e) => {
                setIsFacultyFormVisible(true);
                e.stopPropagation();
              }}
            >
              <UserRoundPen className="text-1xl flex-shrink-0" />
              <span className="text-sm text-center">Faculty Registration</span>
            </button>

            {/* Subject Registration */}
            <button
              className="flex flex-col sm:flex-row items-center justify-center gap-2 bg-green-100 text-green-600 font-semibold px-4 py-3 rounded "
              onClick={() => {
                setIsSubjectFormVisible(true);
              }}
            >
              <BookOpen className="text-1xl flex-shrink-0" />
              <span className="text-sm text-center">Create Subject</span>
            </button>

            {/* Notice Creation */}
            <button
              className="flex flex-col sm:flex-row items-center justify-center gap-2  bg-yellow-100 text-yellow-600 font-semibold px-4 py-3 rounded "
              onClick={() => setIsNoticeFormVisible(true)}
            >
              <Bell className="text-1xl flex-shrink-0" />
              <span className="text-sm text-center">Publish Notice</span>
            </button>
          </div>
        </div>

        {/* User Management */}
        <div className=" mt-8">
          {/* Table */}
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
                  onClick={() =>
                    navigate("/admin/subject/all-subjects", { state: userData })
                  }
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
      {/* Student Form */}
      <div
        className={`fixed inset-0 flex flex-col pb-10 items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm ${
          isStudentFormVisible ? "visible" : "hidden"
        }`}
        onClick={() => setIsStudentFormVisible(false)}
      >
        <StudRegister />
      </div>
      {/* Faculty Form */}
      <div
        className={`fixed inset-0 flex justify-center items-center bg-black bg-opacity-50 backdrop-blur-sm pb-10 ${
          isFacultyFormVisible ? "visible" : "hidden"
        }`}
        onClick={() => setIsFacultyFormVisible(false)}
      >
        <FacultyRegister />
      </div>

      {/* Subject Form */}
      <div
        className={`fixed inset-0 flex justify-center items-center bg-black bg-opacity-50 backdrop-blur-sm pb-10 ${
          isSubjectFormVisible ? "visible" : "hidden"
        }`}
        onClick={() => setIsSubjectFormVisible(false)}
      >
        <SubjectForm />
      </div>

      {/* Notice Form */}
      <div
        className={`fixed inset-0 flex justify-center items-center bg-black bg-opacity-50 backdrop-blur-sm pb-10 ${
          isNoticeFormVisible ? "visible" : "hidden"
        }`}
        onClick={() => setIsNoticeFormVisible(false)}
      >
        <NoticeForm />
      </div>
    </AdminLayout>
  );
}
