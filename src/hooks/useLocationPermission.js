import { useCallback } from "react";
import { PermissionsAndroid, Alert, Linking, Platform } from "react-native";

export default function useLocationPermission() {
    const openSettings = () => Linking.openSettings();

    const requestPermission = useCallback(async () => {

        if (Platform.OS !== "android") return true;

        try {

            console.log('forgraound serviestartb')
            //////////////////////////////////////////////////////
            // STEP 1 — Foreground
            //////////////////////////////////////////////////////
            const fg = await PermissionsAndroid.requestMultiple([
                PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
                PermissionsAndroid.PERMISSIONS.ACCESS_COARSE_LOCATION,
            ]);

            const fineGranted =
                fg[PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION] === "granted";

            if (!fineGranted) {
                Alert.alert(
                    "Location Permission Needed",
                    "Please allow location to continue",
                    [{ text: "Open Settings", onPress: openSettings }]
                );
                return false;
            }

            //////////////////////////////////////////////////////
            // STEP 2 — Background
            //////////////////////////////////////////////////////
            const bg = await PermissionsAndroid.request(
                PermissionsAndroid.PERMISSIONS.ACCESS_BACKGROUND_LOCATION
            );

            if (bg === "granted") {
                return true;
            }

            //////////////////////////////////////////////////////
            // never ask again OR denied
            //////////////////////////////////////////////////////
            Alert.alert(
                "Background Location Required",
                "Enable 'Allow all the time' so parents can track live location.",
                [{ text: "Open Settings", onPress: openSettings }]
            );

            return false;
        } catch (e) {
            console.log("Permission error:", e);
            return false;
        }
    }, []);

    return { requestPermission };
}
