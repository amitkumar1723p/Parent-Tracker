import { useEffect, useRef } from "react";
import { Alert, AppState, NativeModules } from "react-native";
import useLocationPermission from "./useLocationPermission";
import { getTokens } from "../utils/keychainStorage";
import { ENV } from "../../config/env";

const { ForegroundLocation } = NativeModules;

export default function useAutoTracking(enabled = true) {
    const { requestPermission } = useLocationPermission();

    const isServiceStarting = useRef(false);
    const isServiceStarted = useRef(false);

    useEffect(() => {
        let listener;

        const startService = async () => {
            // 🔥 prevent multiple simultaneous calls
            if (isServiceStarting.current || isServiceStarted.current) {
                return;
            }

            isServiceStarting.current = true;

            try {
                const baseUrl = `${ENV.BASE_URL}/api/tracking/v1/child/update-live`
                console.log(baseUrl, "baseUrl")


                const granted = await requestPermission();
                Alert.alert(`${granted, baseUrl}  granted`)
                if (!granted) return;

                const tokenData = await getTokens();
                if (!tokenData?.accessToken) return;

                console.log("🚀 Starting service...");
                console.log(ENV.BASE_URL, "=============")
                ForegroundLocation.start({
                    token: tokenData.accessToken,
                    baseUrl: baseUrl,
                });


                isServiceStarted.current = true;

                console.log("✅ Foreground Tracking Started");
            } catch (error) {
                console.log("Start service error:", error);
            } finally {
                isServiceStarting.current = false;
            }
        };

        const stopService = () => {
            try {
                ForegroundLocation.stop();
                isServiceStarted.current = false;
                console.log("🛑 Foreground Tracking Stopped");
            } catch (error) {
                console.log("Stop service error:", error);
            }
        };

        if (enabled) {
            startService();
        } else {
            stopService();
        }

        listener = AppState.addEventListener("change", (state) => {
            if (state === "active" && enabled && !isServiceStarted.current) {
                startService();
            }
        });

        return () => {
            listener?.remove();
        };
    }, [enabled]);
}
