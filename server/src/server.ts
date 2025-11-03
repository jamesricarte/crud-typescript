import express, { Request, Response } from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

// Connect mongodb atlas
mongoose
  .connect(process.env.MONGO_URI!)
  .then(() => console.log("✅ Connected to MongoDB Atlas"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// Example schema
const taskSchema = new mongoose.Schema({
  name: String,
});

// Create a model
const Task = mongoose.model("Task", taskSchema);

// Create task
app.post("/api/tasks", async (req: Request, res: Response) => {
  try {
    const task = new Task(req.body);
    await task.save();

    res.status(201).json({
      success: true,
      message: "Task added successfully",
      data: task,
    });
  } catch (err: any) {
    console.error("Error creating task:", err);
    res.status(400).json({ message: err.message });
  }
});

// Get all tasks
app.get("/api/tasks", async (req: Request, res: Response) => {
  try {
    const task = await Task.find();
    res.status(200).json({
      success: true,
      message: "Tasks fetched successfully",
      data: task,
    });
  } catch (err: any) {
    console.error("Error fetching tasks:", err);
    res.status(400).json({ message: err.message });
  }
});

// Get task
app.get("/api/tasks/:id", async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const task = await Task.findById(id);
    if (!task) return res.status(404).json({ message: "Task not found" });

    res
      .status(200)
      .json({ success: true, message: "Fetched task", data: task });
  } catch (err: any) {
    console.error("Error fetching task:", err);
    res.status(400).json({ message: err.message });
  }
});

// Update task
app.put("/api/tasks/:id", async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const updatedTask = await Task.findByIdAndUpdate(id, req.body, {
      new: true,
    });

    if (!updatedTask)
      return res.status(404).json({ message: "Task not found" });

    res.status(200).json({
      success: true,
      message: "Task updated successfully",
      data: updatedTask,
    });
  } catch (err: any) {
    console.error("Error updating task:", err);
    res.status(400).json({ message: err.message });
  }
});

// Delete task
app.delete("/api/tasks/:id", async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const task = await Task.findByIdAndDelete(id);

    if (!task)
      return res
        .status(404)
        .json({ success: false, message: "Task not found" });

    res.status(200).json({
      success: true,
      message: "Task deleted successfully!",
      data: task,
    });
  } catch (err: any) {
    console.error("Error deleting task:", err);
    res.status(400).json({ message: err.message });
  }
});

app.listen(3000, () => {
  console.log("Server is running at port 3000");
});
