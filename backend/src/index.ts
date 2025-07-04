import { config } from "dotenv";
config();

import express from "express";
import cors from "cors";
import multer from "multer";
import { clerkMiddleware } from "@clerk/express";
import { authorize } from "./middleware/auth.middleware";
import fs from "fs";

const PORT = process.env.PORT || 8080;
const CORS = process.env.CORS || "http://localhost:5173"
const app = express();

const storage = multer.diskStorage({
  destination: function (_, __, cb) {
    fs.mkdir("./uploads", { recursive: true }, (err) => {
      if (err) {
        console.error("Error creating uploads directory:", err);
        return cb(err, './uploads');
      }
      cb(null, "./uploads");
    });
  },
  filename: function (_, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  },
});
const upload = multer({ storage });

app.use(
  cors({
    origin: [CORS],
    credentials: true,
  })
);

app.use(express.json());

// Test route
app.use("/api/v1/test", (_, res) => {
  res.json({
    message: "Server is running",
    data: null,
    error: null,
  });
  return;
});

// Route imports
import mealRoute from "./routers/meal.route";
import clientRoute from "./routers/client.route";
import teamRoute from "./routers/team.route";
import userRoute from "./routers/user.route"
import featureFlagRoute from "./routers/featureFlag.route"

// routing based on the api endpoints
app.use(
  "/api/v1/meal",
  clerkMiddleware(),
  authorize(["admin", "team"]),
  upload.array("diet-images"),
  mealRoute
);

app.use(
  "/api/v1/client",
  clerkMiddleware(),
  clientRoute
);

app.use(
  "/api/v1/team",
  clerkMiddleware(),
  authorize(["admin", "team"]),
  teamRoute
);

app.use(
  "/api/v1/user",
  clerkMiddleware(),
  authorize(["admin"]),
  userRoute
);

app.use(
  "/api/v1/feature-flag",
  clerkMiddleware(),
  authorize(["admin", "team"]),
  featureFlagRoute
)

// serving ther server on PORT
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
