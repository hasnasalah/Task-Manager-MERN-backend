const express=require("express");
const router=express.Router();
const controller=require('../controllers/task-controller');
const authMiddleware=require("../utils/auth");



 
// POST /tasks create task
router.post('/:projectId/tasks',authMiddleware,controller.createTask);

// GET /projects get all tasks 
router.get('/:projectId/tasks',authMiddleware,controller.getAllTasks);

//PUT projects/:id
router.put('/:taskId',authMiddleware,controller.updateTask);

//DELETE  /tasks/:taskid
router.delete('/:taskId',authMiddleware,controller.deleteTask);

module.exports = router;