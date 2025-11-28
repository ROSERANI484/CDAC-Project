import React from "react";
import { Check, Users } from "lucide-react";

const RoleSection = (props) => {
  return (
    <div className="flex justify-center">
    <div className=" rounded-xl w-[70%] p-8 mt-7 border border-gray-200 shadow-lg">
      <div className="p-4 w-fit bg-gradient-to-r from-blue-600 to-purple-600 rounded text-white">
        {props.img}
      </div>
      <h2 className="font-bold text-xl mt-5">{props.heading}</h2>
      <p className="text-gray-600 mt-5">{props.subHeading}</p>
      <div className="mt-5 text-gray-700">
        {props.operations.map((ele, ind) => (
          <div className="flex" key={ind}>
            <div className="pr-2">
              <Check color="lightgreen" />
            </div>{" "}
            <p>{ele}</p>
          </div>
        ))}
      </div>
    </div>
    </div>
  );
};

export default RoleSection;
