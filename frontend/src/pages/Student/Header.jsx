import { FaSearch, FaBell,FaUser } from "react-icons/fa";
import {
  GraduationCap,
  Mail,
  Phone,
  Hash,
  Calendar,
  BookOpen,
  MapPin,
  DoorOpen,
  CalendarCheck,
} from "lucide-react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import axios from 'axios';
import ProfileAdmin from "../../components/AdminDashboardComponents/ProfileAdmin";
import { useEffect, useState } from "react";

export default function Header({ id }) {
  console.log("id value in header component is:",id);
  const navigate=useNavigate();
  const [isHovered, setIsHovered] = useState(false);
  const [studentData,setStudentData]=useState([])
  const [studentId,setStudentId]=useState('');  
  
  const fetchStudentDetails=async()=>{
      try {
        console.log("inside fetchStudentDetails",studentId);
        if(studentId){
            const response=await axios.get(`http://localhost:3000/student/student-details/${studentId}`);
            console.log("student details",response.data);
            if(response.status==200)
                setStudentData(response.data.studentDetails);
        }
        
    } catch (error) {
        console.log("error occur",error);
    }
  }

   useEffect(()=>{
    // if(id!==null){
        setStudentId(id)
        fetchStudentDetails();
    // }
  },[studentId])

  const logoutHandler=async()=>{
    try {
      const response=await axios.get(`http://localhost:3000/student/logout`);
        console.log("logout details",response);

      if(response.status==200){
        toast.success(response.data.msg);
        navigate("/");
      }
    } catch (error) {
      console.log("error is",error);
      toast.error(error.response.data.message);
    }
  }

 if(studentData?.length==0){
  return;
 }

  return (
    <div className="w-full bg-white p-2 py-1 flex items-center justify-between shadow-md">
      {/* Search bar */}
      <div className="flex ">
        <div className=" p-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded">
          <GraduationCap color="white" size={30} />
        </div>
        <div className="text-xl text-purple-700 pt-1 font-bold ml-2 ">
          EduManagePro
        </div>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-4 ml-4 sm:gap-2 sm:ml-6">

        {/* Profile Picture */}
        <div>
          <div className="relative">
            <div
              className="relative cursor-pointer"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >

               <div className="flex items-center gap-2 sm:gap-3 p-2 rounded-full hover:bg-gray-50 cursor-pointer group">
                              {/* User Icon with permanent gradient */}
                              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white">
                                <FaUser className="w-4 h-4 sm:w-5 sm:h-5" />
                              </div>
                              <div className="hidden sm:block">
                                <span
                                  className="text-sm sm:text-base font-semibold text-gray-700
                                                group-hover:bg-gradient-to-r group-hover:from-blue-500 
                                                group-hover:to-purple-600 group-hover:bg-clip-text 
                                                group-hover:text-transparent transition-all duration-200"
                                >
                                  {studentData.firstName} {studentData.lastName}
                                </span>
                                <p className="text-xs text-gray-500">Faculty Member</p>
                              </div>
                              {/* Mobile: xs screen */}
                              <span className="sm:hidden text-sm font-semibold text-gray-700">
                                Prof. {studentData.firstName} {studentData.lastName}
                              </span>
                            </div>
            </div>

            {/* Profile Card - Appears on Hover */}
            {isHovered && (
              <div
                className="absolute top-13 right-0 w-80 bg-white rounded-lg shadow-2xl border border-gray-200 z-50 animate-in fade-in slide-in-from-left-2 duration-200"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
              >
                {/* Header */}
                <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-4 rounded-t-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center text-blue-600 text-3xl font-bold">
                      {studentData?.firstName[0]}
                      {studentData?.lastName[0]}
                    </div>
                    <div className="text-white">
                      <h3 className="text-lg font-semibold">
                        {studentData?.firstName} {studentData?.lastName}
                      </h3>
                      <p className="text-sm opacity-90">{studentData.depart}</p>
                    </div>
                  </div>
                </div>

                {/* Body */}
                <div className="p-4 space-y-3">
                  {/* Email */}
                  <div className="flex items-start gap-3">
                    <Mail
                      className="text-blue-600 mt-0.5 flex-shrink-0"
                      size={18}
                    />
                    <div>
                      <p className="text-xs text-gray-500 uppercase font-medium">
                        Email
                      </p>
                      <p className="text-sm text-gray-800">{studentData?.email}</p>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex items-start gap-3">
                    <Phone
                      className="text-blue-600 mt-0.5 flex-shrink-0"
                      size={18}
                    />
                    <div>
                      <p className="text-xs text-gray-500 uppercase font-medium">
                        Phone
                      </p>
                      <p className="text-sm text-gray-800">
                        {studentData?.phoneNo}
                      </p>
                    </div>
                  </div>

                  {/* Roll No Number */}
                  <div className="flex items-start gap-3">
                    <Hash
                      className="text-blue-600 mt-0.5 flex-shrink-0"
                      size={18}
                    />
                    <div>
                      <p className="text-xs text-gray-500 uppercase font-medium">
                        Roll No:
                      </p>
                      <p className="text-sm text-gray-800">
                        {studentData?.rollNo}
                      </p>
                    </div>
                  </div>

                  {/* Year & Semester */}
              <div className="grid grid-cols-2 gap-3">
                <div className="flex items-start gap-2">
                  <Calendar className="text-blue-600 mt-0.5 flex-shrink-0" size={18} />
                  <div>
                    <p className="text-xs text-gray-500 uppercase font-medium">Year</p>
                    <p className="text-sm text-gray-800">{studentData.year}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <BookOpen className="text-blue-600 mt-0.5 flex-shrink-0" size={18} />
                  <div>
                    <p className="text-xs text-gray-500 uppercase font-medium">Semester</p>
                    <p className="text-sm text-gray-800">{studentData.semester}</p>
                  </div>
                </div>
              </div>

                  {/* Joining Date
                  <div className="flex items-start gap-3">
                    <CalendarCheck
                      className="text-blue-600 mt-0.5 flex-shrink-0"
                      size={18}
                    />
                    <div>
                      <p className="text-xs text-gray-500 uppercase font-medium">
                        Joined At
                      </p>
                      <p className="text-sm text-gray-800">
                        {new Date(studentData?.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div> */}

                 {/* Address */}
                  <div className="flex items-start gap-3">
                    <MapPin
                      className="text-blue-600 mt-0.5 flex-shrink-0"
                      size={18}
                    />
                    <div>
                      <p className="text-xs text-gray-500 uppercase font-medium">
                        Address
                      </p>
                      <p className="text-sm text-gray-800">
                        {studentData?.address}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className=" cursor-pointer text-lg rounded-3xl bg-gradient-to-r from-blue-600 to-purple-600  w-10 h-10 flex items-center justify-center text-black hover:text-purple-600 font-semibold"
             onClick={logoutHandler}
        >
          <span><DoorOpen color="white" size={28}/></span>
        </div>
      </div>
    </div>
  );
}



// import { FaBell } from "react-icons/fa";

// export default function Header() {
//     return (
//         <div className="w-full bg-white p-4 flex items-center justify-between shadow-md">
//             {/* Left: Title */}
//             <h3 className="text-2xl font-bold text-gray-800 px-3 py-1 hover:bg-gray-100 rounded cursor-pointer">
//                 Student Dashboard
//             </h3>


//             <div className="flex items-center gap-2 ml-auto pr-4 md:pr-8">
//                 <span className="text-gray-900 text-sm">Daina Hess</span>
//                 <FaBell className="text-gray-600 w-5 h-5 cursor-pointer" />
//             </div>

// </div>
//     );
// }

