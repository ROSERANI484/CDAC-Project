import { useEffect, useState } from "react";
import { Search, Eye,Trash2 } from "lucide-react";
import axios from "axios";
import AdminLayout from "../../pages/Admin/AdminLayout";
import { useLocation } from "react-router-dom";
import toast from "react-hot-toast";

const AllFacultiesDetails = () => {
  const location=useLocation();
  const userData=location.state;
  const [faculties, setFaculties] = useState([]);

  // Fetch Faculties Detials
  const fetchAllFacultiesDetails = async () => {
    try {
      const response = await axios.get(
        "http://localhost:3000/faculty/allFaculties"
      );
      if(response.status==200)
      setFaculties(response.data.faculties);
      
    } catch (error) {
      console.log("error in all faculties details",error);
    }
  };
  // Delete Student Handler
  const deleteFacultyHandler=async(id)=>{
    try {
      const response=await axios.delete(`http://localhost:3000/faculty/delete/${id}`)
      if(response.status==200){
        toast.success(response.data.message);
      }
    } catch (error) {
      console.log("error in AllStudentDetails component",error);
    }
  }

  useEffect(() => {
    fetchAllFacultiesDetails();
  }, []);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedFaculty, setSelectedFaculty] = useState(null); 

  // Filter faculties based on search
  const filteredFaculties = faculties.filter(
    (faculty) =>
      faculty.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      faculty.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      faculty.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      faculty.employeeId.toLowerCase().includes(searchTerm)
  );
  console.log("filtered Student are called");
  return (
    <AdminLayout userData={userData}>    
      <div className="p-6 bg-white shadow-lg min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Student Dashboard */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900">
            Faculty Dashboard
          </h1>
          <p className="text-gray-600 mt-1">
            Total Faculties: {faculties.length}
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by first name, email or Employee ID ...."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Faculties Table */}
        <div className="max-w-7xl mx-auto">
          <div className="bg-white rounded-lg shadow-md overflow-x-auto ">
            <table className="min-w-full divide-y divide-gray-200">
              {/* Head */}
              <thead>
                <tr className="bg-purple-500 text-white ">
                  <th className="px-6 py-3 text-left text-[14px] font-semibold uppercase tracking-wider">
                    Emp ID
                  </th>
                  <th className="px-6 py-3 text-left text-[14px] font-semibold uppercase tracking-wider">
                    Name
                  </th>
                  <th className="px-6 py-3 text-left text-[14px] font-semibold uppercase tracking-wider">
                    Email
                  </th>
                  <th className="px-6 py-3 text-left text-[14px] font-semibold uppercase tracking-wider">
                    Phone
                  </th>
                  <th className="px-6 py-3 text-left text-[14px] font-semibold uppercase tracking-wider">
                    Department
                  </th>
                  <th className="px-6 py-3 text-left text-[14px] font-semibold uppercase tracking-wider">
                    Subjects
                  </th>
                  <th className="px-6 py-3 text-left text-[14px] font-semibold uppercase tracking-wider">
                    Address
                  </th>
                  <th className="px-6 py-3 text-left text-[14px] font-semibold uppercase tracking-wider">
                    Action
                  </th>
                </tr>
              </thead>
              {/* Body */}
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredFaculties.map((faculty,index) => (
                  <tr key={faculty._id} className={`${index % 2 === 0 ? "bg-white" : "bg-purple-200"} hover:bg-purple-500`}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {faculty.employeeId}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {faculty.firstName} {faculty.lastName}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      {faculty.email}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      {faculty.phoneNo}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      {faculty.department}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                        {faculty.subjects.map((subject)=>{return ` ${subject}`})}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm ">
                      {faculty.address}
                    </td>
                    <td className=" py-4 text-sm flex justify-around">
                      <button
                        onClick={() => deleteFacultyHandler(faculty._id)}
                        className="text-blue-600 hover:text-blue-800 flex items-center gap-1 "
                      >
                        <Trash2 color="red" />
                        
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredFaculties.length === 0 && (
            <div className="text-center py-12 text-gray-500">
              No faculties found
            </div>
          )}
        </div>
      </div>
    </div>
    </AdminLayout>
  );
};

export default AllFacultiesDetails;
