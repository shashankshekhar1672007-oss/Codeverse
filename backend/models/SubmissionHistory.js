const { Schema, model } = require("mongoose");

const submissionHistorySchema = new Schema({
  user: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
  mission: { type: Schema.Types.ObjectId, ref: "Mission", required: true, index: true },
  language: { type: String, enum: ["c", "cpp", "python", "java"], required: true },
  code: { type: String, required: true, maxlength: 65536 },
  mode: { type: String, enum: ["Run", "Submit"], default: "Submit" },
  verdict: { type: String, required: true },
  passed: { type: Boolean, default: false },
  stars: { type: Number, default: 0, min: 0, max: 3 },
  maxTimeMs: { type: Number, default: null },
  maxMemoryKb: { type: Number, default: null },
}, { timestamps: true });

submissionHistorySchema.index({ user: 1, mission: 1, createdAt: -1 });

module.exports = model("SubmissionHistory", submissionHistorySchema);
