import mongoose, { Schema } from "mongoose";

interface IFavoriteList {
    userId: Schema.Types.ObjectId;
    movies: Schema.Types.ObjectId[];
}

const favoriteListSchema = new Schema<IFavoriteList>({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    movies: [
        {
            type: Schema.Types.ObjectId,
            ref: "Movie",
        },
    ],
});

const FavoriteListModel = mongoose.model<IFavoriteList>(
    "Favorites",
    favoriteListSchema,
    "favorites"
);

export { FavoriteListModel, favoriteListSchema, IFavoriteList };
