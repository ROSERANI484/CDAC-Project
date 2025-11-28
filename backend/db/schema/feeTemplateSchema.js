import mongoose from "mongoose";

const FeeTemplateSchema = new mongoose.Schema({
  semester: Number,//1 
  department: String,// CS
  subjects: [
    {
      subjectCode: String, //CS001
      subjectName: String, // Computer Netw
      fee: Number,   // 30000
    },
  ],
  libraryFee: Number,
  otherFee: Number,
  totalFee: Number,
});

const FeeTemplate = mongoose.model("FeeTemplate", FeeTemplateSchema);

export default FeeTemplate;
