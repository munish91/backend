import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
  name: { type: String, required: true },
  startTime: { type: Date },
  endTime: { type: Date },
  owner: { type: String },
  tab: { type: String, default: "Task" },
});

export default mongoose.model("Task", taskSchema);
