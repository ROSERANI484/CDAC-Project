import FeeTemplate from "../schema/feeTemplateSchema.js";

const seedingFeeTemplate = async () => {
  await FeeTemplate.create({
    semester: 1,
    department: "CSE",
    subjects: [
      { subjectCode: "CSE101", subjectName: "Mathematics", fee: 12000 },
      { subjectCode: "CSE102", subjectName: "Physics", fee: 10000 },
      { subjectCode: "CSE103", subjectName: "Chemistry", fee: 8000 },
      { subjectCode: "CSE104", subjectName: "Communication Skill", fee: 5000 },
      { subjectCode: "CSE105", subjectName: "Computer Science", fee: 15000 },
    ],
    libraryFee: 3000,
    otherFee: 2000,
    totalFee: 50000,
  });

  await FeeTemplate.create({
    semester: 2,
    department: "CSE",
    subjects: [
      { subjectCode: "CSE101", subjectName: "Introduction to C", fee: 10000 },
      { subjectCode: "CSE102", subjectName: "Computer Networks", fee: 8000 },
      { subjectCode: "CSE103", subjectName: "DBMS", fee: 12000 },
      { subjectCode: "CSE104", subjectName: "Maths", fee: 10000 },
      { subjectCode: "CSE105", subjectName: "Software Engineering", fee: 15000 },
      { subjectCode: "CSE106", subjectName: "OOPs", fee: 10000 },
    ],
    libraryFee: 3000,
    otherFee: 2000,
    totalFee: 65000,
  });
};

export default seedingFeeTemplate;