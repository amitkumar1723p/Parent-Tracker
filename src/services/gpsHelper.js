import RNAndroidLocationEnabler from "react-native-android-location-enabler";

export async function ensureGpsEnabled() {
    try {
        await RNAndroidLocationEnabler.promptForEnableLocationIfNeeded({
            interval: 10000,
            fastInterval: 5000,
        });
        return true;
    } catch (e) {
        return false; // user canceled
    }
}
