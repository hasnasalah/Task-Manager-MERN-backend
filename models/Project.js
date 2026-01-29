const {Schema,model}=require("mongoose");
const ProjectSchema = new Schema(
  {
    name: {
      type: String,
      required: true
    },
    description:{
      type:String,
      required:true
    }

    
  ,
  timestamps: true,
  user: {
  type: Schema.Types.ObjectId,
  ref: 'User',
  required: true
}
}
);
const Project=model("Project",ProjectSchema)

module.exports = Project;