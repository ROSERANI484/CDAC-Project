import { X, BookOpen, Calendar, FileText, Warehouse } from "lucide-react";
import { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

export default function AssignmentModal() {
  const [formData, setFormData] = useState({
    subjectName: "",
    department: "",
    year: "",
    semester: "",
    title: "",
    description: "",
    dueDate: "",
    employeeId: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        "http://localhost:3000/assignment/create",
        formData
      );
      if (response.status == 200) {
        toast.success(response.data.message);
        setFormData({
          subjectName: "",
          department: "",
          year: "",
          semester: "",
          title: "",
          description: "",
          dueDate: "",
          employeeId: "",
        });
      }
    } catch (error) {
      console.log("error in Assignment modal", error);
    }
  };

  return (
    <div
      className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
      onClick={(e) => e.stopPropagation()}
    >
      {/* Header with Gradient */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-700 px-8 py-8 overflow-hidden sticky top-0">
        <div className="flex justify-between items-start relative z-10">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-white bg-opacity-20 rounded-lg backdrop-blur">
              <BookOpen size={28} className="text-white" />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-white">
                Create Assignment
              </h2>
              <p className="text-blue-100 text-sm mt-1">
                Add a new assignment for your course
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Form */}
      <div className="p-8 space-y-6">
        {/* Subject & Department Row */}
        <div className="grid grid-cols-2 gap-5">
          <div>
            <label className="text-sm font-semibold text-gray-800 mb-3 flex items-center gap-2">
              <BookOpen size={16} className="text-blue-600" />
              Subject Name
            </label>
            <input
              type="text"
              name="subjectName"
              value={formData.subjectName}
              onChange={handleChange}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition bg-gray-50 hover:bg-white"
              placeholder="Data Structures"
            />
          </div>
          {/* Department */}
          <div>
            <div className="flex gap-1">
              <label className="text-sm font-semibold text-gray-800 mb-3 flex items-center gap-2">
                <Warehouse size={16} className="text-blue-600" />
                Department
              </label>
            </div>
            <select
              value={formData.department}
              onChange={(e) =>
                setFormData((formData) => {
                  return { ...formData, department: e.target.value };
                })
              }
              required
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition bg-gray-50 hover:bg-white"
            >
              <option value="">Select Department</option>
              <option value="Computer Science">Computer Science</option>
              <option value="Mechanical">Mechanical</option>
              <option value="Electrical">Electrical</option>
              <option value="Civil">Civil</option>
            </select>
          </div>
        </div>

        {/* Year & Semester Row */}
        <div className="grid grid-cols-2 gap-5">
          <div>
            <label className="text-sm font-semibold text-gray-800 mb-3 flex items-center gap-2">
              <Calendar size={16} className="text-blue-600" />
              Year
            </label>
            <select
              name="year"
              value={formData.year}
              onChange={handleChange}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition bg-gray-50 hover:bg-white appearance-none cursor-pointer"
            >
              <option value="">Select Year</option>
              <option value="1st">1st Year</option>
              <option value="2nd">2nd Year</option>
              <option value="3rd">3rd Year</option>
              <option value="4th">4th Year</option>
            </select>
          </div>
          <div>
            <label className="text-sm font-semibold text-gray-800 mb-3 flex items-center gap-2">
              <Calendar size={16} className="text-blue-600" />
              Semester
            </label>
            <select
              name="semester"
              value={formData.semester}
              onChange={handleChange}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition bg-gray-50 hover:bg-white appearance-none cursor-pointer"
            >
              <option value="">Select Semester</option>
              <option value="1">Semester 1</option>
              <option value="2">Semester 2</option>
              <option value="3">Semester 3</option>
              <option value="4">Semester 4</option>
              <option value="5">Semester 5</option>
              <option value="6">Semester 6</option>
              <option value="7">Semester 7</option>
              <option value="8">Semester 8</option>
            </select>
          </div>
        </div>

        {/* Title */}
        <div>
          <label className="text-sm font-semibold text-gray-800 mb-3 flex items-center gap-2">
            <FileText size={16} className="text-blue-600" />
            Assignment Title
          </label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition bg-gray-50 hover:bg-white"
            placeholder="Enter assignment title"
          />
        </div>

        {/* Description */}
        <div>
          <label className="text-sm font-semibold text-gray-800 mb-3 flex items-center gap-2">
            <FileText size={16} className="text-blue-600" />
            Description
          </label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows="4"
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition bg-gray-50 hover:bg-white resize-none"
            placeholder="Enter assignment description and requirements..."
          />
        </div>

        {/* Due Date */}
        <div>
          <label className="text-sm font-semibold text-gray-800 mb-3 flex items-center gap-2">
            <Calendar size={16} className="text-blue-600" />
            Due Date
          </label>
          <input
            type="date"
            name="dueDate"
            value={formData.dueDate}
            onChange={handleChange}
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition bg-gray-50 hover:bg-white"
          />
        </div>

        {/* Faculty EID */}
        <div>
          <label className="text-sm font-semibold text-gray-800 mb-3 flex items-center gap-2">
            <Calendar size={16} className="text-blue-600" />
            Employee Id
          </label>
          <input
            type="text"
            name="employeeId"
            value={formData.employeeId}
            onChange={handleChange}
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition bg-gray-50 hover:bg-white"
          />
        </div>

        {/* Buttons */}
        <div className="flex justify-end gap-3 pt-6 border-t border-gray-200">
          <button
            onClick={handleSubmit}
            className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl hover:from-blue-700 hover:to-blue-800 disabled:opacity-50 transition font-semibold shadow-lg hover:shadow-xl"
          >
            Create Assignment
          </button>
        </div>
      </div>
    </div>
  );
}
