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
  IndianRupee
} from "lucide-react";
const StudentRegister = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phoneNo: "",
    email: "",
    gender: "",
    password: "",
    year: "",
    semester: "",
    rollNo: "",
    address: "",
    depart: "",
    hosteler: "Yes",
    amountPaid: "10000",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("data sending", formData);
    try {
      const response = await axios.post(
        "http://localhost:3000/student/register",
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
          year: "",
          semester: "",
          rollNo: "",
          address: "",
          depart: "",
          hosteler: "Yes",
          amountPaid: "10000",
        });
        console.log(response.data.message);
        toast.success(response.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.response.data.message);
      // console.log("error is: ",error.response.data.message);
    }
  };
  
  return (
    <div className="rounded-xl overflow-auto mt-6 mb-[-10px]">
      <h2 className="text-2xl text-center bg-gradient-to-r sticky top-0 from-blue-600 to-purple-600 text-white p-6 font-bold">
        STUDENT REGISTRATION FORM
      </h2>
      <div
        className="bg-white shadow-lg p-8 w-full max-w-lg "
        onClick={(e) => e.stopPropagation()}
      >
        <form className="space-y-2 text-black" onSubmit={handleSubmit}>
          <div className="flex">
            <div className="flex justify-center items-center mr-1">
              <UserRound className="text-blue-600" size={20} />
            </div>
            <h1 className="text-lg font-semibold">Personal Information</h1>
          </div>
          {/* Personal Info */}
          <div className="grid grid-cols-2 gap-4">
            {/* First Name */}
            <div>
              <label className="block ">First Name</label>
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
                className="w-full px-4 py-1 border rounded-lg"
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
            {/* Phone No */}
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
                className="w-full px-4 py-1 border rounded-lg "
              />
            </div>
            {/* Gender */}
            <div className="w-full">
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
            {/* Address */}
            <div className="w-[205%]">
              <div className="flex gap-1">
                <span className=" mt-1">
                  <MapPin size={18} className="text-blue-600" />
                </span>
                <label className="block">Address</label>
              </div>
              <input
                type="text"
                name="address"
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
            <br />
          </div>

          {/* Academic Info */}
          <div className="flex pt-3">
            <div className="flex justify-center items-center mr-1">
              <BookOpen className="text-blue-600" size={20} />
            </div>
            <h1 className="text-lg font-semibold">Academic Information</h1>
          </div>
          {/* Year & Semester */}
          <div className="grid grid-cols-2 gap-4">
            {/* Year */}
            <div>
              <label className="block">Year</label>
              <input
                type="number"
                name="year"
                value={formData.year}
                onChange={(e) =>
                  setFormData((formData) => {
                    return { ...formData, year: e.target.value };
                  })
                }
                required
                className="w-full px-4 py-1 border rounded-lg "
              />
            </div>
            {/* Semester */}
            <div>
              <label className="block">Semester</label>
              <input
                type="number"
                name="semester"
                value={formData.semester}
                onChange={(e) =>
                  setFormData((formData) => {
                    return { ...formData, semester: e.target.value };
                  })
                }
                required
                min={1}
                max={8}
                className="w-full px-4 py-1 border rounded-lg "
              />
            </div>
          </div>
          {/* Roll no */}
          <div>
            <label className="block">Roll No.</label>
            <input
              type="text"
              name="rollNo"
              value={formData.rollNo}
              onChange={(e) =>
                setFormData((formData) => {
                  return { ...formData, rollNo: e.target.value };
                })
              }
              required
              className="w-full px-4 py-1 border rounded-lg"
            />
          </div>

          {/* Course */}
          <div>
            <label className="block mb-2">Course/Department</label>
            <div className="flex gap-4">
              <label>
                <input
                  type="radio"
                  name="depart"
                  value="computer science"
                  checked={formData.depart === "computer science"}
                  onChange={(e) =>
                    setFormData((formData) => {
                      return { ...formData, depart: e.target.value };
                    })
                  }
                  className="mr-1"
                />
                Computer Science
              </label>
              <label>
                <input
                  type="radio"
                  name="depart"
                  value="mechanical"
                  checked={formData.depart === "mechanical"}
                  onChange={(e) =>
                    setFormData((formData) => {
                      return { ...formData, depart: e.target.value };
                    })
                  }
                  className="mr-1"
                />
                Mechanical
              </label>
              <label>
                <input
                  type="radio"
                  name="depart"
                  value="electrical"
                  checked={formData.depart === "electrical"}
                  onChange={(e) =>
                    setFormData((formData) => {
                      return { ...formData, depart: e.target.value };
                    })
                  }
                  className="mr-1"
                />
                Electrical
              </label>
              <label>
                <input
                  type="radio"
                  name="depart"
                  value="civil"
                  checked={formData.depart === "civil"}
                  onChange={(e) =>
                    setFormData((formData) => {
                      return { ...formData, depart: e.target.value };
                    })
                  }
                  className="mr-1"
                />
                Civil
              </label>
            </div>
          </div>
          
          {/* Fees And Hosteler */}
          <div className="flex pt-3">
            <div className="flex justify-center items-center mr-1">
              <IndianRupee className="text-blue-600" size={20} />
            </div>
            <h1 className="text-lg font-semibold">Fees And Accommodation</h1>
          </div>
          {/* Hostel and Fee Section */}
          <div className="flex justify-between ">
            {/* Amount Paid */}
            <div className=" w-[50%] mt-1">
              <label className="block">Amount Paid</label>
              <select
                value={formData.amountPaid}
                onChange={(e) =>
                  setFormData((formData) => {
                    return { ...formData, amountPaid: e.target.value };
                  })
                }
                className="w-[80%] px-4 py-1 border rounded-lg "
              >
                <option value="10000">10000</option>
                <option value="20000">20000</option>
                <option value="30000">30000</option>
                <option value="40000">40000</option>
                <option value="50000">50000</option>
              </select>
            </div>
            {/* Hosteler */}
            <div className="ml-3 w-[50%] mt-1">
              <label className="block">Hosteler</label>
              <input
                type="radio"
                name="hosteler"
                checked={"yes" == formData.hosteler}
                onChange={(e) =>
                  setFormData((formData) => {
                    return { ...formData, hosteler: e.target.value };
                  })
                }
                value="yes"
              />
              <label className="mr-5">Yes</label>
              <input
                type="radio"
                name="hosteler"
                checked={"no" == formData.hosteler}
                onChange={(e) =>
                  setFormData((formData) => {
                    return { ...formData, hosteler: e.target.value };
                  })
                }
                value="no"
              />
              <label>No</label>
            </div>
          </div>
          {/* Register */}
          <div className="">
            <button
              type="submit"
              className="w-full mt-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-2 rounded-lg"
            >
              Register
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default StudentRegister;
