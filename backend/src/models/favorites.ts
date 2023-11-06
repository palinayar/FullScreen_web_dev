import mongoose from "mongoose";
import { Schema, Model } from "mongoose";

export interface IFavoriteList {
    _id: Schema.Types.ObjectId;
    userID: Schema.Types.ObjectId;
    movies: Schema.Types.ObjectId[];
}

interface FavoriteListDocument extends Document, IFavoriteList {}

const favoriteListSchema = new Schema({
    userID: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    movies: [
        {
            type: Schema.Types.ObjectId,
            ref: "Movie",
        },
    ],
});

const FavoriteListModel: Model<FavoriteListDocument> =
    mongoose.model<FavoriteListDocument>(
        "Favorites",
        favoriteListSchema,
        "favorites"
    );

export { FavoriteListModel, favoriteListSchema, FavoriteListDocument };
