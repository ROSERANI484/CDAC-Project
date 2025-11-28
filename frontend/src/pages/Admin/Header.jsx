import { FaSearch, FaBell, FaUser } from "react-icons/fa";
import {
  GraduationCap,
  Mail,
  Phone,
  Hash,
  Calendar,
  BookOpen,
  MapPin,
  DoorOpen,
  CalendarCheck,
} from "lucide-react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import ProfileAdmin from "../../components/AdminDashboardComponents/ProfileAdmin";
import { useEffect, useState } from "react";

export default function Header({ id }) {
  const navigate = useNavigate();
  const [isHovered, setIsHovered] = useState(false);
  const [adminData, setAdminData] = useState([]);
  const [adminId, setAdminId] = useState("");

  const fetchAdminDetails = async () => {
    try {
      const response = await axios.get(
        `http://localhost:3000/admin/details/${adminId}`
      );
      console.log("admin details", response);
      if (response.status == 200) setAdminData(response.data.adminDetails);
    } catch (error) {
      console.log("error occur", error);
    }
  };

  const logoutHandler = async () => {
    try {
      const response = await axios.get(`http://localhost:3000/admin/logout`);
      console.log("logout details", response);

      if (response.status == 200) {
        toast.success(response.data.message);
        navigate("/");
      }
    } catch (error) {
      console.log("error is", error);
      toast.error(error.response.data.message);
    }
  };

  useEffect(() => {
    setAdminId(id);
    fetchAdminDetails();
  }, [adminId]);

  if (adminData.length == 0) {
    return;
  }

  return (
    <div className="w-full bg-white p-2 py-1 flex items-center justify-between shadow-md">
      {/* Search bar */}
      <div className="flex ">
        <div className=" p-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded">
          <GraduationCap color="white" size={30} />
        </div>
        <div className="text-xl text-purple-700 pt-1 font-bold ml-2 ">
          EduManagePro
        </div>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-4 ml-4 sm:gap-2 sm:ml-6">
        {/* Profile Picture */}
        <div>
          <div className="relative">
            <div
              className="relative cursor-pointer"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              <div className="flex items-center gap-2 sm:gap-3 p-2 rounded-full hover:bg-gray-50 cursor-pointer group">
                {/* User Icon with permanent gradient */}
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white">
                  <FaUser className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div className="hidden sm:block">
                  <span
                    className="text-sm sm:text-base font-semibold text-gray-700
                                  group-hover:bg-gradient-to-r group-hover:from-blue-500 
                                  group-hover:to-purple-600 group-hover:bg-clip-text 
                                  group-hover:text-transparent transition-all duration-200"
                  >
                    {adminData.firstName} {adminData.lastName}
                  </span>
                  <p className="text-xs text-gray-500">Faculty Member</p>
                </div>
                {/* Mobile: xs screen */}
                <span className="sm:hidden text-sm font-semibold text-gray-700">
                  Prof. {adminData.firstName} {adminData.lastName}
                </span>
              </div>
            </div>

            {/* Profile Card - Appears on Hover */}
            {isHovered && (
              <div
                className="absolute top-13 right-0 w-80 bg-white rounded-lg shadow-2xl border border-gray-200 z-50 animate-in fade-in slide-in-from-left-2 duration-200"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
              >
                {/* Header */}
                <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-4 rounded-t-lg border">
                  <div className="flex items-center gap-3">
                    <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center text-blue-600 text-3xl font-bold">
                      {adminData?.firstName[0]}
                      {adminData?.lastName[0]}
                    </div>
                    <div className="text-white">
                      <h3 className="text-lg font-semibold">
                        {adminData?.firstName} {adminData?.lastName}
                      </h3>
                      <p className="text-sm opacity-90">Adminstration</p>
                    </div>
                  </div>
                </div>

                {/* Body */}
                <div className="p-4 space-y-3">
                  {/* Email */}
                  <div className="flex items-start gap-3">
                    <Mail
                      className="text-blue-600 mt-0.5 flex-shrink-0"
                      size={18}
                    />
                    <div>
                      <p className="text-xs text-gray-500 uppercase font-medium">
                        Email
                      </p>
                      <p className="text-sm text-gray-800">
                        {adminData?.email}
                      </p>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex items-start gap-3">
                    <Phone
                      className="text-blue-600 mt-0.5 flex-shrink-0"
                      size={18}
                    />
                    <div>
                      <p className="text-xs text-gray-500 uppercase font-medium">
                        Phone
                      </p>
                      <p className="text-sm text-gray-800">
                        {adminData?.phoneNo}
                      </p>
                    </div>
                  </div>

                  {/* Employee Id Number */}
                  <div className="flex items-start gap-3">
                    <Hash
                      className="text-blue-600 mt-0.5 flex-shrink-0"
                      size={18}
                    />
                    <div>
                      <p className="text-xs text-gray-500 uppercase font-medium">
                        EID
                      </p>
                      <p className="text-sm text-gray-800">
                        {adminData?.employeeId}
                      </p>
                    </div>
                  </div>

                  {/* Joining Date */}
                  <div className="flex items-start gap-3">
                    <CalendarCheck
                      className="text-blue-600 mt-0.5 flex-shrink-0"
                      size={18}
                    />
                    <div>
                      <p className="text-xs text-gray-500 uppercase font-medium">
                        Joined At
                      </p>
                      <p className="text-sm text-gray-800">
                        {new Date(adminData?.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>

                  {/* Address */}
                  <div className="flex items-start gap-3">
                    <MapPin
                      className="text-blue-600 mt-0.5 flex-shrink-0"
                      size={18}
                    />
                    <div>
                      <p className="text-xs text-gray-500 uppercase font-medium">
                        Address
                      </p>
                      <p className="text-sm text-gray-800">
                        {adminData?.address}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        <div
          className=" cursor-pointer text-lg rounded-3xl bg-gradient-to-r from-blue-600 to-purple-600  w-10 h-10 flex items-center justify-center text-black hover:text-purple-600 font-semibold"
          onClick={logoutHandler}
        >
          <span>
            <DoorOpen color="white" size={28} />
          </span>
        </div>
      </div>
    </div>
  );
}
