import mongoose from "mongoose";

const uri =
    "mongodb://admin:Fullscreen123@it2810-17.idi.ntnu.no:27017/fullscreenDB?authSource=admin&authMechanism=DEFAULT";

// Connect to MongoDB
const db = mongoose
    .connect(uri)
    .then(() => console.log("Connected to MongoDB"))
    .catch((err) => console.error("Could not connect to MongoDB", err));

export default db;
