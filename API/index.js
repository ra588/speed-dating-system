import mongoose from "mongoose";
// Mongo database url
const url = "mongodb+srv://miunStudentAnton:studentCloud@dt190g.lpdi2.mongodb.net/Speed-Dating"

// Mongo database connection
mongoose.connect(url, { useNewUrlParser: true });