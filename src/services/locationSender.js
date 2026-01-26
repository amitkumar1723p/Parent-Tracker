import Geolocation from "react-native-geolocation-service";
import DeviceInfo from "react-native-device-info";

/**
 * ✅ Call this on Child app (after login)
 * Sends location every X seconds to backend
 */
export function startChildLocationTracking({ sendFn, intervalMs = 8000 }) {
    let watchId = null;
    let timer = null;

    const getBatteryLevelPercent = async () => {
        const battery = await DeviceInfo.getBatteryLevel(); // 0..1
        return Math.round(battery * 100);
    };

    const getLocationOnce = () =>
        new Promise((resolve, reject) => {
            Geolocation.getCurrentPosition(
                (pos) => resolve(pos),
                (err) => reject(err),
                {
                    enableHighAccuracy: true,
                    timeout: 15000,
                    maximumAge: 2000,
                }
            );
        });

    const sendLocation = async () => {
        try {
            const pos = await getLocationOnce();
            const batteryLevel = await getBatteryLevelPercent();

            const payload = {
                lat: pos.coords.latitude,
                lng: pos.coords.longitude,
                speed: pos.coords.speed || 0, // m/s (may be null)
                heading: pos.coords.heading || 0,
                accuracy: pos.coords.accuracy || 0,
                batteryLevel,
                capturedAt: new Date().toISOString(),
            };

            console.log(payload, "payload")

            // ✅ sendFn should call your RTK mutation OR fetch()
            await sendFn(payload);
        } catch (e) {
            // ignore errors (permission/timeout)
            console.log("sendLocation error:", e?.message || e);
        }
    };

    // ✅ first hit instantly
    sendLocation();

    // ✅ repeat interval
    timer = setInterval(sendLocation, intervalMs);

    return () => {
        if (watchId != null) Geolocation.clearWatch(watchId);
        if (timer) clearInterval(timer);
    };
}
