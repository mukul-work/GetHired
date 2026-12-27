import mongoose from "mongoose";

const placementSchema = new mongoose.Schema(
  {
    studentName: { type: String, required: true },
    branch: {
      type: String,
      required: true,
      enum: ["CSE", "IT", "ECE", "ME", "CE", "EEE","CIVIL","ELCE","CSAI","CSAIML"],
    },
    company: { type: String, required: true },
    role: { type: String, required: true },
    // the package should use LPA as its unit. If the package crosses 100 LPA, then appropriate changes will be done on the frontend
    package: { type: Number, required: true },
    year: { type: Number, required: true },
    type: {
      type: String,
      enum: ["On-Campus", "Off-Campus", "Internship"],
      default: "On-Campus",
    },
  },
  { timestamps: true },
);

export default mongoose.model("Placement", placementSchema);
