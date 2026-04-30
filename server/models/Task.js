import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
  title: String,
  status: { type: String, default: "todo" },
  deadline: Date,
  userId: String
});

export default mongoose.model("Task", taskSchema);