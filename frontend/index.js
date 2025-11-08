import express from "express";
import axios from "axios";
import bodyParser from "body-parser";
import path from "path";
import { fileURLToPath } from "url";
import 'dotenv/config'

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const BACKEND_API_URL = process.env.BACKEND_API_URL || "http://0.0.0.0:5000";
const port = 5001;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// Set view engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// ROUTES

// Home route
app.get("/", (req, res) => {
  res.render("index", { errorMessage: null });
});

app.post("/", async (req, res) => {
  try {
    const data = req.body;
    console.log(data);

    const response = await axios.post(`${BACKEND_API_URL}/submit`, data);
    console.log(response.data);

    if (response.status === 200 && response.data.status === true) {
      return res.redirect("/success");
    } else {
      return res.render("index", { errorMessage: "Submission failed" });
    }
  } catch (err) {
    console.error(err);
    return res.render("index", { errorMessage: "Submission failed" });
  }
});

// Todo route
app.get("/todo", (req, res) => {
  res.render("todoTemplate", { errorMessage: null });
});

app.post("/todo", async (req, res) => {
  try {
    const data = req.body;
    console.log(data);

    const response = await axios.post(`${BACKEND_API_URL}/submittodoitem`, data);
    console.log(response.data);

    if (response.status === 200 && response.data.status === true) {
      return res.redirect("/success");
    } else {
      return res.render("todoTemplate", { errorMessage: "Submission failed" });
    }
  } catch (err) {
    console.error(err);
    return res.render("todoTemplate", { errorMessage: "Submission failed" });
  }
});

// Success route
app.get("/success", (req, res) => {
  res.render("success");
});

// Start server
app.listen(port, "0.0.0.0", () => {
  console.log(`Server running on port ${port}`);
});
