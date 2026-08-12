import mongoose from "mongoose";


const QuestionSchema =
new mongoose.Schema({

name:{
type:String,
required:true
},


email:{
type:String,
required:true
},


title:{
type:String,
required:true
},


description:{
type:String,
required:true
},


createdAt:{
type:Date,
default:Date.now
}


});


export default mongoose.models.Question ||
mongoose.model("Question",QuestionSchema);