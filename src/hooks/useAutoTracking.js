import { useEffect } from "react";
import { AppState, NativeModules } from "react-native";
import useLocationPermission from "./useLocationPermission";
import { getTokens } from "../utils/keychainStorage";

export default function useAutoTracking() {
    const { requestPermission } = useLocationPermission();
    const { ForegroundLocation } = NativeModules;

    useEffect(() => {
        let listener = null;

        const startService = async () => {
            const granted = await requestPermission();
            console.log(granted, "useLocationPermission"

            )
            if (!granted) return;


            const token = await getTokens();

            if (token?.accessToken) {
                try {
                    ForegroundLocation.start({
                        token: token.accessToken,
                        baseUrl: 'http://10.79.46.12:4000/api/tracking/v1/child/update-live', // 👈 yahi se control
                    })
                    console.log("✅ Tracking ALWAYS ON");
                } catch (e) {
                    console.log(e, "error")
                }
            }
        };

        //////////////////////////////////////////////////////
        // ONLY start — NEVER STOP
        // //////////////////////////////////////////////////////
        startService();

        listener = AppState.addEventListener("change", (state) => {
            if (state === "active") {
                startService(); // ensure running
            }
        });

        //////////////////////////////////////////////////////
        // DO NOT STOP HERE
        //////////////////////////////////////////////////////
        return () => {
            listener?.remove();
            // ❌ no stopService()
        };
    }, []);
}
