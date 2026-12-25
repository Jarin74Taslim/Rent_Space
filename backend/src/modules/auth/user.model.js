import mongoose from "mongoose";

const UaerSchema = new mongoose.Schema({
     fullName:
     {
        type:String,
        require:true,
        trim:true,
        minLength:3,
        maxLength:50
     },
    email:
      {
        type:String,
        require:true,
        unique:true,
        trim:true,
        lowercase:true
     },
    password:
      {
        type:String,
        require:true,
        minLength:8,
        select:false
     },
     profession:{
        type:String,
        enum:['Student', 'Job-holder','business','Others'],
        default:'other'
     },
     institutionOrCompany:
     {
        type:String,
        default:''
     },
     gender:
     {
         type:String,
         enum:['male','female','any'],
         default:'any'
     }

})