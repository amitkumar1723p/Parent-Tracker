// import React from "react";
// import { View, Text, TouchableOpacity } from "react-native";
// import Icon from "react-native-vector-icons/Ionicons";
// import { useSafeAreaInsets } from "react-native-safe-area-context";
// import ArcCarousel from './ArcCarousel'
// export default function CustomTabBar({ state, navigation }) {
//     const insets = useSafeAreaInsets();

//     const getIcon = (routeName, focused) => {
//         const icons = {
//             // Parent
//             Home: focused ? "home" : "home-outline",
//             History: focused ? "time" : "time-outline",
//             Geofencing: focused ? "map" : "map-outline",
//             Summary: focused ? "stats-chart" : "stats-chart-outline",

//             // Child
//             SOS: focused ? "alert" : "alert-outline",
//             Battery: focused ? "battery-full" : "battery-half-outline",
//             Settings: focused ? "settings" : "settings-outline",

//             // Tracking / main app
//             Categories: focused ? "grid" : "grid-outline",
//             Trending: focused ? "trending-up" : "trending-up-outline",
//             More: focused ? "person" : "person-outline",
//         };

//         return icons[routeName] || "ellipse-outline";
//     };
//     const parentSteps = [
//         "Home",
//         "History",
//         "Geo",
//         "Summary",
//         "Report",
//         "Alert",
//         "More",
//     ];
//     return (

//         <View style={{ height: 130 + insets.bottom }}>

//             <ArcCarousel data={parentSteps} />

//             <View
//                 style={{
//                     height: 75 + insets.bottom,
//                     paddingBottom: insets.bottom,
//                     backgroundColor: "#fff",
//                     borderTopLeftRadius: 26,
//                     borderTopRightRadius: 26,
//                     flexDirection: "row",
//                     alignItems: "center",
//                     justifyContent: "space-between",
//                     paddingHorizontal: 12,
//                     elevation: 14,
//                 }}
//             >
//                 {state.routes.map((route, index) => {
//                     const isFocused = state.index === index;

//                     // 🔥 Center Floating Button (3rd tab auto)
//                     const isCenter = index === Math.floor(state.routes.length / 2);

//                     if (isCenter) {
//                         return (
//                             <TouchableOpacity
//                                 key={route.key}
//                                 activeOpacity={0.9}
//                                 onPress={() => navigation.navigate(route.name)}
//                                 style={{
//                                     width: 90,
//                                     height: 90,
//                                     borderRadius: 45,
//                                     backgroundColor: "#2563EB",
//                                     justifyContent: "center",
//                                     alignItems: "center",
//                                     marginTop: -60,
//                                     elevation: 15,
//                                 }}
//                             >
//                                 <Icon name={getIcon(route.name, true)} size={30} color="#fff" />
//                             </TouchableOpacity>
//                         );
//                     }

//                     return (
//                         <TouchableOpacity
//                             key={route.key}
//                             activeOpacity={0.7}
//                             onPress={() => navigation.navigate(route.name)}
//                             style={{
//                                 flex: 1,
//                                 alignItems: "center",
//                                 justifyContent: "center",
//                             }}
//                         >
//                             {/* <Icon
//                                 name={getIcon(route.name, isFocused)}
//                                 size={24}
//                                 color={isFocused ? "#2563EB" : "#9CA3AF"}
//                             /> */}

//                             <Text
//                                 style={{
//                                     fontSize: 12,
//                                     marginTop: 4,
//                                     color: isFocused ? "#2563EB" : "#9CA3AF",
//                                 }}
//                             >
//                                 {route.name.replace("Tab", "")}
//                             </Text>
//                         </TouchableOpacity>
//                     );
//                 })}
//             </View>
//         </View>
//     );
// }

import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import ArcCarousel from "./ArcCarousel";

export default function CustomTabBar({ state, navigation }) {
    const insets = useSafeAreaInsets();

    const parentSteps = [
        "Home",
        "History",
        "Geo",
        "Summary",
        "Report",
        "Alert",
        "More",
    ];

    return (
        <View style={{ paddingBottom: insets.bottom, }}>

            {/* 🔥 Arc Carousel */}
            <ArcCarousel data={parentSteps} />

            {/* 🔥 Tab Bar */}
            <View
                style={{
                    height: 75,

                    backgroundColor: "#fff",
                    borderTopLeftRadius: 26,
                    borderTopRightRadius: 26,
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "space-between",
                    paddingHorizontal: 12,
                    elevation: 14,
                }}
            >
                {state.routes.map((route, index) => {
                    const isFocused = state.index === index;

                    const isCenter =
                        index === Math.floor(state.routes.length / 2);

                    // 🔵 CENTER FLOATING BUTTON (icon removed)
                    if (isCenter) {
                        return (
                            <TouchableOpacity
                                key={route.key}
                                activeOpacity={0.9}
                                onPress={() => navigation.navigate(route.name)}
                                style={{
                                    width: 90,
                                    height: 90,
                                    borderRadius: 45,
                                    backgroundColor: "#2563EB",
                                    justifyContent: "center",
                                    alignItems: "center",
                                    marginTop: -60,
                                    elevation: 15,
                                }}
                            >
                                {/* 🔥 Just text instead of icon */}
                                <Text style={{ color: "#fff", fontSize: 14, fontWeight: "bold" }}>
                                    {route.name[0]}
                                </Text>
                            </TouchableOpacity>
                        );
                    }

                    // 🔵 NORMAL TABS (text only)
                    return (
                        <TouchableOpacity
                            key={route.key}
                            activeOpacity={0.7}
                            onPress={() => navigation.navigate(route.name)}
                            style={{
                                flex: 1,
                                alignItems: "center",
                                justifyContent: "center",
                            }}
                        >
                            {/* 🔥 Small circle instead of icon */}
                            <View
                                style={{
                                    width: 8,
                                    height: 8,
                                    borderRadius: 4,
                                    marginBottom: 4,
                                    backgroundColor: isFocused ? "#2563EB" : "#9CA3AF",
                                }}
                            />

                            <Text
                                style={{
                                    fontSize: 12,
                                    color: isFocused ? "#2563EB" : "#9CA3AF",
                                }}
                            >
                                {route.name.replace("Tab", "")}
                            </Text>
                        </TouchableOpacity>
                    );
                })}
            </View>
        </View>
    );
}

