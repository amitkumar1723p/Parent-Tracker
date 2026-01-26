import { PermissionsAndroid, Platform, Alert, Linking } from "react-native";

export async function requestLocationPermission() {
    if (Platform.OS !== "android") return true;

    const fine = PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION;

    const alreadyGranted = await PermissionsAndroid.check(fine);
    if (alreadyGranted) return true;

    const status = await PermissionsAndroid.request(fine, {
        title: "Location Permission Required",
        message: "SafeTracker needs location access to share live location with parent.",
        buttonPositive: "Allow",
        buttonNegative: "Cancel",
        buttonNeutral: "Ask Me Later",
    });

    if (status === PermissionsAndroid.RESULTS.GRANTED) return true;

    if (status === PermissionsAndroid.RESULTS.NEVER_ASK_AGAIN) {
        Alert.alert(
            "Permission Blocked",
            "Please enable location permission from Settings.",
            [
                { text: "Cancel", style: "cancel" },
                { text: "Open Settings", onPress: () => Linking.openSettings() },
            ]
        );
    }

    return false;
}
