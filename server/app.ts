import dotenv from "dotenv";
import express from "express"; // step-1: import express framework after installation

import mongoose from "mongoose"; //step 9: import mongoose after installation to be able to connect to mongoDB
import dns from "dns";

dns.setServers(["8.8.8.8", "8.8.4.4"]);

import cors from "cors";

const app = express(); // step-2: activate express and put in a container called app

dotenv.config(); //

const port = 2100; // step-3: Define the port number for the server. don't use this same port number on your laptop.
app.use(cors());
// .use() is what makes the middleware work, it is used to apply the middleware to the application.

import taskRouter from "./routes/taskRouter";

app.use(express.json());

app.use("/api/task", taskRouter);

// step-4: go to package.json under script and put "dev": nodemon app.ts to allow npm run dev work

// step-6: connect to MongoDB
// step-7: to connect to mongodb first install Mongoose (a package)
// step-8: listen to both the database and the server together.

const start = async () => {
  await mongoose.connect(
    process.env.MONGO_URI!,
  );
  console.log("database connected successfully");

  app.listen(port, () => {
    console.log(`server is running on PORT: ${port}`);
  }); // step-5: listen to the server after writing npm run dev
};

start();

// MongoDB:
// agboolat765_db_user - username
// 4UbLpX3k5mtTqDS4 - password

// mongodb+srv://agboolat765_db_user:4UbLpX3k5mtTqDS4@cluster0.n6suwi2.mongodb.net/?appName=Cluster0

// server file: this is where you run your server and connect to your database  ==> from app.js  ==> model file

//model files: this is used to define our data structure that will enter our database ==> from the model file we go to the ==> the controller file

// controller files: this file is used to define what happens between request and response. ==> from the controller files we go to Routes files.

// Routes files: this defines the request type and the routes for the particular request type. from here back to the father ==> server file(app.js)

// other files includes: middleware files, utility files etc
