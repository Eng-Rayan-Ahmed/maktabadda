import express from "express";
import { login, register } from "./controller.js";

const authRoute = express.Router();

authRoute.post("/login", login);
authRoute.post("/register", register); // ← Tan ku dar!

export default authRoute;