import { useCallback } from "react";
import { PermissionsAndroid, Alert, Linking, Platform } from "react-native";

export default function useLocationPermission() {

    // 🔹 Open app settings if user denies permission
    const openSettings = () => Linking.openSettings();

    const requestPermission = useCallback(async () => {

        // 🔹 If platform is not Android (iOS etc.) → allow directly
        if (Platform.OS !== "android") return true;

        try {

            console.log("📍 Starting location permission flow");

            //////////////////////////////////////////////////////
            // STEP 1 — Foreground Location Permission
            //////////////////////////////////////////////////////
            // Android 6+ requires runtime permission for location.
            // This permission allows the app to access location
            // while the app is in foreground.

            const fg = await PermissionsAndroid.requestMultiple([
                PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
                PermissionsAndroid.PERMISSIONS.ACCESS_COARSE_LOCATION,
            ]);

            // 🔹 Check if FINE location permission granted
            const fineGranted =
                fg[PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION] === "granted";

            if (!fineGranted) {
                Alert.alert(
                    "Location Permission Needed",
                    "Please allow location permission to continue.",
                    [{ text: "Open Settings", onPress: openSettings }]
                );

                return false;
            }

            //////////////////////////////////////////////////////
            // STEP 2 — Background Location Permission
            //////////////////////////////////////////////////////
            // IMPORTANT:
            // Android 10 (API 29) introduced ACCESS_BACKGROUND_LOCATION.
            // Android 8 / 9 DO NOT support this permission.
            //
            // So we only request this permission for Android 10+ devices.

            if (Platform.Version >= 29) {

                const bg = await PermissionsAndroid.request(
                    PermissionsAndroid.PERMISSIONS.ACCESS_BACKGROUND_LOCATION
                );

                // 🔹 If background permission granted
                if (bg === "granted") {
                    console.log("✅ Background location granted");
                    return true;
                }

                //////////////////////////////////////////////////////
                // If user denied or selected "Never Ask Again"
                //////////////////////////////////////////////////////

                Alert.alert(
                    "Background Location Required",
                    "To enable live tracking, please select 'Allow all the time' in Location permission settings.\n\nSteps:\n1. Tap Location\n2. Select 'Allow all the time'\n3. Return to the app",
                    [{ text: "Open Settings", onPress: openSettings }]
                );

                return false;
            }

            //////////////////////////////////////////////////////
            // STEP 3 — Android 8 / 9 Behavior
            //////////////////////////////////////////////////////
            // Android 8 & 9 do not require BACKGROUND_LOCATION permission.
            // If foreground permission is granted and a foreground
            // service is running, background location will still work.

            console.log("✅ Android < 10 detected → foreground permission enough");

            return true;

        } catch (e) {

            console.log("❌ Permission error:", e);

            return false;
        }

    }, []);

    return { requestPermission };
}
