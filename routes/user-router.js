const express=require("express");
const router=express.Router();
const controller=require('../controllers/user-controller');

 
// POST /api/users/register
router.post('/register',controller.register);
 
// POST /api/users/login -
router.post('/login',controller.login);
module.exports = router;