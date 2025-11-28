import mongoose from "mongoose";

const feeSchema = new mongoose.Schema({
  studentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Student",
  },

// 68d97267abd0e1017f46a2ef  >> 68d8189dea8c85d0196421dc
  feeTemplate: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "FeeTemplate",
  },
  coreSubjects: [
    {
      subjectCode: String,
      subjectName: String,
      fee: Number,
    },
  ],
  extraSubjects: [
    {
      subjectCode: String,
      subjectName: String,
      fee: Number,
    },
    
  ],
  hostelFee: { type: Number, default: 0 },
  totalFee: {type:Number},
  amountPaid: {
    type: Number,
    default: 0,
  },
  pendingAmount:{type:Number},
  status: {
    type: String,
    enum: ["Pending", "Partial", "Paid"],
    default: "Pending",
  },
  lastUpdated: {
    type: Date,
    default: Date.now,
  },
});

const Fee = mongoose.model("fee", feeSchema);

export default Fee;
