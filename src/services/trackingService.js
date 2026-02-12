import { NativeModules, AppState } from "react-native";

const { ForegroundLocation } = NativeModules;





// 🔥 auto restart tracking when app comes foreground
export const listenAppState = (token) => {
    AppState.addEventListener("change", (state) => {
        console.log("📱 AppState:", state);
        if (state === "active") {
            startTracking(token);
        }
    });
};
