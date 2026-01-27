// import RNAndroidLocationEnabler from "react-native-android-location-enabler";

// export async function ensureGpsEnabled() {
//     try {
//         await RNAndroidLocationEnabler.promptForEnableLocationIfNeeded({
//             interval: 10000,
//             fastInterval: 5000,
//         });
//         return true;
//     } catch (e) {
//         return false; // user canceled
//     }
// }


import { Platform } from "react-native";
import RNAndroidLocationEnabler from "react-native-android-location-enabler";

export async function ensureGpsEnabled() {
    if (Platform.OS !== "android") return true;

    try {
        console.log('check gps is enable or not ......')
        const res = await RNAndroidLocationEnabler.promptForEnableLocationIfNeeded({
            interval: 10000,
            fastInterval: 5000,
        });

        console.log(res, "response")

        // res can be "enabled" / "already-enabled"
        return true;
    } catch (e) {
        console.log(e, "e")
        // user cancelled OR error
        return false;
    }
}
