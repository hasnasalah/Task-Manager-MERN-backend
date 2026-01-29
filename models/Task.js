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
     "To Do","In Progress","Done",]
    },
        default:"To Do",
   },
    project: {
      type: Schema.Types.ObjectId,
      ref: "Project",
      required: true
    }
  ,
 timestamps: true
}
);
const Task=model("Task", TaskSchema);

module.exports = Task;
