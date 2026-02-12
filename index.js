import 'react-native-gesture-handler';
import { AppRegistry } from "react-native";
import App from "./App";
import { name as appName } from "./app.json";

import messaging from "@react-native-firebase/messaging";
import notifee, { EventType } from "@notifee/react-native";

import showConnectionNotification from "./src/services/showConnectionNotification";
import {
    acceptConnectionFromNotification,
    rejectConnectionFromNotification,
} from "./src/services/notificationActions";

// ✅ App closed / background -> message receive -> show notification
messaging().setBackgroundMessageHandler(async remoteMessage => {
    await showConnectionNotification(remoteMessage);
});

// ✅ Notification click + buttons handle (background/killed)
notifee.onBackgroundEvent(async ({ type, detail }) => {
    const { pressAction, notification } = detail;
    const data = notification?.data || {};
    const childId = data?.childId; // ✅ must exist

    try {
        // ✅ Button click
        if (type === EventType.ACTION_PRESS) {
            if (!childId) {
                console.log("❌ requestId missing in notification data");
                return;
            }

            if (pressAction?.id === "accept") {
                console.log("✅ Accept clicked", data);
                await acceptConnectionFromNotification(childId);

                // ✅ optional: remove notification
                await notifee.cancelNotification(notification.id);
            }

            if (pressAction?.id === "reject") {
                console.log("❌ Reject clicked", data);
                await rejectConnectionFromNotification(childId);

                await notifee.cancelNotification(notification.id);
            }
        }

        // ✅ Notification body click
        if (type === EventType.PRESS && pressAction?.id === "default") {
            console.log("✅ Notification pressed (background)", data);
        }
    } catch (err) {
        console.log("❌ Notification action API error:", err);
    }
});

AppRegistry.registerComponent(appName, () => App);
