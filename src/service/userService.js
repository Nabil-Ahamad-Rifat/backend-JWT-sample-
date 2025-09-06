import userModel from "../model/Profilmodel.js";
import { createToken } from "../utlity/jwtToken.js";

export const registerService = async (req, res) => {
  try {
    let reqbody = req.body;
    let data = await userModel.create(reqbody);
    return {
      status: true,
      data: data,
    };
  } catch (error) {
    return {
      status: false,
      error: error.toString(),
    };
  }
};

// export const loginService = async (req, res) => {
//   try {
//     let resbody = req.body;
//     let matchingStage = {$match:{email:resbody.email,password:resbody.password}};
//     let projectionStage = {
//         $project:{
//             _id:0,
//             password:0,
//             firstname:1,
//             lastname:1,
//             email:1
//         }
//     }
//     let data = await userModel.aggregate([
//         matchingStage,projectionStage
//     ])
//     return{
//         status:true,
//         data:data
//     }
//   } catch (error) {

//     return {
//       status: false,
//       error: error.toString(),
//     };
//   }
// };

export const loginService = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Aggregation pipeline
    const pipeline = [
      { $match: { email, password } },
      {
        $project: {
          _id: 0,
          firstname: 1,
          lastname: 1,
          email: 1,
        },
      },
    ];

    const data = await userModel.aggregate(pipeline);
    console.log("User:", data);

    // ---------- Proper if/else ----------
    if (!data || data.length === 0) {
      // ❌ No user found
      return {
        status: false,
        message: "Invalid email or password",
      };
    } else {
      // ✅ User found
      const token = createToken({ user: data[0] });
      console.log("Token:", token);

      // Cookie options
      const options = {
        maxAge: 30 * 24 * 60 * 60 * 1000, // 30 days
        httpOnly: true,
        secure: true,
        sameSite: "none",
      };

      res.cookie("Token", token, options);

      return {
        status: true,
        data: data[0],
        token,
      };
    }
  } catch (error) {
    return {
      status: false,
      error: error.toString(),
    };
  }
};
 

export const readuserService = async(req,res)=>{
  try {
    let email = req.headers.email;
    // req.email = email;?
    console.log("Email from token service :", email);
    let pipeline =[
     { $match :{email: email}},
     { $project:{
        _id:0,
        password:0
      }}
    ]
    let data = await userModel.aggregate(pipeline);
    console.log("User data:", data);
    return{
      status:true,
      data: data,
    }

  } catch (error) {
    return {
      status: false,
      error: error.toString(),
    };
  }
}