const express=require("express");
const router=express.Router();
const controller=require('../controllers/project-controller');
const authMiddleware=require("../utils/auth");



 
// POST /api/projects create project
router.post('/projects',authMiddleware,controller.createProject);

// GET/api/projects get all projects 
router.get('/projects',authMiddleware,controller.getAllProjects);

// GET /api/projects/:id
router.get('/project/:id',authMiddleware,controller.getSingleProject);

//PUT/api/projects/:id
router.put('projects/:id',authMiddleware,controller.updateProject);

//DELETE/api/projects/:id
router.delete('/projects/:id',authMiddleware,controller.deleteProject);

module.exports = router;