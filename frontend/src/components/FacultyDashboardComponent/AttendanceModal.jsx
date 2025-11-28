import React, { useEffect, useState } from "react";
import { X, Check, AlertCircle, ChevronDown } from "lucide-react";
import axios from 'axios';

export default function AttendanceModal({ students, subjectId }) {
  const [attendance, setAttendance] = useState({});
  const todaysDate = new Date().toLocaleDateString();

  const handleToggleAttendance = (studentId) => {
    setAttendance((prev) => ({
      ...prev,
      [studentId]: !prev[studentId],
    }));
  };

  const handleSubmit = async() => {
    try {
        console.log("data sending ",{attendanceData:attendance,date:todaysDate,subjectId});
        const response=await axios.post("http://localhost:3000/attendance/mark",{attendanceData:attendance,date:todaysDate,subjectId})
        console.log(response.data.message);
    } catch (error) {
        console.log("error in Attendance modal is:",error);
    }
  };

  const presentCount = Object.values(attendance).filter(Boolean).length;

  useEffect(() => {
    if (students && students.length > 0) {
      const initialAttendance = {};
      students.forEach((student) => {
        initialAttendance[student.id] = false; // All marked absent initially
      });
      setAttendance(initialAttendance);
    }
  }, [students]);

  return (
    // <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 flex items-center justify-center p-4">
    <div
      className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden flex flex-col"
      onClick={(e) => e.stopPropagation()}
    >
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-6 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">Mark Attendance</h2>
          <p className="text-blue-100 text-sm mt-1">
            📅{" "}
            {new Date().toLocaleDateString("en-US", {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="overflow-y-auto flex-1">
        <div className="p-6">
          {/* Students Header */}
          <div className="mb-4">
            <h3 className="text-lg font-semibold text-gray-800 mb-3">
              Students ({students?.length})
            </h3>
          </div>

          {/* Students List */}
          <div className="space-y-2">
            {students?.map((student, idx) => (
              // student card
              <div
                key={student._id}
                className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:shadow-md hover:border-blue-300 transition duration-200"
              >
                {/* student info. */}
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-indigo-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-semibold text-sm">
                        {student.firstName[0]}
                        {student.lastName[0]}
                      </span>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">
                        {student.firstName} {student.lastName}
                      </p>
                      <p className="text-xs text-gray-500 mt-0.5">
                        Roll No:{" "}
                        <span className="font-medium">{student.rollNo}</span> |{" "}
                        {student.email}
                      </p>
                    </div>
                  </div>
                </div>
                {/* checkbox */}
                <div className="ml-4">
                  <input
                    type="checkbox"
                    checked={attendance[student?.id] || false}
                    onChange={() => handleToggleAttendance(student.id)}
                    className="w-6 h-6 cursor-pointer appearance-none border-2 border-gray-300 rounded-md checked:bg-green-500 checked:border-green-500 transition"
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Summary Stats */}
          <div className="mt-6 grid grid-cols-3 gap-3">
            <div className="p-4 bg-green-50 rounded-lg border border-green-200">
              <p className="text-xs text-green-600 font-semibold uppercase">
                Present
              </p>
              <p className="text-2xl font-bold text-green-700 mt-1">
                {presentCount}
              </p>
            </div>
            <div className="p-4 bg-red-50 rounded-lg border border-red-200">
              <p className="text-xs text-red-600 font-semibold uppercase">
                Absent
              </p>
              <p className="text-2xl font-bold text-red-700 mt-1">
                {students?.length - presentCount}
              </p>
            </div>
            <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
              <p className="text-xs text-blue-600 font-semibold uppercase">
                Total
              </p>
              <p className="text-2xl font-bold text-blue-700 mt-1">
                {students?.length}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-end gap-3 p-6 border-t border-gray-200 bg-gray-50">
        {/* <button
            disabled={submitting}
            className="px-6 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition font-medium disabled:opacity-50"
          >
            Cancel
          </button> */}
        <button
          onClick={handleSubmit}
          className="px-8 py-2 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg hover:from-green-600 hover:to-green-700 transition font-semibold flex items-center gap-2 disabled:opacity-50 shadow-lg hover:shadow-xl"
        >
          Submit
        </button>
      </div>
    </div>
    // </div>
  );
}
