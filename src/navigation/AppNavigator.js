import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, Alert, View, Text } from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";

import { getAuth, onAuthChanged } from "../utils/authStorage";
import { navigationRef } from "./NavigationService";

// Screens (Auth Flow)
import CompleteProfileScreen from "../screens/CompleteProfileScreen";
import EnterEmailScreen from "../screens/EnterEmailScreen";
import Login from "../screens/Login";
import OnboardingScreen from "../screens/Onboarding/OnboardingScreen";
import VerifyOtpScreen from "../screens/VerifyOtpScreen";

// Screens (Parent Flow)
import AddChildScreen from "../screens/AddChildScreen";
import AddInviteScreen from "../screens/AddInviteScreen";
import ParentDashboardScreen from "../screens/ParentDashboardScreen";

// Screens (Child Flow)
import ChildDashboardScreen from "../screens/ChildDashboardScreen";
import ConnectToParentScreen from "../screens/ConnectToParentScreen";
import ConnectedSuccessScreen from "../screens/ConnectedSuccessScreen";

// Firebase + Notifications
import getFcmToken from "../services/fcm.js";
import { notificationApi, useSaveFcmTokenMutation } from "../redux/api/notificationApi";
import messaging from "@react-native-firebase/messaging";
import NotificaitonScreen from "../screens/NotificationScreen.jsx";
import { store } from "../redux/store.js";
import ApproveConnectionScreen from "../screens/ApproveConnectionScreen.jsx";
import showConnectionNotification from "../services/showConnectionNotification.js";
import createChannels from "../services/notificationChannels.js";
import notifee, { EventType } from "@notifee/react-native";
import ParentFullMapScreen from '../components/map/ParentFullMapScreen.jsx'
import AddSafeZoneScreen from '../components/ParentDasboard/AddSafeZoneScreen.jsx'
const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// ====================================================
// ✅ PARENT BOTTOM TABS NAVIGATION
// ====================================================
function ParentTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,

        // ✅ Tab bar UI customization
        tabBarShowLabel: true,
        tabBarStyle: { backgroundColor: "#fff" },
        tabBarLabelStyle: {
          fontFamily: "Roboto-Regular",
          fontSize: 12,
          color: "#000",
        },

        // ✅ Tab icons based on route name
        tabBarIcon: ({ focused, color }) => {
          let iconName;

          if (route.name === "Home") iconName = focused ? "home" : "home-outline";
          else if (route.name === "History") iconName = focused ? "time" : "time-outline";
          else if (route.name === "Geofencing") iconName = focused ? "map" : "map-outline";
          else if (route.name === "Summary") iconName = focused ? "stats-chart" : "stats-chart-outline";

          return <Ionicons name={iconName} size={22} color={color} />;
        },

        // ✅ Active / Inactive colors
        tabBarActiveTintColor: "#007BFF",
        tabBarInactiveTintColor: "#888",
      })}
    >
      {/* ✅ For now all tabs open same ParentDashboardScreen */}
      <Tab.Screen name="Home" component={ParentDashboardScreen} />
      <Tab.Screen name="History" component={ParentDashboardScreen} />
      <Tab.Screen name="Geofencing" component={ParentDashboardScreen} />
      <Tab.Screen name="Summary" component={ParentDashboardScreen} />
    </Tab.Navigator>
  );
}

// ====================================================
// ✅ CHILD TABS (Future Use)
// ====================================================
function ChildTabs() {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false }}>
      <Tab.Screen name="Home" component={ChildDashboardScreen} />
    </Tab.Navigator>
  );
}

// ====================================================
// ✅ SPLASH SCREEN (Loader) -> While checking auth
// ====================================================
const SplashScreen = () => (
  <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
    <ActivityIndicator size="large" color="#007BFF" />
  </View>
);

