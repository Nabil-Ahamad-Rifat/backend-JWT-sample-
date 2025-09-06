import mongoose from "mongoose";



const Datascheme= mongoose.Schema({
    email:{type:String,require:true,unique:true, lowercase:true},
    password:{type:String,require:true},
    firstname:{type:String,require:true},
    lastname:{type:String,require:true},
    phone:{type:String,require:true},
},{
    timestanmp:true,
    versionKey:false
});
const userModel = mongoose.model("regFromData",Datascheme);
export default userModel;