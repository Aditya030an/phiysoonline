import express from "express";
import cors from "cors";
import 'dotenv/config'
import connectDb from "./config/mongodb.js";
import userRouter from "./routes/userRoute.js";
import userAppointmentRouter from "./routes/userAppointmentRoute.js";
import userPersonalDetailsRoute from "./routes/userPersonalDetailsRoute.js";
import referAFriendRouter from "./routes/referAFriendRoute.js";
import physioconnectRouter from "./routes/physioconnectRoute.js";
//App config
const app = express();
const port = process.env.PORT || 4000;
connectDb();


//middewares

app.use(express.json());
app.use(cors());

//api end points
app.use("/api/user" , userRouter);
app.use("/api/bookAppointment" , userAppointmentRouter);
app.use("/api/userDetails" , userPersonalDetailsRoute);
app.use("/api/referAFriend" , referAFriendRouter);
app.use("/api/physioconnect" , physioconnectRouter);
app.get("/" ,(req , res)=>{
    res.send("API working")
})

app.listen(port , ()=>{
    console.log("server started on PORT:" + port)
})