import mongoose from "mongoose";

const JobApplicationSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    phone: { type: String },
    department: { type: String },
    role: { type: String },
    experience: { type: String },
    linkedin: { type: String },
    message: { type: String },
    // Kept out of ordinary queries. Read it with .select('+resume.data').
    resume: {
      filename: { type: String, required: true },
      contentType: { type: String, required: true },
      size: { type: Number, required: true },
      data: { type: Buffer, required: true, select: false },
    },
  },
  { timestamps: true },
);

export default mongoose.models.JobApplication || mongoose.model("JobApplication", JobApplicationSchema);
