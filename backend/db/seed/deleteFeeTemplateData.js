import FeeTemplate from "../schema/feeTemplateSchema.js";

const deleteFeeTemplateData = async () => {
  await FeeTemplate.deleteMany();
};



export default deleteFeeTemplateData;