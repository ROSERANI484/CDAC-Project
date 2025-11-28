
import { FaUserShield, FaTachometerAlt, FaCalendarAlt, FaMoneyBillWave, FaChalkboardTeacher, FaBook, FaBell, FaClipboardCheck, FaClipboardList, FaSignOutAlt } from "react-icons/fa";


export default function Sidebar() {
    return (
        <div className="min-h-screen bg-gray-700 text-white p-4 flex flex-col w-[15%]">

            <div className="flex items-center gap-3 mb-6 ml-5 mt-4">
                <FaUserShield className="text-white w-6 h-6" />
                <h2 className="text-xl font-bold">Admin</h2>
            </div>

            {/* Menu items */}
            <ul className="flex-1 space-y-2 ml-4">
                
            </ul>
        </div>
    );
}
