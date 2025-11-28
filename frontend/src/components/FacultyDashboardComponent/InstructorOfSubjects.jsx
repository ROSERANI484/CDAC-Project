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
} from "lucide-react";
import { useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import InstructorOfsubjectsCard from "../FacultyDashboardComponent/InstructorOfSubjectsCard";
import FacultyLayout from "../../pages/Faculty/FacultyLayout";

export default function IntructorOfSubjects() {

  const [filterDept, setFilterDept] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [subjects, setSubjects] = useState([]);
  const location = useLocation();
  const userData = location.state;
  const id=userData._id;

  // All Subject Fetch  
  const fetchSubjectDetails = async () => {
    try {
      const instructorOfSubjects = await axios.get(`http://localhost:3000/subject/instructorOf/${id}`);
      console.log("Instructor of subjects:", instructorOfSubjects);
      if (instructorOfSubjects.status == 200) {
        setSubjects(instructorOfSubjects.data.subjects);
      }
    } catch (error) {
      console.log("erorr occur in Subject Body Component", error);
    }
  };

  useEffect(() => {
    fetchSubjectDetails();
  }, []);

  const departments = [
    "All",
    "Computer Science",
    "Electrical",
    "Civil",
    "Mechanical",
  ];

  const filteredSubjects = subjects?.filter((sub) => {
    const matchesSearch =
      sub.subName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      sub.subCode.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDept = filterDept === "All" || sub.department === filterDept;
    return matchesSearch && matchesDept;
  });
  console.log("userData is Subject Body is:", userData);
  return (
    <FacultyLayout userData={userData}>
      <div className="min-h-screen bg-white shadow-lg rounded-lg p-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                <GraduationCap className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-slate-800">
                  Your Subjects
                </h1>
                <p className="text-slate-600">
                  Browse and explore available courses
                </p>
              </div>
            </div>
          </div>

          {/* Search and Filter */}
          <div className="bg-white rounded-2xl mb-8">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search by subject name or code..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div className="relative">
                <Filter className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
                <select
                  value={filterDept}
                  onChange={(e) => setFilterDept(e.target.value)}
                  className="pl-12 pr-8 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white appearance-none cursor-pointer"
                >
                  {departments.map((dept) => (
                    <option key={dept} value={dept}>
                      {dept === "All" ? "All Departments" : dept}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Subject Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredSubjects?.map((subject, idx) => (
              <InstructorOfsubjectsCard subject={subject} key={idx} studId={id} />
            ))}
          </div>

          {filteredSubjects?.length === 0 && (
            <div className="text-center py-12">
              <BookOpen className="w-16 h-16 text-slate-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-slate-600 mb-2">
                No subjects found
              </h3>
              <p className="text-slate-500">
                Try adjusting your search or filter criteria
              </p>
            </div>
          )}
        </div>
      </div>
    </FacultyLayout>
  );
}
