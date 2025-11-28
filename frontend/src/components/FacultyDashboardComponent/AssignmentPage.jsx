import { useState } from 'react';
import { Search, Filter, Calendar, Clock, BookOpen, Trash2, Edit2, Plus } from 'lucide-react';
import FacultyLayout from '../../pages/Faculty/FacultyLayout';
import { useLocation } from 'react-router-dom';
import AssignmentModal from "../../components/FacultyDashboardComponent/AssignmentModal";
import axios from 'axios';
import toast from 'react-hot-toast';


export default function AssignmentsPage() {
  const [filteredAssignments, setFilteredAssignments] = useState([]);
  const [showAssignmentModal, setShowAssignmentModal] = useState(false);

  const location=useLocation();
  console.log("location.state value in",location.state);
  const {userData,assignment}=location.state;
  console.log("userData:",userData);
  console.log("assignment:",assignment);

  const deleteHandler=async(id)=>{
    try {
      const response=await axios.delete(`http://localhost:3000/assignment/delete/${id}`)
      console.log(response);
      if(response.status==200){
        toast.success(response.data.message);
      }
    } catch (error) {
      console.log("error occur in AssignmentsPage ",error);
    }
  }

  return (
    <FacultyLayout userData={userData}>
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-700 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex justify-between items-start mb-8">
            <div>
              <h1 className="text-4xl font-bold mb-2">Assignments</h1>
              <p className="text-blue-100">Manage and track all course assignments</p>
            </div>
            <button onClick={()=>setShowAssignmentModal(true)}
            className="flex items-center gap-2 px-6 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition shadow-lg">
              <Plus size={20} />
              New Assignment
            </button>
          </div>

        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {assignment?.map((assignment) => {              
              return (
                <div
                  key={assignment._id}
                  className="bg-white rounded-xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden"
                >
                  {/* Card Header */}
                  <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-4">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <p className="text-blue-100 text-sm font-medium">{assignment.subjectName}</p>
                        <h3 className="text-white font-bold text-lg mt-1">{assignment.title}</h3>
                      </div>
                      <span className="bg-white bg-opacity-20 px-3 py-1 border border-full rounded-full text-white text-xs font-semibold">
                        {assignment.department}
                      </span>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-5 space-y-4">
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div className="bg-gray-50 p-3 rounded-lg">
                        <p className="text-gray-600 text-xs font-semibold">Department</p>
                        <p className="text-gray-800 font-bold">{assignment.department}</p>
                      </div>
                      <div className="bg-gray-50 p-3 rounded-lg flex justify-around ">
                        <div className='mr-2'>
                        <p className="text-gray-600 text-xs font-semibold">Year</p>
                        <p className="text-gray-800 font-bold">{assignment.year}</p>
                        </div>
                        <div>
                        <p className="text-gray-600 text-xs font-semibold">Sem</p>
                        <p className="text-gray-800 font-bold">{assignment.semester}</p>
                        </div>
                      </div>
                    </div>

                    <p className="text-gray-600 text-sm line-clamp-2">{assignment.description}</p>

                    {/* Due Date */}
                    <div className="flex items-center gap-2 p-3 bg-blue-50 rounded-lg">
                      <Clock size={16} className="text-blue-600" />
                      <div className="flex-1">
                        <p className="text-xs text-gray-600">Due: {new Date(assignment.dueDate).toLocaleDateString()}</p>
                      </div>
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div className="flex gap-2 p-4 bg-gray-50 border-t border-gray-100">
                    <button className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium">
                      View Full
                    </button>
                    <button onClick={()=>deleteHandler(assignment._id)}
                    className="px-3 py-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        
      </div>
    </div>
    {showAssignmentModal ? (
        <div
          className="fixed inset-0 bg-black bg-opacity-40 backdrop-blur-sm flex items-center justify-center p-4 z-50"
          onClick={() => setShowAssignmentModal(false)}
        >
          <AssignmentModal />
        </div>
      ) : null}
    </FacultyLayout>

  );
}