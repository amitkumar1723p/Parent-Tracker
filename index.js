// /**
//  * @format
//  */

// import { AppRegistry } from 'react-native';
// import App from './App';
// import { name as appName } from './app.json';


// import notifee from '@notifee/react-native';
// // import { approveRequest, rejectRequest } from './src/services/a';

// notifee.onBackgroundEvent(async ({ detail }) => {
//     const { pressAction, notification } = detail;
//     const data = notification.data;

//     if (pressAction.id === 'accept') {
//         console.log("request accept")
//         // await approveRequest(data.requestId);
//     }

//     if (pressAction.id === 'reject') {
//         console.log("request accept")
//         // await rejectRequest(data.requestId);
//     }
// });
// AppRegistry.registerComponent(appName, () => App);



/**
 * @format
 */
// import { AppRegistry } from "react-native";
// import App from "./App";
// import { name as appName } from "./app.json";

// import notifee, { EventType } from "@notifee/react-native";

// // ✅ Redux Store + RTK Query API
// import { store } from "./src/redux/store";
// import { notificationApi } from "./src/redux/api/notificationApi";

// // ✅ Navigation Service (agar accept pe screen open karni ho)
// import { navigationRef } from "./src/navigation/NavigationService";

// // ✅ Background action handler
// notifee.onBackgroundEvent(async ({ type, detail }) => {
//     const { pressAction, notification } = detail;
//     const data = notification?.data;

//     // ✅ Only action press handle
//     if (type !== EventType.ACTION_PRESS) return;

//     const requestId = data?.requestId;

//     if (pressAction?.id === "accept") {
//         console.log("✅ Accept clicked", requestId);

//         // ✅ API Call (accept)
//         // NOTE: tumko endpoint banana hoga (acceptRequest)
//         // await store.dispatch(
//         //   notificationApi.endpoints.acceptRequest.initiate({ requestId })
//         // );

//         // ✅ optional navigation
//         // navigationRef.current?.navigate("approve-connection", { requestId });
//     }

//     if (pressAction?.id === "reject") {
//         console.log("❌ Reject clicked", requestId);

//         // ✅ API Call (reject)
//         // await store.dispatch(
//         //   notificationApi.endpoints.rejectRequest.initiate({ requestId })
//         // );
//     }

//     // ✅ Notification remove (optional)
//     if (notification?.id) {
//         await notifee.cancelNotification(notification.id);
//     }
// });

// AppRegistry.registerComponent(appName, () => App);



// /**
//  * @format
//  */
// import { AppRegistry } from "react-native";
// import App from "./App";
// import { name as appName } from "./app.json";

// import messaging from "@react-native-firebase/messaging";
// import notifee, { EventType } from "@notifee/react-native";

// import showConnectionNotification from "./src/services/showConnectionNotification";

// // ✅ 1) BACKGROUND / KILLED state me push aayi -> Notifee notification show karo
// messaging().setBackgroundMessageHandler(async remoteMessage => {
//     console.log("📩 Background message:", remoteMessage?.data);
//     await showConnectionNotification(remoteMessage);
// });

// // ✅ 2) Notification buttons click handle (Accept/Reject)
// notifee.onBackgroundEvent(async ({ type, detail }) => {
//     const { pressAction, notification } = detail;
//     const data = notification?.data;

//     if (type !== EventType.ACTION_PRESS) return;

//     if (pressAction?.id === "accept") {
//         console.log("✅ Accept clicked", data);
//         // ✅ yaha accept api call baad me karenge
//     }

//     if (pressAction?.id === "reject") {
//         console.log("❌ Reject clicked", data);
//         // ✅ yaha reject api call baad me karenge
//     }

//     if (notification?.id) {
//         await notifee.cancelNotification(notification.id);
//     }
// });

// AppRegistry.registerComponent(appName, () => App);




/**
* @format
*/
import { AppRegistry } from "react-native";
import App from "./App";
import { name as appName } from "./app.json";

import messaging from "@react-native-firebase/messaging";
import notifee, { EventType } from "@notifee/react-native";

import showConnectionNotification from "./src/services/showConnectionNotification";

// ✅ App closed / background -> message receive -> show notification
messaging().setBackgroundMessageHandler(async remoteMessage => {
    await showConnectionNotification(remoteMessage);
});

// ✅ Notification click + buttons handle (background/killed)
notifee.onBackgroundEvent(async ({ type, detail }) => {
    const { pressAction, notification } = detail;

    // ✅ Notification body click
    if (type === EventType.PRESS && pressAction?.id === "default") {
        console.log("✅ Notification pressed (background)");
        return;
    }

    // ✅ Button click
    if (type === EventType.ACTION_PRESS) {
        if (pressAction?.id === "accept") {
            console.log("✅ Accept clicked", notification?.data);
        }
        if (pressAction?.id === "reject") {
            console.log("❌ Reject clicked", notification?.data);
        }
    }
});

AppRegistry.registerComponent(appName, () => App);
