import AdminLayout from "../../pages/Admin/AdminLayout";
import { Search, Eye, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import axios from "axios";
import { useLocation } from "react-router-dom";
import StudentFeeStructure from "./StudentFeeStructure";

const PendingFeesDetails = () => {
  const location = useLocation();
  const userData = location.state;
  const [pendingFeeStudent, setPendingFeeStudent] = useState([]);
  const [totalPendingAmount, setTotalPendingAmount] = useState(0);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const fetchPendingFeesDetails = async () => {
    try {
      const response = await axios.get(
        "http://localhost:3000/fee/pending-fees"
      );
      console.log("pending fee data", response.data);
      if (response.status == 200) {
        setPendingFeeStudent(response.data.allPendingFeeStudents);
        console.log(response.data.allPendingFeeStudents);
      }
    } catch (error) {
      toast.error(error.response.data.message);
      console.log("error occured in PendingFeesDetails");
    }
  };
  useEffect(() => {
    fetchPendingFeesDetails();
  }, []);

  const pendingStudentList = pendingFeeStudent.filter(
    (studentFee) =>
      studentFee.studentId?.firstName
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      studentFee.studentId?.lastName
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      studentFee.studentId?.email
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      studentFee.studentId?.rollNo.toLowerCase().includes(searchTerm)
  );

  useEffect(()=>{
    const amount = pendingFeeStudent.reduce(
      (total, s) => total + s.pendingAmount,
      0
    );
    setTotalPendingAmount(amount);
  },[pendingFeeStudent])
  

  return (
    <AdminLayout userData={userData}>
      <div className="p-6 bg-white shadow-lg min-h-screen rounded-lg">
        <div className="max-w-7xl mx-auto">
          {/* Pending Fees Dashboard */}
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-gray-900">
              Pending Fee Dashboard
            </h1>
            <div className="">
              <p className=" mt-1 text-lg text-blue-600">
                <span className="text-gray-600">Total Pending Fees Students: </span>{pendingFeeStudent.length}
              </p>
              <p className="text-red-600 text-lg mt-1">
                <span className="text-gray-600">Total Pending Fees: </span>{totalPendingAmount.toLocaleString()}
              </p>
            </div>
          </div>

          {/* Search Bar */}
          <div className="mb-6">
            <div className="relative  ">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search by name, email"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Pending Fee Table */}
          <div className="max-w-7xl mx-auto">
            <div className="bg-white rounded-lg shadow-md overflow-x-auto border mb-5">
              <table className="min-w-full divide-y divide-gray-200">
                {/* Head */}
                <thead>
                  <tr className="bg-purple-500 text-white">
                    <th className="px-6 py-3 text-left text-[14px] font-semibold uppercase tracking-wider">
                      Name
                    </th>
                    <th className="px-6 py-3 text-left text-[14px] font-semibold uppercase tracking-wider">
                      Email
                    </th>
                    <th className="px-6 py-3 text-left text-[14px] font-semibold uppercase tracking-wider">
                      Phone No.
                    </th>
                    <th className="px-6 py-3 text-left text-[14px] font-semibold uppercase tracking-wider">
                      Total Fee
                    </th>
                    <th className="px-6 py-3 text-left text-[14px] font-semibold uppercase tracking-wider">
                      Paid Amt
                    </th>
                    <th className="px-6 py-3 text-left text-[14px] font-semibold uppercase tracking-wider">
                      Pend. Amt
                    </th>
                    <th className="px-6 py-3 text-left text-[14px] font-semibold uppercase tracking-wider">
                      Paid Date
                    </th>
                    <th className="px-6 py-3 text-[14px] font-semibold uppercase tracking-wider text-center">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {pendingStudentList?.map((student, index) => (
                    <tr
                      key={student._id}
                      className={`${
                        index % 2 === 0 ? "bg-white" : "bg-purple-200"
                      } hover:bg-purple-500`}
                    >
                      <td className="px-6 py-4 whitespace-nowrap text-sm">
                        {student.studentId?.firstName}{" "}
                        {student.studentId?.lastName}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm ">
                        {student.studentId?.email}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm">
                        {student.studentId?.phoneNo}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm">
                        {student?.totalFee}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm  text-green-500 font-semibold">
                        {student?.amountPaid}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-red-500 font-semibold">
                        {student?.pendingAmount}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm ">
                        {new Date(student.lastUpdated).toLocaleDateString()}
                      </td>
                      <td className=" py-4 text-sm flex  justify-around">
                        <button
                          className="text-purple-600 hover:text-blue-800 flex items-center gap-1 "
                          onClick={() => setSelectedStudent(student)}
                        >
                          <Eye />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {pendingFeeStudent.length === 0 && (
              <div className="text-center py-12 text-gray-500">
                No students found
              </div>
            )}
          </div>
        </div>

        {/* Table Data Modal */}
        {/* {selectedStudent && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg p-6 max-w-2xl w-full max-h-96 overflow-y-auto">
              <div className="flex justify-between items-start mb-4">
                <h2 className="text-2xl font-bold">Student Details</h2>
                <button
                  onClick={() => setSelectedStudent(null)}
                  className="text-gray-400 hover:text-gray-600 text-2xl"
                >
                  ×
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600">First Name</p>
                  <p className="font-medium text-gray-900">{selectedStudent.firstName}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Last Name</p>
                  <p className="font-medium text-gray-900">{selectedStudent.lastName}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Roll Number</p>
                  <p className="font-medium text-gray-900">{selectedStudent.rollNo}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Email</p>
                  <p className="font-medium text-gray-900">{selectedStudent.email}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Phone Number</p>
                  <p className="font-medium text-gray-900">{selectedStudent.phoneNo}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Department</p>
                  <p className="font-medium text-gray-900">{selectedStudent.department}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Year</p>
                  <p className="font-medium text-gray-900">{selectedStudent.year}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Semester</p>
                  <p className="font-medium text-gray-900">{selectedStudent.semester}</p>
                </div>
                <div className="col-span-2">
                  <p className="text-sm text-gray-600">Address</p>
                  <p className="font-medium text-gray-900">{selectedStudent.address}</p>
                </div>
              </div>

              <div className="mt-6 flex justify-end">
                <button
                  onClick={() => setSelectedStudent(null)}
                  className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}  */}

        {selectedStudent && (
          <div
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
            onClick={() => {
              setSelectedStudent(false);
              console.log("clicking");
            }}
          >
            <StudentFeeStructure studentFeeStructure={selectedStudent} />
          </div>
        )}
      </div>
    </AdminLayout>
  );
};

export default PendingFeesDetails;
