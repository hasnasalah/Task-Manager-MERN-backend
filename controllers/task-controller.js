
require("dotenv").config();
const Task=require("../models/Task");
const Project=require("../models/Project");

async function getAllTasks (req, res){
  try {
       const { projectId } = req.params;

    const project = await Project.findOne({
      _id: projectId,
      user: req.user._id
    });
    if(!project){
        return res.status(403).json({message: "not authorized"})
    }
    const tasks = await Task.find({project:req.params.projectId});
    res.json(tasks);
  } catch (err) {
    res.status(500).json(err);
  }
}
// Create a new project
async function createTask(req, res){
  try {
     const { projectId } = req.params;

    const project = await Project.findOne({
      _id: projectId,
      user: req.user._id
    });
    if(!project){
        return res.status(403).json({message: "not authorized"})
    }
    const task = await Task.create({
       title: req.body.title,
      description: req.body.description,
      status:req.body.status,
      priority:req.body.priority,
     project:req.params.projectId
     
    });
    res.status(201).json(task);
  } catch (err) {
    res.status(400).json(err);
  }
}
//Update a note
async function updateTask(req, res){
   try {
    const task = await Task.findById(req.params.taskId);
    if (!task) {
      return res.status(404).json({ message: "No task found!" });
    }

    const project = await Project.findOne({
      _id: task.project,
      user: req.user._id
    });

    if (!project) {
      return res.status(403).json({ message: "Not authorized" });
    }

    const updatedTask = await Task.findByIdAndUpdate(
      req.params.taskId,
      req.body,
      { new: true }
    );

    res.json(updatedTask);
  } catch (err) {
    res.status(500).json(err);
  }
}
// - Delete a note
async function deleteTask(req, res){
  try {
     const task = await Task.findById(req.params.taskId);
  
    if (!task) {
      return res.status(404).json({ message: 'No task found!' });
    }
       const project=await Project.findOne({_id: task.project,
      user: req.user._id});
    if(!project){
      return res.status(404).json({ message: 'User is not authorized to update this project.' });
    }
    //
    const taskTodelete=await Task.findByIdAndDelete({_id:req.params.taskId
    });
  
    res.json({ message: "task deleted"});
  } catch (err) {
    res.status(500).json(err);
  }
}
module.exports={deleteTask,updateTask,createTask,getAllTasks}