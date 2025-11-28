import mongoose from "mongoose";

const studyMaterialSchema = new mongoose.Schema({
  facultyId: { type: mongoose.Schema.Types.ObjectId, ref: "Faculty" }, // who uploaded
  title: {type:String,required:true}, // title of the material
  description:{type: String, required:true}, // short info
  fileUrl: {type:String, required:true}, // where the file is stored (like cloud/local server)
  subject: {type:String, required:true}, // subject name/code
  semester: {type:Number, required:true}, // for which semester
  department: {type:String, required:true}, 
  uploadedAt: { type: Date, default: Date.now }
});

const StudyMaterial = mongoose.model("StudyMaterial", studyMaterialSchema);

export default StudyMaterial;
