import Event from "../db/schema/eventSchema.js";

// Event Create
const eventCreate=async(req, res)=>{
  const {title,description,participationLink}=req.body;
  if(!title || !description)
    return res.json({ message: "All fields are required" });

  await Event.create({
    title,
    description,
    participationLink
  })
  return res.json({ message: "Event created successfully" });
};

// Event Delete
const eventDelete=async(req, res)=>{

  const {id}=req.params;
  if(!id)
    return res.status(402).json({message:"Id is not provided"})

  const isEventExist= await Event.find({id});
  if(!isEventExist)
      return res.status(402).json({message:"Notice doesn't exist"})

  await Event.findOneAndDelete({id})

  return res.json({ message: "Notice deleted successfully" });
};

export {eventCreate,eventDelete};
