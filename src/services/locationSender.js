import { getLocationSafe } from "./getLocationSafe";
import DeviceInfo from "react-native-device-info";
import { requestLocationPermission } from "./locationPermission";

export function startChildLocationTracking({ sendFn, intervalMs = 8000 }) {
    let timer = null;

    const getBatteryLevelPercent = async () => {
        const battery = await DeviceInfo.getBatteryLevel();
        return Math.round(battery * 100);
    };

    const sendLocation = async () => {
        try {
            // ✅ 1) Permission
            const granted = await requestLocationPermission();
            if (!granted) return;


            // ✅ 2) GPS-safe location
            const pos = await getLocationSafe();
            console.log(pos, "Pos")


            const batteryLevel = await getBatteryLevelPercent();

            const payload = {
                lat: pos.coords.latitude,
                lng: pos.coords.longitude,
                speed: pos.coords.speed || 0,
                heading: pos.coords.heading || 0,
                accuracy: pos.coords.accuracy || 0,
                batteryLevel,
                capturedAt: new Date().toISOString(),
            };

            console.log("📍 sending location", payload);

            await sendFn(payload);
        } catch (err) {
            console.log(err, 'err')

            console.log("❌ sendLocation skipped:", err?.message);
        }
    };

    // 🔥 first hit
    sendLocation();

    // 🔁 repeat
    timer = setInterval(sendLocation, intervalMs);

    return () => {
        if (timer) clearInterval(timer);
    };
}
