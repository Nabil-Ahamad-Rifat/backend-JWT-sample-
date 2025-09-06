import { decodeToken } from "../utlity/jwtToken.js";

export default (req, res ,next)=>{
    let token = req.cookies["Token"];
    console.log("Token from cookie:", token);
    if(token){
        let decode = decodeToken(token);
        console.log("Decoded Token:", decode);
        if(decode === null){
            return res.status(401).json({
                status:false,
                message:"Unauthorized user"
            });
        }else{
            let email = decode.user.email;
            req.headers.email = email;
            console.log("Email from token:", email);
        }
    }
    next();
}