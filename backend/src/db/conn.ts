import mongoose from "mongoose";

const uri =
    "mongodb://admin:Fullscreen123@it2810-17.idi.ntnu.no:27017/fullscreenDB?authSource=admin&authMechanism=DEFAULT";

const db = mongoose.createConnection(uri);

/**
 * Attemps to connect to mongoDB server using Mongoose
 *
 * Console logs success or error message depending on result of connection attempt
 */
const connectDB = async () => {
    try {
        db;
        console.log("Connected correctly to server!");
    } catch (err) {
        console.error(err);
    }
};

connectDB();

export default db;
