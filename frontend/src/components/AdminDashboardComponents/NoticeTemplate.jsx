import axios from "axios";
import { Search, Eye, Trash2, Pen } from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";

const NoticeTemplate = (props) => {
  const [showModal, setShowModal] = useState(false);
  const colorMap = {
    exam: "text-red-600 font-semibold",
    holiday: "text-indigo-600 font-semibold",
    event: "text-blue-600 font-semibold",
    fee: "text-purple-600 font-semibold",
    placement: "text-pink-600 font-semibold",
    workshop: "text-yellow-600 font-semibold",
    seminar: "text-orange-600 font-semibold",
  };
  const bgColorMap = {
    exam: "bg-red-100",
    holiday: "bg-green-100",
    event: "bg-blue-100",
    fee: "bg-purple-100",
    placement: "bg-pink-100",
    workshop: "bg-yellow-100",
    seminar: "bg-orange-100",
  };

  const categoryColour =
    colorMap[props.category?.toLowerCase()] || "text-green-600 font-semibold";
  const categoryBgColor =
    bgColorMap[props.category?.toLowerCase()] || "bg-green-100";

  const deleteNoticeHandler = async () => {
    try {
      const response = await axios.delete(
        `http://localhost:3000/notice/delete/${props.id}`
      );
      if (response.status == 200) {
        console.log("response from server is: ", response);
        toast.success(response.data.message);
      }
    } catch (error) {
      console.log("error occured in deleteNoticeHanlder", error);
    }
  };
  return (
    <>
      <div className="w-[48%] mb-5 border rounded shadow-md hover:scale-105 transition-all duration-200 p-4 border-gray-300 cursor-pointer ">
        <div className="flex justify-between ">
          {/* Title */}
          <h2 className="text-2xl font-semibold w-[75%] truncate">
            {props.title}
          </h2>
          {/* Category */}

          <h3
            className={`text-md p-1 px-2 rounded ${categoryColour} ${categoryBgColor}`}
          >
            {props.category}
          </h3>
        </div>
        {/* Description */}
        <p className="text-lg text-gray-600 mt-3 line-clamp-3">
          {props.description}
        </p>

        <div className="flex justify-between items-center">
          {/* Full Notice Link */}
          <p
            className="text-blue-600 hover:underline cursor-pointer "
            onClick={() => {
              setShowModal(true);
            }}
          >
            View Full Notice
          </p>
          {/* Delete button */}
          <button
            className="px-2 py-2 mt-2  flex rounded-full border hover:border-red-500"
            onClick={deleteNoticeHandler}
          >
            <Trash2 className="mr-1" color={`red`} />
          </button>
        </div>
      </div>

      {/* Full Notice Modal  */}
      <div
        className={`fixed bg-black w-full h-full top-0 left-0 flex justify-center items-center bg-opacity-50 ${
          showModal ? "visible" : "hidden"
        }`}
        onClick={() => setShowModal(false)}
      >
        <div
          className="w-[50%] bg-white p-5 rounded-md border border-gray-200 shadow-lg"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex justify-between">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center w-full">
              {props.title}
            </h2>
            <h3 className={`text-lg ${categoryColour}`}>{props.category}</h3>
          </div>

          <p className="text-lg text-gray-600   whitespace-pre-line">
            {props.description}
          </p>

          <div className="flex justify-between mt-5">
            <button className="p-2 rounded  w-[10%] flex justify-between border-gray-400 bg-blue-600 text-white text-lg">
              <div className=" flex justify-center items-center">
                <Pen className="border-red-600" size={20} />
              </div>
              Edit
            </button>
            <button
              className="p-2 rounded  w-[13%] flex justify-between bg-red-600 text-white text-lg"
              onClick={deleteNoticeHandler}
            >
              <div className=" flex justify-center items-center">
                <Trash2 className="border-red-600" size={20} />
              </div>
              Delete
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default NoticeTemplate;
