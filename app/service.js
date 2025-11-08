import express from "express";
import dotenv from "dotenv";
import { dbClient } from "../config/db.js";
import  {todoRouter}  from "../router/todoRouter.js";

dotenv.config();
dbClient();

const app = express();

app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.set("view engine", "ejs");

app.use("/", todoRouter);
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(` server is running on ${PORT}`));