// ====================================================
// ✅ MAIN APP NAVIGATOR
// ====================================================
const AppNavigator = () => {
  // ✅ userRole decides which flow will load
  // "auth"   -> onboarding + login flow
  // "parent" -> parent dashboard flow
  // "child"  -> child connect/dashboard flow
  const [userRole, setUserRole] = useState(null);

  // ✅ appReady means auth storage is checked once and app can render navigation
  const [appReady, setAppReady] = useState(false);

  // ====================================================
  // ✅ AUTH CHECK ON APP START
  // ====================================================
  useEffect(() => {
    // ✅ checkAuth -> local storage / keychain se auth data nikaalta hai
    const checkAuth = async () => {
      const auth = await getAuth();

      // ✅ If token and role exists -> user logged in
      if (auth?.tokens?.accessToken && auth?.user?.role) {
        setUserRole(auth.user.role);
      } else {
        // ✅ Otherwise open auth flow
        setUserRole("auth");
      }

      // ✅ auth check complete -> allow app navigation
      setAppReady(true);
    };

    // ✅ If auth changes (login/logout) -> UI re-check
    const handleChange = () => {
      console.log("🔥 Auth changed — updating UI");
      checkAuth();
    };

    // ✅ Listen for auth change event
    const unsubscribe = onAuthChanged(handleChange);

    // ✅ Initial auth check
    checkAuth();

    // ✅ cleanup listener
    return () => unsubscribe?.();
  }, []);

  // ====================================================
  // ✅ FIREBASE / FCM SETUP
  // ====================================================

  // ✅ Mutation to save token in backend
  const [saveFcmToken] = useSaveFcmTokenMutation();

  // ----------------------------------------------------
  // ✅ 1) Initial FCM token save (only when logged in)
  // ----------------------------------------------------
  useEffect(() => {
    // ✅ If user is not logged in or auth screen -> dont save token
    if (!userRole || userRole === "auth") return;

    (async () => {
      const token = await getFcmToken();

      if (token) {
        // ⚠️ This alert shows your token (Debug)
        Alert.alert(token);

        // ✅ Save FCM token to backend
        saveFcmToken({ token });
      }
    })();
  }, [userRole]);

  // ----------------------------------------------------
  // ✅ 2) Create notification channels (Android)
  // ----------------------------------------------------
  useEffect(() => {
    (async () => {
      try {
        // ✅ Create Notifee channels (importance + settings)
        await createChannels();

        // ✅ Debug: print all channels
        const channels = await notifee.getChannels();
        console.log("📌 ALL CHANNELS:", channels);
      } catch (e) {
        console.log("❌ getChannels error:", e);
      }
    })();
  }, []);

  // ----------------------------------------------------
  // ✅ 3) Foreground message listener (App open)
  // ----------------------------------------------------
  useEffect(() => {
    // ✅ When app is in foreground and message arrives
    const unsubscribe = messaging().onMessage(async (remoteMessage) => {
      console.log("✅ FOREGROUND REMOTE:", remoteMessage);
      console.log("✅ FOREGROUND DATA:", remoteMessage?.data);

      // ✅ Show local notification using Notifee
      // (Custom notification with requestId / childId data)
      showConnectionNotification(remoteMessage);
    });

    // ✅ cleanup
    return unsubscribe;
  }, []);

  // ----------------------------------------------------
  // ✅ 4) Token refresh listener (FCM token changes)
  // ----------------------------------------------------
  useEffect(() => {
    // ✅ Only for logged in users
    if (!userRole || userRole === "auth") return;

    const unsubscribe = messaging().onTokenRefresh(async (newToken) => {
      // ✅ Save updated token to backend
      saveFcmToken({ token: newToken });
    });

    return unsubscribe;
  }, [userRole]);

  // ====================================================
  // ✅ DEEP LINKING CONFIG
  // ====================================================
  const linking = {
    prefixes: ["parenttracker://", "https://parenttracker.netlify.app"],
    config: {
      screens: {
        // ✅ root path open -> "child" screen
        // Example:
        // parenttracker://
        child: {
          path: "", // root path
          parse: {
            code: (code) => code,
          },
        },
      },
    },
  };

  // ====================================================
  // ✅ NOTIFEE CLICK HANDLER (Foreground Notifications)
  // ====================================================
  useEffect(() => {
    // ✅ Detect notification click when app is open (foreground)
    const unsub = notifee.onForegroundEvent(({ type, detail }) => {
      const { pressAction, notification } = detail;

      // ✅ If user clicked the notification
      if (type === EventType.PRESS && pressAction?.id === "default") {
        console.log("notification", notification)
        // ✅ Navigate to approve screen with payload data
        navigationRef.current?.navigate("approve-connection", {
          requestId: notification?.data?.requestId,
          childId: notification?.data?.childId,
        });
      }
    });

    return unsub;
  }, []);

  // ====================================================
  // ✅ NOTIFEE INITIAL NOTIFICATION (Killed state)
  // ====================================================
  useEffect(() => {
    (async () => {
      // ✅ If app opened from notification (killed/background)
      const initial = await notifee.getInitialNotification();
      console.log(initial, "initial")
      if (initial) {
        navigationRef.current?.navigate("approve-connection", {
          requestId: initial.notification?.data?.requestId,
          childId: initial.notification?.data?.childId,
        });
      }
    })();
  }, []);

  // ====================================================
  // ✅ IF APP NOT READY -> SHOW LOADER
  // ====================================================
  if (!appReady) return <SplashScreen />;

  // ====================================================
  // ✅ MAIN NAVIGATION
  // ====================================================
  return (
    <NavigationContainer
      ref={navigationRef}
      linking={linking}
      fallback={<Text>Loading...</Text>}
    >
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {/* ====================================================
            🔵 AUTH FLOW (when userRole = auth)
        ==================================================== */}
        {userRole === "auth" && (
          <>
            <Stack.Screen name="onboarding" component={OnboardingScreen} />
            <Stack.Screen name="login" component={Login} />
            <Stack.Screen name="EnterEmail" component={EnterEmailScreen} />
            <Stack.Screen name="VerifyOtp" component={VerifyOtpScreen} />
            <Stack.Screen name="CompleteProfile" component={CompleteProfileScreen} />
          </>
        )}

        {/* ====================================================
            🟢 PARENT FLOW (when userRole = parent)
        ==================================================== */}
        {userRole === "parent" && (
          <>


            <Stack.Screen name="parent-dashboard" component={ParentTabs} />

            {/* ✅ ADD THIS */}
            <Stack.Screen
              name="parent-full-map"
              component={ParentFullMapScreen}
              options={{
                headerShown: false,
                presentation: "fullScreenModal", // 🔥 smooth animation
              }}
            />

            {/* ✅ Parent invite + child add flow */}
            <Stack.Screen name="add-invite" component={AddInviteScreen} />

            <Stack.Screen
              name="add-child-screen"
              component={AddChildScreen}
              options={{
                headerShown: true,
                title: "Add Child",
                headerTitleAlign: "center",
                headerTitleStyle: {
                  fontFamily: "Roboto-Regular",
                  fontSize: 18,
                  color: "#000",
                },
              }}
            />

            {/* ✅ Notification flows */}
            <Stack.Screen name="approve-connection" component={ApproveConnectionScreen} />
            <Stack.Screen name="notificaton-screen" component={NotificaitonScreen} />




            <Stack.Screen
              name="add-safe-zone"
              component={AddSafeZoneScreen}
              options={{ headerShown: false }}
            />
          </>
        )}

        {/* ====================================================
            🟠 CHILD FLOW (when userRole = child)
        ==================================================== */}
        {userRole === "child" && (
          <>
            <Stack.Screen
              name="child"
              component={ConnectToParentScreen}
              options={{
                headerShown: true,
                title: "Connect To Parent",
                headerTitleAlign: "center",
                headerTitleStyle: {
                  fontFamily: "Roboto-Regular",
                  fontSize: 18,
                  color: "#000",
                },
              }}
            />

            <Stack.Screen name="parent-child-connect" component={ConnectedSuccessScreen} />
            <Stack.Screen name="child-dashboard" component={ChildDashboardScreen} />

          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
