const express = require("express");
const cors = require("cors");
const connection = require("./config/db"); // your DB connection
const adminRouter = require("./router/admin.router"); // routes
const userRouter=require("./router/user.router")

const app = express();
const port = 4000;

// Middleware
app.use(cors());
app.use(express.json()); // parse JSON
app.use("/uploads", express.static("uploads"));

// Routes
app.use("/admin", adminRouter);
app.use("/user",userRouter)

// Connect DB
connection();

// Start server
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
