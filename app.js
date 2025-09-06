import express   from "express";
import cors from "cors";
import rateLimit from "express-rate-limit";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import { DATA_URL, MAX_JSON_SIZE, REQUEST_NUMBER, URL_ENCODE, WEB_CAHSE } from "./src/config/config.js";
import mongoose from "mongoose";
import router from "./src/routes/api.js";

const app = express();


// apps use default meddle ware 
app.use(cors());
app.use(express.json({limit:MAX_JSON_SIZE}));//read limite use 
app.use(express.urlencoded({extended:URL_ENCODE}))
app.use(helmet());
app.use(cookieParser());

///app use linit 
const limit = rateLimit({windowMs:REQUEST_NUMBER, max:REQUEST_NUMBER});
app.use(limit);


// cache
app.set('etag',WEB_CAHSE);

// database connection
mongoose.connect(DATA_URL, { autoIndex: true })
  .then(() => {
    console.log("mongoDB is connected");
  }).catch((err) => {
    console.log("mongo is not connected", err);
  });
//
app.use("/api/v1",router)



export default app;