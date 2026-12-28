import express from "express";
import { env } from "./config/env.js";
import { errorHandler } from "./middlewares/error.middleware.js";
import { collectMetrics } from "./middlewares/metrics.middleware.js";
import { signupRoutes } from "./routes/signup.routes.js";
import * as metrics from "./services/metrics.service.js";

const app = express();
app.disable("x-powered-by");
app.set("trust proxy", env.trustProxy);

app.use(collectMetrics);
app.use("/api", signupRoutes);
app.use(errorHandler);

app.listen(env.port, (error) => {
  if (error) throw error;
  console.log(`Backend listening on port ${env.port}`);
});

// Separate port, so metrics are not reachable through the public API.
const metricsApp = express();
metricsApp.disable("x-powered-by");
metricsApp.get("/metrics", (_req, res) => {
  res.type("text/plain; version=0.0.4").send(metrics.render());
});
metricsApp.listen(env.metricsPort, (error) => {
  if (error) throw error;
  console.log(`Metrics listening on port ${env.metricsPort}`);
});
