const express = require("express");
const app = express();
const cookieParser = require("cookie-parser");
const path = require("path");

const { connectToMongoDB } = require("./connect");

const urlRoute = require("./routes/url");
const staticRoute = require("./routes/staticRouter");
const userRoute = require("./routes/user");

const {
    checkForAuthentication,
    restrictTo,
} = require("./middlewares/auth");

// View Engine
app.set("view engine", "ejs");
app.set("views", path.resolve("./views"));

const port = 8001;

// MongoDB Connection
connectToMongoDB("mongodb://localhost:27017/short-url")
    .then(() => console.log("MongoDB Connected"))
    .catch((err) => console.log(err));

// --------------------
// Middlewares
// --------------------
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

// This should run before any routes
app.use(checkForAuthentication);

// --------------------
// Public Routes
// --------------------
app.use("/", staticRoute);      // Home, Login, Signup pages
app.use("/user", userRoute);    // Login & Signup APIs


// --------------------
// Protected Routes
// --------------------
app.use(
    "/url",
    restrictTo(["NORMAL","ADMIN"]),
    urlRoute
);

app.listen(port, () => {
    console.log(`Server Started at Port ${port}`);
});