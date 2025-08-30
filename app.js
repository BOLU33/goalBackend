const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const goalRoutes = require("./routes/goalRoutes");

// initialize the express application
const app = express();

const port = process.env.PORT || 2468;

app.use(cors());

// middleware
app.use(express.json());

//Route middleware
app.use("/api/goals", goalRoutes);

const door = async () => {
  await mongoose.connect(process.env.MONGO_URI);

  console.log("Database connected successfully");

  app.listen(port, () => {
    console.log(`server is running on port ${port}`);
  });
};

door();

//boluadebakin30
//loUUmT0PVjdnz7M0
//mongodb+srv://boluadebakin30:loUUmT0PVjdnz7M0@cluster0.r6chc0i.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0
//https://goalfrontend.vercel.app/
