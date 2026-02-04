const express=require("express");
const router=express.Router();
const controller=require('../controllers/project-controller');
const authMiddleware=require("../utils/auth");



 
// POST /api/projects create project
router.post('/',authMiddleware,controller.createProject);

router.get('/seed',authMiddleware,controller.seedProjects);
// GET/api/projects get all projects 
router.get('/',authMiddleware,controller.getAllProjects);

// GET /api/projects/:id
router.get('/:id',authMiddleware,controller.getSingleProject);

//PUT/api/projects/:id
router.put('/:id',authMiddleware,controller.updateProject);

//DELETE/api/projects/:id
router.delete('/:id',authMiddleware,controller.deleteProject);

module.exports = router;