import { Router } from "express";
import { sendMail } from "./email.controller.js";

const emailRoute=Router();

emailRoute.post("/send",sendMail)

export default emailRoute;