import React from 'react'
import { BookOpen, User, Calendar, Users, Award, Clock, Filter, Search, GraduationCap } from 'lucide-react';
import toast from 'react-hot-toast';
import axios from 'axios';

const SubjectCard = ({subject,studId}) => {

    // const isStudentEnrolled=
 const getAvailabilityColor = (enrolled, total) => {
    const percentage = (enrolled / total) * 100;
    if (percentage >= 90) return 'text-red-600 bg-red-50';
    if (percentage >= 70) return 'text-amber-600 bg-amber-50';
    return 'text-emerald-600 bg-emerald-50';
  };

  // Enroll Subject Handler
    const enrollSubjectHandler=async(subCode)=>{
        console.log("id is:",studId);
      try {
        const response=await axios.post("http://localhost:3000/subject/enroll",{studId,subCode});
      if(response.status==200){
        toast.success(response.data.message);
      }
      console.log("response of enroll",response);
      } catch (error) {
        toast.error(error.response);
        console.log("error occur in  enroll Subject",error);
      }
      
    }

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  }

  const isStudentEnrolled=subject.participants.filter((participant)=>{
    if(participant.studId==studId) 
      return true;
  });
  
  return (
    <>
            <div  className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-slate-200 hover:scale-[1.02]">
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
                    <h3 className="text-xl font-bold text-white mb-2">{subject.subName}</h3>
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
                    <p className="text-sm font-semibold text-slate-800">{subject?.facultyId?.firstName} {subject?.facultyId?.lastName}</p>
                  </div>
                </div>

                {/* Info Grid */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="flex items-center gap-2 p-3 bg-blue-50 rounded-xl">
                    <Award className="w-5 h-5 text-blue-600" />
                    <div>
                      <p className="text-xs text-slate-500">Credits</p>
                      <p className="text-sm font-bold text-slate-800">{subject.credits}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 p-3 bg-indigo-50 rounded-xl">
                    <Clock className="w-5 h-5 text-indigo-600" />
                    <div>
                      <p className="text-xs text-slate-500">Semester</p>
                      <p className="text-sm font-bold text-slate-800">{subject.semesterAllowed.join(', ')}</p>
                    </div>
                  </div>
                </div>

                {/* Enrollment Status */}
                <div className="p-4 bg-gradient-to-r from-slate-50 to-slate-100 rounded-xl">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Users className="w-5 h-5 text-slate-600" />
                      <span className="text-sm font-medium text-slate-600">Enrollment</span>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${getAvailabilityColor(subject.totalEnrollment, subject.totalEnrollmentAllowed)}`}>
                      {subject.totalEnrollment}/{subject.totalEnrollmentAllowed}
                    </span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-blue-500 to-indigo-600 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${(subject.totalEnrollment / subject.totalEnrollmentAllowed) * 100}%` }}
                    />
                  </div>
                </div>

                {/* Duration */}
                <div className="flex items-center gap-2 text-sm text-slate-600 pt-2 border-t border-slate-200">
                  <Calendar className="w-4 h-4" />
                  <span>{formatDate(subject.startDate)} - {formatDate(subject.endDate)}</span>
                </div>

                {/* Enroll Button */}
                <button className={`w-full py-3 text-white font-semibold rounded-xl hover:shadow-lg transition-all duration-200 ${isStudentEnrolled.length>0?"bg-green-600":" bg-gradient-to-r from-blue-500 to-indigo-600"} hover:scale-[1.02]`}
                        onClick={()=>enrollSubjectHandler(subject.subCode)}
                >
                 {/* {isStudentEnrolled?"Enrolled":"Enroll Now"} */}
                 {isStudentEnrolled.length>0?"Enrolled":"Enroll Now"}
                </button>
              </div>
            </div>
          </>
  )
}

export default SubjectCard;
