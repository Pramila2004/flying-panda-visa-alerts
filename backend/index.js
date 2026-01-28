import express from "express";
import cors from "cors";
import alertsRoutes from "./routes/alerts.routes.js";
import { logger } from "./middleware/logger.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use(logger);

app.use("/alerts", alertsRoutes);

// centralized error handling
app.use((err, req, res, next) => {
  res.status(500).json({ message: err.message });
});

app.listen(3000, () => {
  console.log("Backend running at http://localhost:3000");
});
