const {Schema,model}=require("mongoose");

const TaskSchema = new Schema(
  {
    title: {
      type: String,
      required: true
    },
    description:{
       type: String,
      required: true
    },
    status: {
        type:String,
       enum:{values:[
     "todo","in-progress","done",]
    },
        default:"To Do",
   },
   priority:{
    type:String,
    enum:{values:["Low","Medium","High"],default:"Medium"}
   },
    project: {
      type: Schema.Types.ObjectId,
      ref: "Project",
      required: true
    }
  }
  ,
 {timestamps: true}

);
const Task=model("Task", TaskSchema);

module.exports = Task;
