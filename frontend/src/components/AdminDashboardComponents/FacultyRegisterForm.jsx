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
} from "lucide-react";

function FacultyRegister() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phoneNo: "",
    email: "",
    password: "",
    address: "",
    department: "",
    employeeId: "",
    subjects: [],
  });

  const subjects = [
    "Mathematics",
    "Physics",
    "Chemistry",
    "Computer Science",
    "Electrical",
    "Mechanical",
    "Civil",
    "Communication Skills",
  ];

  // subject checkbox handler
  const handleCheckboxChange = (e) => {
    const { value, checked } = e.target;

    if (checked) {
      // add subject to array
      setFormData((prev) => ({
        ...prev,
        subjects: [...prev.subjects, value],
      }));
    } else {
      // remove subject from array
      setFormData((prev) => ({
        ...prev,
        subjects: prev.subjects.filter((subj) => subj !== value),
      }));
    }
  };
  // ---------------------------------

  //   Form Submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("data sending", formData);
    try {
      const response = await axios.post(
        "http://localhost:3000/faculty/register",
        formData
      );
      console.log("response from backend", response);
      if (response.status == 200) {
        setFormData({
          firstName: "",
          lastName: "",
          phoneNo: "",
          email: "",
          password: "",
          address: "",
          department: "",
          employeeId: "",
          subjects: [],
        });

        console.log(response.data.message);
        toast.success(response.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.response.data.message);
    }
  };

  return (
    <div className="rounded-xl overflow-y-auto max-h-[90vh] mt-5 ">
      <h2 className="text-2xl text-center bg-gradient-to-r sticky top-0 from-blue-600 to-purple-600 text-white p-6 font-bold">
        FACULTY REGISTRATION
      </h2>
      <div
        className="bg-white shadow-lg p-8 w-full max-w-lg "
        onClick={(e) => e.stopPropagation()}
      >
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="flex">
            <div className="flex justify-center items-center mr-1">
              <UserRound className="text-blue-600" size={20} />
            </div>
            <h1 className="text-lg font-semibold">Personal Information</h1>
          </div>

          {/* Name Fields */}
          <div className="grid grid-cols-2 gap-4">
            {/* First Name */}
            <div>
              <label className="block">First Name</label>
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={(e) =>
                  setFormData((formData) => {
                    return { ...formData, firstName: e.target.value };
                  })
                }
                required
                className="w-full px-4 py-1 border rounded-lg "
              />
            </div>
            {/* Last Name */}
            <div>
              <label className="block">Last Name</label>
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={(e) =>
                  setFormData((formData) => {
                    return { ...formData, lastName: e.target.value };
                  })
                }
                className="w-full px-4 py-1 border rounded-lg"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* Phone */}
            <div>
              <div className="flex gap-1">
                <span className=" mt-1">
                  <Phone size={17} className="text-blue-600" />
                </span>
                <label className="block">Phone Number</label>
              </div>
              <input
                type="tel"
                name="phoneNo"
                value={formData.phoneNo}
                onChange={(e) =>
                  setFormData((formData) => {
                    return { ...formData, phoneNo: e.target.value };
                  })
                }
                required
                className="px-4 py-1 border rounded-lg "
              />
            </div>
            {/* Gender */}
            <div>
              <div className="flex gap-1">
                <span className=" mt-1">
                  <Mars size={17} className="text-blue-600" />
                </span>
                <label className="block">Gender</label>
              </div>
              <select
                value={formData.gender}
                onChange={(e) =>
                  setFormData((formData) => {
                    return { ...formData, gender: e.target.value };
                  })
                }
                className="w-full px-4 py-1 border rounded-lg "
              >
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>

          {/* Email and Password */}
          <div className="grid grid-cols-2 gap-4">
            {/* Email */}
            <div>
              <div className="flex gap-1">
                <span className=" mt-1">
                  <Mail size={18} className="text-blue-600" />
                </span>
                <label className="block text-center">Email</label>
              </div>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={(e) =>
                  setFormData((formData) => {
                    return { ...formData, email: e.target.value };
                  })
                }
                required
                className="w-full px-4 py-1 border rounded-lg "
              />
            </div>

            {/* Password */}
            <div>
              <div className="flex gap-1">
                <span className=" mt-1">
                  <LockKeyhole size={18} className="text-blue-600" />
                </span>
                <label className="block">Password</label>
              </div>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={(e) =>
                  setFormData((formData) => {
                    return { ...formData, password: e.target.value };
                  })
                }
                required
                className="w-full px-4 py-1 border rounded-lg "
              />
            </div>
          </div>

          {/* Address */}
          <div>
            <div className="flex gap-1">
              <span className=" mt-1">
                <MapPin size={18} className="text-blue-600" />
              </span>
              <label className="block">Address</label>
            </div>
            <input
              type="text"
              name="firstName"
              value={formData.address}
              onChange={(e) =>
                setFormData((formData) => {
                  return { ...formData, address: e.target.value };
                })
              }
              required
              className="w-full px-4 py-1 border rounded-lg "
            />
          </div>
          
          {/* Official Information */}
          <div className="flex pt-3">
            <div className="flex justify-center items-center mr-1">
              <UserStar className="text-blue-600" size={20} />
            </div>
            <h1 className="text-lg font-semibold">Official Information</h1>
          </div>

          {/* Department */}
          <div>
            <div className="flex gap-1">
              <span className=" mt-1">
                <Warehouse size={18} className="text-blue-600" />
              </span>
              <label className="block">Department</label>
            </div>
            <select
              name="department"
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

          {/* Employee ID */}
          <div>
            <div className="flex gap-1">
              <span className=" mt-1">
                <IdCardLanyard size={18} className="text-blue-600" />
              </span>
              <label className="block">Employee ID</label>
            </div>
            <input
              type="text"
              name="employeeId"
              value={formData.employeeId}
              onChange={(e) =>
                setFormData((formData) => {
                  return { ...formData, employeeId: e.target.value };
                })
              }
              required
              className="w-full px-4 py-1 border rounded-lg "
            />
          </div>

          {/* Subjects */}
          <div>
            <label className="block mb-2">Select Subjects</label>
            <div className="border p-3 rounded-md max-h-[12rem] overflow-y-scroll">
              {subjects.map((subject, index) => (
                <div key={index} className="flex items-center mb-1 ">
                  <input
                    type="checkbox"
                    value={subject}
                    checked={formData.subjects.includes(subject)}
                    onChange={handleCheckboxChange}
                    className="mr-2"
                  />
                  <label>{subject}</label>
                </div>
              ))}
            </div>
          </div>

          {/* Submit Button */}
          <div>
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-2 rounded-lg hover:bg-green-700 transition"
            >
              Register
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default FacultyRegister;
