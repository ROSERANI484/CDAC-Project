import { useEffect } from "react";
import axios from "axios";
import { Search, Eye, Trash2 } from "lucide-react";
import { useState } from "react";
import { useLocation } from "react-router-dom";
import StudLayout from '../../pages/Student/StudLayout';
import StudAllNoticesDetailsTemplate from "./StudAllNoticesDetailsTemplate";

// Continue.... Storing Notices in allNotices and displaying
const StudAllNoticesDetails = () => {
const location=useLocation();
  const userData=location.state;
  console.log("userdata value in StudAllNoticesDetails:",userData);
  const [searchTerm, setSearchTerm] = useState("");
  console.log("location state value is:",location.state);
  console.log("userData:",userData);
  console.log("userData value in StudAllNoticesDetails component",userData);
  const [allNotices, setAllNotices] = useState([]);

  const fetchAllNotices = async () => {
    try {
      const response = await axios.get(
        "http://localhost:3000/notice/allNotices"
      );
      if (response.status == 200) setAllNotices(response.data.notices);
    } catch (error) {
      console.log("Error occured in AllNoticesDetails", error);
    }
  };
  useEffect(() => {
    fetchAllNotices();
  }, []);

  const filteredNotices = allNotices.filter(
    (notice) =>
      notice.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      notice.category.toLowerCase().includes(searchTerm.toLowerCase())
  );


  return (
    <StudLayout userData={userData}>
      <div className="p-6 bg-white shadow-lg min-h-screen rounded-lg">
          {/* Pending Fees Dashboard */}
          <div className="mb-6 ">
            <h1 className="text-3xl font-bold text-gray-900">
              Notices Dashboard
            </h1>
            <div className="flex justify-between">
              <p className="text-gray-600 mt-1">
                Total Notices Fees Students: {allNotices.length}
              </p>
            </div>
          </div>

          {/* Search Bar */}
          <div className="mb-6">
            <div className="relative ">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search by name, email or roll no ...."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        <div className="flex flex-wrap justify-between ">
          {filteredNotices.map((notice)=><StudAllNoticesDetailsTemplate id={notice._id} title={notice.title} category={notice.category} description={notice.description} createdAt={notice.createdAt} />)}         
        </div>
      </div>
    </StudLayout>
  );
};

export default StudAllNoticesDetails;
