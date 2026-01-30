import { NativeModules, AppState } from "react-native";

const { ForegroundLocation } = NativeModules;

export const startTracking = async (token) => {
    console.log("🚀 startTracking called, token:", token);
    ForegroundLocation.start(token);
};

export const stopTracking = () => {
    console.log("🛑 stopTracking called");
    ForegroundLocation.stop();
};

// 🔥 auto restart tracking when app comes foreground
export const listenAppState = (token) => {
    AppState.addEventListener("change", (state) => {
        console.log("📱 AppState:", state);
        if (state === "active") {
            startTracking(token);
        }
    });
};
