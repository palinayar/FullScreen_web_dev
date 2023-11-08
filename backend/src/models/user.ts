// External imports
import mongoose from "mongoose";
import { Schema, Model } from "mongoose";

// Internal imports
import { FavoriteListModel } from "./favorites";

interface IUser {
    _id: Schema.Types.ObjectId;
    name?: string;
    email?: string;
    age?: number;
    favoriteListId?: Schema.Types.ObjectId;
}

// User Mongoose Document
interface UserDocument extends Document, IUser {}

const userSchema = new Schema<UserDocument>({
    name: {
        type: String,
        trim: true,
        minlength: [3, "Name must be at least 3 characters long"],
    },
    email: {
        type: String,
        trim: true,
        unique: false,
    },
    age: {
        type: Number,
        min: [0, "Age must be a positive number"],
        max: [150, "Age must be less than 150"],
    },
    favoriteListId: {
        type: Schema.Types.ObjectId,
        ref: "Favorites",
    },
});

userSchema.pre("save", async function (next) {
    if (this.isNew) {
        // only do this for new documents, not updates
        try {
            // Create a new FavoriteList for the user
            const favoriteList = await FavoriteListModel.create({
                userID: this._id,
                movies: [],
            });
            // Assign the created FavoriteList's ID to the user's favoriteListId field
            this.favoriteListId = favoriteList._id;
        } catch (error) {
            console.error("Error creating favorite list:", error);
            next(error); // Pass error on if there's a failure
        }
    }
    next(); // Proceed to save the User if all is well
});

const UserModel: Model<UserDocument> = mongoose.model(
    "User",
    userSchema,
    "users"
);

export { UserModel, userSchema, IUser, UserDocument };
