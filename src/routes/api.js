import express from "express";
import * as userController from "../controller/controller.js"
import authMiddleware from "../middleware/authMiddleware.js";
const router = express.Router();

// example route
router.post("/register", userController.registerControler);
router.get("/login", userController.loginControler);


// privet get way 
router.get("/readuser",authMiddleware , userController.readusercontoller);


export default router;