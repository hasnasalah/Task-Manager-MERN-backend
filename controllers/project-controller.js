
require("dotenv").config();
const Project=require("../models/Project");
async function getAllProjects (req, res){
  try {
    const projects = await Project.find({user:req.user._id});
    res.json(projects);
  } catch (err) {
    res.status(500).json(err);
  }
}
// get single project
async function getSingleProject(req,res){
       const project=await Project.findOne({_id: req.id,
      user: req.user._id});
      res.json(project);

    try{

    }catch(err){
         res.status(500).json(err); 
    }
}
// Create a new project
async function createProject(req, res){
  try {
    const project = await Project.create({
       name: req.body.name,
      description: req.body.description,
      DueDate:req.body.DueDate,
      user: req.user._id
     
    });
    res.status(201).json(project);
  } catch (err) {
    res.status(400).json(err);
  }
}
//Update a note
async function updateProject(req, res){
  try {
    // This needs an authorization check
     const project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({ message: 'No project found with this id!' });
    }

    if (project.user.toString()!== req.user._id.toString()) {
    return res.status(403).json({
      message: "User is not authorized to update this project."
    })}

    const updatedProject = await Project.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json({"this is the updated Project":updatedProject});
  } catch (err) {
    res.status(500).json(err);
  }
}
// - Delete a note
async function deleteProject(req, res){
  try {
    // an authorization check
    const project = await Project.findById({_id:req.params.id});
    if (!project) {
      return res.status(404).json({ message: 'No project found with this id!' });
    }
    if (project.user.toString()!== req.user._id.toString()) {
    return res.status(403).json({
      message: "User is not authorized to delete this project."
    })}
    //
    const projectTodelete=await Project.findByIdAndDelete({_id:req.params.id
    });
    res.json({ "this the deleted Project": projectTodelete});
  } catch (err) {
    res.status(500).json(err);
  }
}
async function seedProjects(req, res) {
  try {
    await Project.deleteMany({});
    await Project.create(
      {
        name: "Title 1",
        description: "Body 1",
        DueDate:"2026-02-26",
         user:"697e4c6ee76045a05e2b0c8f"
      },
      {
        name: "Title 2",
        description: "Body 2",
        DueDate:"2026-02-26",
         user: "697e4c6ee76045a05e2b0c8f"
      },
      {
        name: "Title 3",
        description: "Body 3",
        DueDate:"2026-02-26",
         user:"697e4c6ee76045a05e2b0c8f"
      },
    );
    res.status(201).json({ message: "Database seeded." });
  } catch(error) {
    console.error(error);
    res.status(400).json({ error: error.message });
  }
}

module.exports={deleteProject,updateProject,createProject,getAllProjects,getSingleProject,seedProjects}