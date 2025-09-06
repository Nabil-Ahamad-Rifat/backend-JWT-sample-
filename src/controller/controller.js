import * as userService from "../service/userService.js";

export const  registerControler = async(req,res)=>{
 let result = await userService.registerService(req,res);
 return res.json(result);
}
export const loginControler = async(req,res)=>{
    let result = await userService.loginService(req,res);
    return res.json(result);
}

export const readusercontoller = async(req,res)=>{
    let result = await userService.readuserService(req,res);
    return res.json(result);
}