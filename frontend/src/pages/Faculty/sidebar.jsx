import {
    FaUserShield,
    FaBook,
    FaCalendarAlt,
    FaFileAlt,
    FaUserGraduate,
    FaUserCircle,
    FaSignOutAlt
} from "react-icons/fa";
import { Link } from "react-router-dom";


export default function Sidebar() {
    return (
        <div className="min-h-screen bg-black text-white p-4 flex flex-col">
            {/* Menu items */}
            <ul className="flex-1 space-y-2 ml-2">

                <li className="flex items-center gap-3 p-2  hover:bg-gray-600 rounded-none">
                    <FaUserShield className="w-5 h-5" />
                    <Link to="/FacultyDashboard">Dashboard</Link>
                </li>
                <li className="flex items-center gap-3 p-2 rounded hover:bg-gray-600 cursor-pointer">
                    <FaUserGraduate className="w-5 h-5" /> <Link to="/students">Students</Link>
                </li>
                <li className="flex items-center gap-3 p-2 rounded hover:bg-gray-600 cursor-pointer">
                    <FaBook className="w-5 h-5" />
                    <Link to="/courses">Courses</Link>
                </li>
               <li className="flex items-center gap-3 p-2 rounded hover:bg-gray-600 cursor-pointer">
                    <FaCalendarAlt className="w-5 h-5" /> 
                    <Link to="/schedule">Schedule</Link>
                </li>
                {/* <li className="flex items-center gap-3 p-2 rounded hover:bg-gray-600 cursor-pointer">
                    <FaFileAlt className="w-5 h-5" /> 
                    <Link to="/assigments"> Assignment </Link>
                </li> */}
                <li className="flex items-center gap-3 p-2 rounded hover:bg-gray-600 cursor-pointer">
                    <FaFileAlt className="w-5 h-5" />
                    <Link to="/assignment">Assignments</Link>
                </li>

            <li className="flex items-center gap-3 p-2 rounded hover:bg-gray-600 cursor-pointer">
                    <FaFileAlt className="w-5 h-5" /><Link to="/reports">Reports</Link>
                </li>

                <li className="flex items-center gap-3 p-2 rounded hover:bg-red-400 cursor-pointer">
                    <FaSignOutAlt className="w-5 h-5" /> LogOut
                </li>
            </ul>
        </div>
    );
}