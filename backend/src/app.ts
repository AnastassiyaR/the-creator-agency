import express from "express";
import { env } from "./config/env.js";
import { errorHandler } from "./middlewares/error.middleware.js";
import { signupRoutes } from "./routes/signup.routes.js";

const app = express();
app.disable("x-powered-by");
app.set("trust proxy", env.trustProxy);

app.use("/api", signupRoutes);
app.use(errorHandler);

app.listen(env.port, (error) => {
  if (error) throw error;
  console.log(`Backend listening on port ${env.port}`);
});
