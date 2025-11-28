import Notice from "../db/schema/noticeSchema.js";

// Notice Create
const noticeCreate=async(req, res)=>{
  const {title,description,category,department}=req.body;
  if(!title || !description)
    return res.status(402).json({ message: "All fields are required" });

  if(title.length<10){
    return res.status(402).json({ message: "Title should be atleast 10 character long" });
  }

  if(description.length<10){
    return res.status(402).json({ message: "Description should be atleast 10 character long" });
  }

  await Notice.create({
    title,
    description,
    category,
    department,
  })

  return res.status(200).json({ message: "Notice created successfully" });
};

// Notice Delete
const noticeDelete=async(req, res)=>{
  const {id}=req.params;
  if(!id)
    return res.status(402).json({message:"Id is not provided"})

  const isNoticeExist= await Notice.findById(id);
  console.log(isNoticeExist);
  if(!isNoticeExist)
      return res.status(401).json({message:"Notice doesn't exist"})

  await Notice.findByIdAndDelete(id);

  return res.json({ message: "Notice deleted successfully" });
};

// All Notices
const allNotices=async(req,res)=>{
  const notices=await Notice.find().sort({ createdAt: -1});
  if(!notices)
      return res.status(402).json({message:"Notices doesn't exist"})

  return res.status(200).json({notices});
}

export {noticeCreate,noticeDelete,allNotices};
