import { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import {
  Mail,
  Phone,
  LockKeyhole,
  MapPin,
  Mars,
  UserRound,
  BookOpen,
  IndianRupee,
  Warehouse,
  IdCardLanyard,
  UserStar,
  CreativeCommons,
  CalendarDays,
  CalendarCheck,
  Binary
} from "lucide-react";


function SubjectForm() {
  const [formData, setFormData] = useState({
    subCode: "",
    subName: "",
    department: "",
    facultyId: "",
    credits: 3,
    totalEnrollmentAllowed: 60,
    semesterAllowed: [],
    startDate: "",
    endDate: "",
    fee: 1000,
  });

  // Form Submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("data sending", formData);
    try {
      const response = await axios.post(
        "http://localhost:3000/subject/create",
        formData
      );
      console.log("response from backend", response);
      if (response.status == 200) {
        setFormData({
          subCode: "",
          subName: "",
          department: "",
          facultyId: "",
          credits: 3,
          totalEnrollmentAllowed: 60,
          semesterAllowed: [],
          startDate: "",
          endDate: "",
          fee:3000,
        });
        toast.success(response.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.response.data.message);
    }
  };
  // Handle Semester
  const handleSemesterChange = (e) => {
    const options = e.target.options;
    const selected = [];
    for (let i = 0; i < options.length; i++) {
      if (options[i].selected) {
        selected.push(Number(options[i].value));
      }
    }
    setFormData((prev) => ({
      ...prev,
      semesterAllowed: selected,
    }));
  };
  return (
    <div className="rounded-xl overflow-y-auto max-h-[93vh] mt-6 mb-[-10px]">
      <h2 className="text-2xl text-center sticky top-0 bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6 font-bold">
        Subject Registration
      </h2>
      <div
        className="bg-white shadow-lg p-8 w-full max-w-lg "
        onClick={(e) => e.stopPropagation()}
      >

      <form className="space-y-4 " onSubmit={handleSubmit}>
        {/* Subject Fields */}
        <div className="grid grid-cols-2 gap-4">
          {/* Subject Code */}
          <div>
            <div className="flex gap-1">
                <span className=" mt-1">
                  <Binary size={17} className="text-blue-600" />
                </span>
                <label className="block">Subject Code</label>
              </div>
            <input
              type="text"
              value={formData.subCode}
              onChange={(e) =>
                setFormData((formData) => {
                  return { ...formData, subCode: e.target.value };
                })
              }
              required
              className="w-full px-4 py-1 border rounded-lg "
            />
          </div>
          {/* Subject Name */}
          <div>
            <div className="flex gap-1">
                <span className=" mt-1">
                  <BookOpen size={17} className="text-blue-600" />
                </span>
                <label className="block">Subject Name</label>
              </div>
            <input
              type="text"
              value={formData.subName}
              onChange={(e) =>
                setFormData((formData) => {
                  return { ...formData, subName: e.target.value };
                })
              }
              className="w-full px-4 py-1 border rounded-lg"
            />
          </div>
        </div>

        {/* Department & Max Enrollment */}
        <div className="grid grid-cols-2 gap-4">
          {/* Department */}
          <div>
            <div className="flex gap-1">
                <span className=" mt-1">
                  <Warehouse size={17} className="text-blue-600" />
                </span>
                <label className="block">Department</label>
              </div>
            <select
              value={formData.department}
              onChange={(e) =>
                setFormData((formData) => {
                  return { ...formData, department: e.target.value };
                })
              }
              required
              className="w-full px-4 py-1 border rounded-lg "
            >
              <option value="">Select Department</option>
              <option value="Computer Science">Computer Science</option>
              <option value="Mechanical">Mechanical</option>
              <option value="Electrical">Electrical</option>
              <option value="Civil">Civil</option>
            </select>
          </div>

          {/* Max Enrollment */}
          <div>
            <div className="flex gap-1">
                <span className=" mt-1">
                  <UserRound size={17} className="text-blue-600" />
                </span>
                <label className="block">Max Enrollment</label>
              </div>
            <input
              type="number"
              value={formData.totalEnrollmentAllowed}
              onChange={(e) =>
                setFormData((formData) => {
                  return {
                    ...formData,
                    totalEnrollmentAllowed: e.target.value,
                  };
                })
              }
              required
              className="w-full px-4 py-1 border rounded-lg "
            />
          </div>
        </div>

        {/* Faculty & Credit score Information*/}
        <div className="grid grid-cols-2 gap-4">
          {/* Faculty Id */}
          <div>
            <div className="flex gap-1">
                <span className=" mt-1">
                  <IdCardLanyard size={17} className="text-blue-600" />
                </span>
                <label className="block">Faculty EID</label>
              </div>
            <input
              type="text"
              value={formData.facultyId}
              onChange={(e) =>
                setFormData((formData) => {
                  return { ...formData, facultyId: e.target.value };
                })
              }
              required
              className="w-full px-4 py-1 border rounded-lg "
            />
          </div>

          {/* Credits */}
          <div>
             <div className="flex gap-1">
                <span className=" mt-1">
                  <CreativeCommons size={17} className="text-blue-600" />
                </span>
                <label className="block">Credits</label>
              </div>
            <input
              type="number"
              value={formData.credits}
              onChange={(e) =>
                setFormData((formData) => {
                  return { ...formData, credits: e.target.value };
                })
              }
              required
              className="w-full px-4 py-1 border rounded-lg "
            />
          </div>
        </div>

        {/* Semester Allowed */}
        <div>
          <label className="block text-sm font-medium mb-1">
            Semester Allowed * (Hold Ctrl/Cmd to select multiple)
          </label>
          <select
            multiple
            onChange={handleSemesterChange}
            className="w-full border rounded-md p-2 bg-white "
            size="5"
          >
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

        {/* Fees */}
        <div>
          <div className="flex gap-1">
                <span className=" mt-1">
                  <IndianRupee size={17} className="text-blue-600" />
                </span>
                <label className="block">Phone Number</label>
              </div>
          <input
            type="text"
            value={formData.fee}
            onChange={(e) =>
              setFormData((formData) => {
                return { ...formData, fee: e.target.value };
              })
            }
            required
            className="w-full px-4 py-1 border rounded-lg "
          />
        </div>

        {/* Start Date*/}
        <div>
          <div className="flex gap-1">
                <span className=" mt-1">
                  <CalendarDays size={17} className="text-blue-600" />
                </span>
                <label className="block">Start Date</label>
              </div>
          <input
            type="date"
            value={formData.startDate}
            onChange={(e) =>
              setFormData((formData) => {
                return { ...formData, startDate: e.target.value };
              })
            }
            required
            className="w-full px-4 py-1 border rounded-lg "
          />
        </div>

        {/* End Date */}
        <div>
          <div className="flex gap-1">
                <span className=" mt-1">
                  <CalendarCheck size={17} className="text-blue-600" />
                </span>
                <label className="block">End Date</label>
              </div>
          <input
            type="date"
            value={formData.endDate}
            onChange={(e) =>
              setFormData((formData) => {
                return { ...formData, endDate: e.target.value };
              })
            }
            className="w-full px-4 py-1 border rounded-lg "
          />
        </div>

        {/* Submit Button */}
        <div>
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-2 rounded-lg transition"
          >
            Register
          </button>
        </div>
      </form>
    </div>
    </div>
  );
}

export default SubjectForm;
