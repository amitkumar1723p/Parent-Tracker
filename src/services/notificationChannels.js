import notifee, { AndroidImportance } from "@notifee/react-native";

export default async function createChannels() {
    try {
        console.log("🔥 createChannels() called...");

        const channelId = await notifee.createChannel({
            id: "requests",
            name: "Connection Requests",
            importance: AndroidImportance.HIGH, // ✅ FIX
        });

        //  console.log("✅ Channel created:", channelId);
        return channelId;
    } catch (e) {
        console.log("❌ createChannel error:", e);
    }
}
