import mongoose from "mongoose";
import express from "express";
import cors from "cors";

// Mongo database url
const url = "mongodb+srv://miunStudentAnton:studentCloud@dt190g.lpdi2.mongodb.net/Speed-Dating"

// Mongo database connection
mongoose.connect(url, { useNewUrlParser: true });

// Create an Express application
const app = express();

app.use(cors()); // CORS-enabled for all origins!

app.use(express.json())

app.use(express.urlencoded({extended: true}))

// Define the port the server will accept connections on
const port = process.env.PORT || 3000;
      
// Start the server
app.listen(port, function() {
  console.log(`Server is running on port ${port}`);
});


// Specified routes for the collections in the database
import Profile from "./routes/Profile.js";
import Event from "./routes/Event.js";
import Meeting from "./routes/Meeting.js";
import DateResults from "./routes/Date-results.js";


// keywords for the backend
app.use('/api/profile', Profile);
app.use('/api/event', Event);
app.use('/api/meeting', Meeting);
app.use('/api/dateResults', DateResults);