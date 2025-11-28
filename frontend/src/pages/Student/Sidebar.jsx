import {
    FaUserCircle,
    FaTachometerAlt,
    FaClipboardCheck,
    FaBook,
    FaCalendarAlt,
    FaMoneyBillWave,
    FaClipboardList,
    FaBell,
    FaSignOutAlt
} from "react-icons/fa";


export default function Sidebar() {
    return (
        <div className="min-h-screen bg-gray-700 text-white p-4 flex flex-col">

            <div className="flex items-center gap-3 mb-6 ml-5 mt-4">
                <FaUserCircle className="text-white w-6 h-6" />
                <h2 className="text-xl font-bold">Student</h2>
            </div>

            {/* Menu items */}
            <ul className="flex-1 space-y-2 ml-4">
                <li className="flex items-center gap-3 p-2 hover:bg-gray-600 rounded-none cursor-pointer">
                    <FaTachometerAlt className="w-5 h-5" /> Dashboard
                </li>
                <li className="flex items-center gap-3 p-2 rounded hover:bg-gray-600 cursor-pointer">
                    <FaClipboardCheck className="w-5 h-5" /> Attendance
                </li>
                <li className="flex items-center gap-3 p-2 rounded hover:bg-gray-600 cursor-pointer">
                    <FaBook className="w-5 h-5" /> GPA / CGPA
                </li>
                <li className="flex items-center gap-3 p-2 rounded hover:bg-gray-600 cursor-pointer">
                    <FaClipboardList className="w-5 h-5" /> Assignments
                </li>
                <li className="flex items-center gap-3 p-2 rounded hover:bg-gray-600 cursor-pointer">
                    <FaMoneyBillWave className="w-5 h-5" /> Fees
                </li>
                <li className="flex items-center gap-3 p-2 rounded hover:bg-gray-600 cursor-pointer">
                    <FaCalendarAlt className="w-5 h-5" /> Schedule
                </li>
                <li className="flex items-center gap-3 p-2 rounded hover:bg-gray-600 cursor-pointer">
                    <FaBell className="w-5 h-5" /> Notice / Events
                </li>
                <li className="flex items-center gap-3 p-2 rounded hover:bg-gray-600 cursor-pointer">
                    <FaSignOutAlt className="w-5 h-5" /> LogOut
                </li>
            </ul>
        </div>
    );
}
