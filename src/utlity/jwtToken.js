import jwt from "jsonwebtoken";
import { JWT_EXPAIR_TIME, JWT_KEY, REQUEST_TIME } from "../config/config.js";




export const createToken = (data)=>{
    let key = JWT_KEY;
    let expair = JWT_EXPAIR_TIME;
    let payload = data;
    let token = jwt.sign(payload,key,{expiresIn:expair});
    return token;
}




export const decodeToken=(token)=>{
    try {
        let key = JWT_KEY;
        let decodeToken = jwt.verify(token,key);
        return decodeToken;
        
    } catch (error) {
        return null;
        
    }
}
