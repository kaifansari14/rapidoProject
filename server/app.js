import express from "express";
import dotenv from "dotenv";
dotenv.config();

import "./utils/dbconnect.js";
import userRouter from "./controller/public/user.js";
import router from "./controller/private/user.js";
import authmiddleware from "./auth/auth.js";
import riderRouter from "./controller/public/rider.js";
import privateRouter from "./controller/private/rider.js";


const app = express();
app.use(express.json());
const port = process.env.PORT;




app.get("/", (req, res) => {
  try {
    res.status(200).json({ msg: "hiii" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: error });
  }
});


app.use("/public/user", userRouter);

app.use("/public/rider", riderRouter);

app.use(authmiddleware);

app.use("/private", router);

app.use("/private/rider", privateRouter);



app.listen(port, () => {
  console.log(`server start at http://localhost:${port}`);
});
