require('dotenv').config();
const express = require('express');
const db = require('./config/connection');
const userRoute = require('./routes/user-router');
const projectRoute=require('./routes/project-router');
const taskRoute=require('./routes/task-router');
const app = express();
const PORT = process.env.PORT||3001;
 
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
 db();
 
app.use("/api/user",userRoute);
app.use("/api/projects",projectRoute);
app.use("/api/tasks",taskRoute);


app.listen(PORT, () =>
  console.log(`SERVER RUNNING ON PORT 👉 ${PORT}`)
);
