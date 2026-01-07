/**
 * @format
 */

import { AppRegistry } from 'react-native';
import App from './App';
import { name as appName } from './app.json';


import notifee from '@notifee/react-native';
// import { approveRequest, rejectRequest } from './src/services/a';

notifee.onBackgroundEvent(async ({ detail }) => {
    const { pressAction, notification } = detail;
    const data = notification.data;

    if (pressAction.id === 'accept') {
        console.log("request accept")
        // await approveRequest(data.requestId);
    }

    if (pressAction.id === 'reject') {
        console.log("request accept")
        // await rejectRequest(data.requestId);
    }
});
AppRegistry.registerComponent(appName, () => App);
