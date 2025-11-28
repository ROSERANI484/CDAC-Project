import {useEffect, useState } from 'react';
import { X, IndianRupee,CheckCircle, AlertCircle, Clock } from 'lucide-react';
import axios from 'axios';

const StudFeeDetails = ({id}) => {

  const [feeStructure,setFeeStructure]=useState({});
  const getStatusColor = (status) => {
    switch(status) {
      case "Paid": return "text-green-600 bg-green-50";
      case "Partial": return "text-yellow-600 bg-yellow-50";
      case "Pending": return "text-red-600 bg-red-50";
      default: return "text-gray-600 bg-gray-50";
    }
  };

  const getStatusIcon = (status) => {
    switch(status) {
      case "Paid": return <CheckCircle className="w-5 h-5" />;
      case "Partial": return <Clock className="w-5 h-5" />;
      case "Pending": return <AlertCircle className="w-5 h-5" />;
      default: return null;
    }
  };

  const fetchStudFeeDetails=async()=>{
    const response=await axios.get(`http://localhost:3000/fee/student-fee-structure/${id}`);
    setFeeStructure(response.data.studentFeeStructure || {});
  }

  useEffect(()=>{
    fetchStudFeeDetails();
  },[])

  if (!feeStructure || Object.keys(feeStructure).length === 0) {
    return (
      <div className="flex justify-center items-center h-40">
        <p className="text-gray-500">Loading fee details...</p>
      </div>
    );
  }
  return (
      <div className="bg-white rounded-lg shadow-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e)=>e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6 rounded-t-lg flex justify-between items-center">
          <div className="flex items-center gap-3">
            <IndianRupee className="w-8 h-8" />
            <h2 className="text-2xl font-bold">Fee Details</h2>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Status Badge */}
          <div className="flex justify-between items-center">
            <div className={`flex items-center gap-2 px-4 py-2 rounded-full font-semibold ${getStatusColor(feeStructure.status)}`}>
              {getStatusIcon(feeStructure.status)}
              <span>Status: {feeStructure.status}</span>
            </div>
            <div className="text-sm text-gray-500">
              {/* Last Updated: {new Date(feeStructure.lastUpdated).toLocaleDateString()} */}
            Last Updated: {feeStructure?.lastUpdated ? new Date(feeStructure.lastUpdated).toLocaleDateString() : "N/A"}

            </div>
          </div>

          {/* Fee Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Total Fee */}
            <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
              <div className="text-sm text-blue-600 font-medium mb-1">Total Fee</div>
              <div className="text-2xl font-bold text-blue-900">₹{feeStructure.totalFee?.toLocaleString()}</div>
            </div>
            {/* Amount Paid*/}
            <div className="bg-green-50 p-4 rounded-lg border border-green-200">
              <div className="text-sm text-green-600 font-medium mb-1">Amount Paid</div>
              <div className="text-2xl font-bold text-green-900">₹{feeStructure.amountPaid?.toLocaleString()}</div>
            </div>
            {/* Pending Amount */}
            <div className="bg-red-50 p-4 rounded-lg border border-red-200">
              <div className="text-sm text-red-600 font-medium mb-1">Pending Amount</div>
              <div className="text-2xl font-bold text-red-900">₹{feeStructure?.pendingAmount?.toLocaleString()}</div>
            </div>
          </div>

          {/* Core Subjects */}
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
              <div className="w-1 h-6 bg-blue-600 rounded"></div>
              Core Subjects
            </h3>
            
            <div className="bg-gray-50 rounded-lg overflow-hidden border border-gray-200">
              {/* Subject Table */}
              <table className="w-full">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Subject Code</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Subject Name</th>
                    <th className="px-4 py-3 text-right text-sm font-semibold text-gray-700">Fee</th>
                  </tr>
                </thead>
                {/* Subject Table Body */}
                <tbody className="divide-y divide-gray-200">
                  {feeStructure.coreSubjects?.map((subject, index) => (
                    <tr key={index} className="hover:bg-white transition">
                      <td className="px-4 py-3 text-sm font-medium text-gray-900">{subject.subjectCode}</td>
                      <td className="px-4 py-3 text-sm text-gray-700">{subject.subjectName}</td>
                      <td className="px-4 py-3 text-sm text-right font-semibold text-gray-900">₹{subject.fee?.toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
                {/* Subject Table footer */}
                <tfoot className="bg-gray-100">
                  <tr>
                    <td colSpan="2" className="px-4 py-3 text-sm font-semibold text-gray-900">Core Subjects Total</td>
                    <td className="px-4 py-3 text-sm text-right font-bold text-gray-900">
                      ₹{feeStructure.coreSubjects?.reduce((sum, s) => sum + s.fee, 0)?.toLocaleString()}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>

          {/* Extra Subjects */}
          {feeStructure.extraSubjects?.length >= 0 && (
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                <div className="w-1 h-6 bg-purple-600 rounded"></div>
                Extra Subjects
              </h3>
              {/* Table  */}
              <div className="bg-gray-50 rounded-lg overflow-hidden border border-gray-200">
                <table className="w-full">
                  <thead className="bg-gray-100">
                    <tr>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Subject Code</th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Subject Name</th>
                      <th className="px-4 py-3 text-right text-sm font-semibold text-gray-700">Fee</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {feeStructure.extraSubjects.map((subject, index) => (
                      <tr key={index} className="hover:bg-white transition">
                        <td className="px-4 py-3 text-sm font-medium text-gray-900">{subject.subjectCode}</td>
                        <td className="px-4 py-3 text-sm text-gray-700">{subject.subjectName}</td>
                        <td className="px-4 py-3 text-sm text-right font-semibold text-gray-900">₹{subject.fee?.toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot className="bg-gray-100">
                    <tr>
                      <td colSpan="2" className="px-4 py-3 text-sm font-semibold text-gray-900">Extra Subjects Total</td>
                      <td className="px-4 py-3 text-sm text-right font-bold text-gray-900">
                        ₹{feeStructure.extraSubjects.reduce((sum, s) => sum + s.fee, 0)?.toLocaleString()}
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>
          )}

          {/* Hostel Fee */}
          {feeStructure.hostelFee >= 0 && (
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                <div className="w-1 h-6 bg-green-600 rounded"></div>
                Hostel Fee
              </h3>
              <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                <div className="flex justify-between items-center">
                  <span className="text-gray-700 font-medium">Hostel Accommodation Fee</span>
                  <span className="text-xl font-bold text-gray-900">₹{feeStructure.hostelFee.toLocaleString()}</span>
                </div>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4">
            <button className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition">
              Pay Now
            </button>
            <button className="flex-1 border-2 border-gray-300 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-50 transition">
              Download Receipt
            </button>
          </div>
        </div>
      </div>
  );
};

export default StudFeeDetails;
