import React, { useState } from "react";
import {
  BookOpen,
  User,
  Calendar,
  Users,
  Award,
  Clock,
  Filter,
  Search,
  GraduationCap,
  Trash2,
  Pen,
} from "lucide-react";
import toast from "react-hot-toast";
import axios from "axios";
import SubjectForm from './SubjectForm';

const SubjectCardAdmin = ({ subject }) => {
  
  const [editModal,setEditModal]=useState(false);
  const getAvailabilityColor = (enrolled, total) => {
    const percentage = (enrolled / total) * 100;
    if (percentage >= 90) return "text-red-600 bg-red-50";
    if (percentage >= 70) return "text-amber-600 bg-amber-50";
    return "text-emerald-600 bg-emerald-50";
  };

  // Delete Subject Handler  
  const deleteSubjectHandler=async()=>{
    try {
      const response=await axios.delete(`http://localhost:3000/subject/delete/${subject.subCode}`)
      if(response.status==200)
        toast.success(response.data.message);

    } catch (error) {
      toast.error(error.response.data.message);
      console.log("error is:",error); 
    }
  }
  
  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <>
      <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-slate-200 hover:scale-[1.02]">
        {/* Card Header */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-3 ">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <span className="px-3 py-1 bg-white/20 backdrop-blur-sm text-white text-xs font-semibold rounded-full">
                  {subject.subCode}
                </span>
                <span className="px-3 py-1 bg-white/20 backdrop-blur-sm text-white text-xs font-semibold rounded-full">
                  {subject.department}
                </span>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">
                {subject.subName}
              </h3>
            </div>
            <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>

        {/* Card Body */}
        <div className="p-3 space-y-2">
          {/* Faculty Info */}
          <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-600 rounded-full flex items-center justify-center">
              <User className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-xs text-slate-500 font-medium">Instructor</p>
              <p className="text-sm font-semibold text-slate-800">
                {subject?.facultyId?.firstName} {subject?.facultyId?.lastName}
              </p>
            </div>
          </div>

          {/* Info Grid */}
          <div className="grid grid-cols-2 gap-3">
            <div className="flex items-center gap-2 p-3 bg-blue-50 rounded-xl">
              <Award className="w-5 h-5 text-blue-600" />
              <div>
                <p className="text-xs text-slate-500">Credits</p>
                <p className="text-sm font-bold text-slate-800">
                  {subject.credits}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 p-3 bg-indigo-50 rounded-xl">
              <Clock className="w-5 h-5 text-indigo-600" />
              <div>
                <p className="text-xs text-slate-500">Semester</p>
                <p className="text-sm font-bold text-slate-800">
                  {subject.semesterAllowed.join(", ")}
                </p>
              </div>
            </div>
          </div>

          {/* Enrollment Status */}
          <div className="p-4 bg-gradient-to-r from-slate-50 to-slate-100 rounded-xl">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-slate-600" />
                <span className="text-sm font-medium text-slate-600">
                  Enrollment
                </span>
              </div>
              <span
                className={`px-3 py-1 rounded-full text-xs font-bold ${getAvailabilityColor(
                  subject.totalEnrollment,
                  subject.totalEnrollmentAllowed
                )}`}
              >
                {subject.totalEnrollment}/{subject.totalEnrollmentAllowed}
              </span>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-2">
              <div
                className="bg-gradient-to-r from-blue-500 to-indigo-600 h-2 rounded-full transition-all duration-500"
                style={{
                  width: `${
                    (subject.totalEnrollment / subject.totalEnrollmentAllowed) *
                    100
                  }%`,
                }}
              />
            </div>
          </div>

          {/* Duration */}
          <div className="flex items-center gap-2 text-sm text-slate-600 pt-2 border-t border-slate-200">
            <Calendar className="w-4 h-4" />
            <span>
              {formatDate(subject.startDate)} - {formatDate(subject.endDate)}
            </span>
          </div>

          {/* Enroll Button */}
          <div className="flex justify-between">
           <button className="px-2 py-2 mt-2 text flex rounded-full border hover:border-blue-500"
                   onClick={()=>setEditModal(true)}
           >
              <Pen className="mr-1" color={`blue`} />
            </button>

            <button className="px-2 py-2 mt-2  flex rounded-full border hover:border-red-500"
                    onClick={deleteSubjectHandler}
            >
              <Trash2 className="mr-1" color={`red`} />
            </button>
          </div>
        </div>
      </div>
      {/* Subject Form */}
      <div
        className={`fixed inset-0 z-50 flex justify-center items-center bg-black bg-opacity-50 backdrop-blur-sm pb-10 ${
          editModal ? "visible" : "hidden"
        }`}
        onClick={() => setEditModal(false)}
      >
        <SubjectForm />
      </div>
    </>
  );
};

export default SubjectCardAdmin;
