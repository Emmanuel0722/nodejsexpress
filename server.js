import express from "express";
import path from "path";
import people from "./routes/people.js";
import logger from "./middleware/logger.js";
import errorHandler from "./middleware/error.js";

const app = express();
const port = process.env.PORT;

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
// app.use(express.static(path.join(__dirname, "public")));

// Logger middleware
app.use(logger);

// Routes
app.use("/api/people", people);

// Error Handler
app.use(errorHandler);

app.listen(port, () => {
  console.log(`Listenning on port ${port}`);
});