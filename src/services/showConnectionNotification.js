// import notifee from '@notifee/react-native';

// export async function showConnectionNotification(remoteMessage) {
//     const { data } = remoteMessage;

//     await notifee.displayNotification({
//         title: data.title,
//         body: data.body,
//         android: {
//             channelId: 'requests',
//             pressAction: { id: 'default' },
//             actions: [
//                 {
//                     title: '✅ Accept',
//                     pressAction: { id: 'accept' },
//                 },
//                 {
//                     title: '❌ Reject',
//                     pressAction: { id: 'reject' },
//                 },
//             ],
//         },
//         data,
//     });
// }


import notifee from "@notifee/react-native";

export default async function showConnectionNotification(remoteMessage) {
    try {
        const { data } = remoteMessage;



        await notifee.displayNotification({
            title: data?.title || "Connection Request",
            body: data?.body || "New request received",
            android: {
                channelId: "requests",


                // ✅ IMPORTANT
                smallIcon: "ic_launcher",
                pressAction: { id: "default" },
                actions: [
                    {
                        title: "✅ ACCEPT",
                        pressAction: { id: "accept", launchActivity: "default" },
                    },
                    {
                        title: "❌ REJECT",
                        pressAction: { id: "reject", launchActivity: "default" },
                    },
                ],
            },
            data,
        });


    } catch (err) {
        console.log("❌ Notifee display error:", err);
    }
}
