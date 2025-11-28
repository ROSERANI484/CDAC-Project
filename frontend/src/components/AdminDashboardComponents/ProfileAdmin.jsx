import { useState } from 'react';
import { User, Mail, Phone, MapPin, BookOpen, Calendar, Hash, Building } from 'lucide-react';


const Profile = () => {

     const studentData = {
    firstName: "John",
    lastName: "Doe",
    email: "john.doe@university.edu",
    phoneNo: "9876543210",
    year: "3rd Year",
    semester: "6th Semester",
    rollNo: "CS2021045",
    address: "123 Main Street, New Delhi",
    depart: "Computer Science"
  };
  return (
    <div className="absolute top-0 left-20 w-80 bg-white rounded-lg shadow-2xl border border-gray-200 z-50 animate-in fade-in slide-in-from-left-2 duration-200">
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-4 rounded-t-lg">
              <div className="flex items-center gap-3">
                <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center text-blue-600 text-xl font-bold">
                  {studentData.firstName[0]}{studentData.lastName[0]}
                </div>
                <div className="text-white">
                  <h3 className="text-lg font-semibold">
                    {studentData.firstName} {studentData.lastName}
                  </h3>
                  <p className="text-sm opacity-90">{studentData.depart}</p>
                </div>
              </div>
            </div>

            {/* Body */}
            <div className="p-4 space-y-3">
              {/* Email */}
              <div className="flex items-start gap-3">
                <Mail className="text-blue-600 mt-0.5 flex-shrink-0" size={18} />
                <div>
                  <p className="text-xs text-gray-500 uppercase font-medium">Email</p>
                  <p className="text-sm text-gray-800">{studentData.email}</p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-3">
                <Phone className="text-blue-600 mt-0.5 flex-shrink-0" size={18} />
                <div>
                  <p className="text-xs text-gray-500 uppercase font-medium">Phone</p>
                  <p className="text-sm text-gray-800">{studentData.phoneNo}</p>
                </div>
              </div>

              {/* Employee ID Number */}
              <div className="flex items-start gap-3">
                <Hash className="text-blue-600 mt-0.5 flex-shrink-0" size={18} />
                <div>
                  <p className="text-xs text-gray-500 uppercase font-medium">Roll Number</p>
                  <p className="text-sm text-gray-800">{studentData.rollNo}</p>
                </div>
              </div>

              {/* Address */}
              <div className="flex items-start gap-3">
                <MapPin className="text-blue-600 mt-0.5 flex-shrink-0" size={18} />
                <div>
                  <p className="text-xs text-gray-500 uppercase font-medium">Address</p>
                  <p className="text-sm text-gray-800">{studentData.address}</p>
                </div>
              </div>
            </div>
        </div>
  )
}

export default Profile
