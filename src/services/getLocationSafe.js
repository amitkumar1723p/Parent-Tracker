import Geolocation from "react-native-geolocation-service";
import { Alert, Linking } from "react-native";

export function getLocationSafe() {
    return new Promise((resolve, reject) => {
        Geolocation.getCurrentPosition(
            resolve,
            (err) => {
                // ❌ GPS / location services OFF
                if (err.code === 2) {
                    Alert.alert(
                        "Location Disabled",
                        "Please enable Location Services to share live location",
                        [
                            { text: "Cancel", style: "cancel" },
                            { text: "Enable", onPress: () => Linking.openSettings() },
                        ]
                    );
                }
                reject(err);
            },
            {
                enableHighAccuracy: true,
                timeout: 15000,
                maximumAge: 2000,
            }
        );
    });
}
