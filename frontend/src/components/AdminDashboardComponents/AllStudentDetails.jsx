import { useEffect, useState } from "react";
import { Search, Eye, Trash2 } from "lucide-react";
import axios from "axios";
import AdminLayout from "../../pages/Admin/AdminLayout";
import { useLocation } from "react-router-dom";
import toast from 'react-hot-toast'

const AllStudentDetails = () => {
  // Sample student data - replace with your API data
  const [students, setStudents] = useState([]);
  const location=useLocation();
  const userData=location.state;

  const fetchAllStudentDetails = async () => {
    const response = await axios.get("http://localhost:3000/student/allStudents/");
    setStudents(response.data.students);
  };

  useEffect(() => {
    fetchAllStudentDetails();
  }, []);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStudent, setSelectedStudent] = useState(null);

  const deleteStudentHandler=async(id)=>{
    try {
      const response=await axios.delete(`http://localhost:3000/student/delete/${id}`)
      if(response.status==200){
        toast.success(response.data.message);
      }
    } catch (error) {
      console.log("error in AllStudentDetails component",error);
    }
  }

  // Filter students based on search
  const filteredStudents = students.filter(
    (student) =>
      student.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.rollNo.includes(searchTerm)
  );
  return (
    <AdminLayout userData={userData}>
      <div className="p-6 bg-white shadow-lg min-h-screen pb-10">
        <div className="max-w-7xl mx-auto">
          {/* Student Dashboard */}
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-gray-900">
              Student Dashboard
            </h1>
            <p className="text-gray-600 mt-1">
              Total Students: {students.length}
            </p>
          </div>

          {/* Search Bar */}
          <div className="mb-6">
            <div className="relative ">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search by name, email or roll no ...."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Students Table */}
          <div className="max-w-7xl mx-auto">
            <div className="bg-white rounded-lg shadow-md overflow-x-auto ">
              <table className="min-w-full divide-y divide-gray-200">
                {/* Head */}
                <thead>
                  <tr className="bg-purple-500 text-white">
                    <th className="px-6 py-3 text-left text-[14px] font-semibold  uppercase tracking-wider">
                      Roll No
                    </th>
                    <th className="px-6 py-3 text-left text-[14px] font-semibold  uppercase tracking-wider">
                      Name
                    </th>
                    <th className="px-6 py-3 text-left text-[14px] font-semibold  uppercase tracking-wider">
                      Email
                    </th>
                    <th className="px-6 py-3 text-left text-[14px] font-semibold  uppercase tracking-wider">
                      Phone
                    </th>
                    <th className="px-6 py-3 text-left text-[14px] font-semibold  uppercase tracking-wider">
                      Department
                    </th>
                    <th className="px-6 py-3 text-left text-[14px] font-semibold  uppercase tracking-wider">
                      Year/Sem
                    </th>
                    <th className="px-6 py-3 text-left text-[14px] font-semibold  uppercase tracking-wider">
                      Address
                    </th>
                    <th className="px-6 py-3 text-left text-[14px] font-semibold  uppercase tracking-wider">
                      Action
                    </th>
                  </tr>
                </thead>
                {/* Body */}
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredStudents.map((student,index) => (
                    <tr key={student._id} className={`${index % 2 === 0 ? "bg-white" : "bg-purple-200"} hover:bg-purple-500`}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {student.rollNo}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {student.firstName} {student.lastName}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm">
                        {student.email}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm">
                        {student.phoneNo}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm">
                        {student.depart}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm">
                        Year {student.year} / Sem {student.semester}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm">
                        {student.address}
                      </td>
                      <td className=" py-4 text-sm flex justify-around">
                        <button className="p-3 flex items-center gap-1 "
                                onClick={()=>deleteStudentHandler(student._id)}
                        >
                          <Trash2 color="red" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {filteredStudents.length === 0 && (
              <div className="text-center py-12 text-gray-500">
                No students found
              </div>
            )}
          </div>
        </div>
      </div>
     </AdminLayout>
  );
};

export default AllStudentDetails;
