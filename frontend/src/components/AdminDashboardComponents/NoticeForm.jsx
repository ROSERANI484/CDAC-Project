import { useState } from "react";
import toast from "react-hot-toast";
import axios from "axios";

const NoticeForm = () => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "General",
    department: "All",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("data sending", formData);
    try {
      const response = await axios.post(
        "http://localhost:3000/notice/create",
        formData
      );
      if (response.status == 200) {
        setFormData({
          title: "",
          description: "",
          category: "General",
          department: "All",
        });
        toast.success("Notice Created");
      }
    } catch (error) {
      console.log("error occured", error);
      toast.error(error.response.data.message);
    }
  };

  return (
    <div className="rounded-xl w-[40%] overflow-auto mt-6 mb-[-10px] ">
      <h2 className="text-2xl text-center  sticky top-0 bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6 font-bold">
        Create Notice
      </h2>
      <div
        className="bg-white shadow-lg p-8 max-w-2xl "
        onClick={(e) => e.stopPropagation()}
      >
        <div className="space-y-4">
          {/* Title */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Title * (minimum 100 characters)
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter notice title"
              minLength={10}
              required
            />
            <p className="text-xs text-gray-500 mt-1">
              {formData.title.length}/100 characters
            </p>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Description *
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              rows="5"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter notice description"
              required
            ></textarea>
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-medium mb-1">Category</label>
            <select
              name="category"
              value={formData.category}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="General">General</option>
              <option value="Exam">Exam</option>
              <option value="Holiday">Holiday</option>
              <option value="Event">Event</option>
              <option value="Fee">Fee</option>
              <option value="Placement">Placement</option>
              <option value="Workshop">Workshop</option>
              <option value="Seminar">Seminar</option>
            </select>
          </div>

          {/* Department */}
          <div>
            <label className="block text-sm font-medium mb-1">Department</label>
            <select
              name="department"
              value={formData.department}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="General">Computer Science</option>
              <option value="Holiday">Mechanical</option>
              <option value="Exam">Electrical</option>
              <option value="Event">Civil</option>
              <option value="All">All</option>
            </select>
          </div>

          {/* Submit Button */}
          <button
            onClick={handleSubmit}
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-2 px-4 rounded-md mt-6"
          >
            Create Notice
          </button>
        </div>
      </div>
    </div>
  );
};

export default NoticeForm;
