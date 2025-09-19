import { config } from "dotenv";
config();

import express from "express";
import cors from "cors";
import multer from "multer";
import { clerkMiddleware } from "@clerk/express";
import { authorize } from "./middleware/auth.middleware";
import fs from "fs";

const PORT = process.env.PORT || 8080;
const allowedOrigins =
  process.env.CORS || "http://localhost:5173,http://127.0.0.1:5500";

// Configure CORS options
const corsOptions: cors.CorsOptions = {
  origin: function (origin, callback) {
    const originList = allowedOrigins.split(",");
    if (!origin || originList.indexOf(origin) !== -1) {
      callback(null, true); // Allow the request
    } else {
      callback(new Error("Not allowed by CORS")); // Deny the request
    }
  },
  credentials: true, // Allow sending cookies and HTTP authentication credentials
};

const app = express();

const storage = multer.diskStorage({
  destination: function (_, __, cb) {
    fs.mkdir("./uploads", { recursive: true }, (err) => {
      if (err) {
        console.error("Error creating uploads directory:", err);
        return cb(err, "./uploads");
      }
      cb(null, "./uploads");
    });
  },
  filename: function (_, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  },
});
const upload = multer({ storage });

app.use(cors(corsOptions));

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
import userRoute from "./routers/user.route";
import featureFlagRoute from "./routers/featureFlag.route";
import quizRoute from "./routers/quiz.route";

// routing based on the api endpoints
app.use(
  "/api/v1/meal",
  clerkMiddleware(),
  authorize(["admin", "team"]),
  upload.array("diet-images"),
  mealRoute
);


// v1
// app.use("/api/v1/client", clerkMiddleware(), clientRoute);

// app.use(
//   "/api/v1/team",
//   clerkMiddleware(),
//   authorize(["admin", "team"]),
//   teamRoute
// );

// app.use("/api/v1/user", clerkMiddleware(), authorize(["admin"]), userRoute);

// app.use(
//   "/api/v1/feature-flag",
//   clerkMiddleware(),
//   authorize(["admin", "team"]),
//   featureFlagRoute
// );

// app.use("/api/v1/quiz", quizRoute);

// v2
app.use("/api/v2/client", clerkMiddleware(), clientRoute);

app.use(
  "/api/v2/team",
  clerkMiddleware(),
  authorize(["admin", "team"]),
  teamRoute
);

app.use("/api/v2/user", clerkMiddleware(), authorize(["admin"]), userRoute);

app.use(
  "/api/v2/feature-flag",
  clerkMiddleware(),
  authorize(["admin", "team"]),
  featureFlagRoute
);

app.use("/api/v2/quiz", quizRoute);


// serving ther server on PORT
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
