import { atom } from "recoil";

export const userState = atom({
    key: "userState",
    default: localStorage.getItem("userId") || "",
    effects_UNSTABLE: [
        ({ onSet }) => {
            onSet((newUserId) => {
                localStorage.setItem("userId", JSON.stringify(newUserId));
            });
        },
    ],
});
