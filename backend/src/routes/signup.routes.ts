import express, { Router } from "express";
import { events } from "../controllers/events.controller.js";
import * as controller from "../controllers/signup.controller.js";
import { rateLimit } from "../middlewares/rate-limit.middleware.js";

export const signupRoutes = Router();

signupRoutes.post("/subscribe", rateLimit, express.json(), controller.subscribe);
signupRoutes.get("/events", events);
signupRoutes.get("/confirm", controller.showConfirm);
signupRoutes.post(
  "/confirm",
  express.urlencoded({ extended: false }),
  controller.confirm,
);
