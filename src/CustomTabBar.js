// import React from "react";
// import { View, Text, TouchableOpacity, Dimensions } from "react-native";
// import { useSafeAreaInsets } from "react-native-safe-area-context";
// import ArcCarousel from "./ArcCarousel";

// const { width } = Dimensions.get("window");
// const scale = (s) => (width / 375) * s;

// export default function CustomTabBar({ state, navigation }) {
//     const insets = useSafeAreaInsets();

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
//         <View style={{ paddingBottom: insets.bottom }}>

//             {/* 🔥 Floating Arc */}
//             <ArcCarousel data={parentSteps} navigation={navigation} />

//             {/* 🔥 Bottom Sheet Style Tab */}
//             <View
//                 style={{
//                     height: scale(65),
//                     backgroundColor: "#fff",
//                     borderTopLeftRadius: 28,
//                     borderTopRightRadius: 28,
//                     flexDirection: "row",
//                     alignItems: "center",
//                     justifyContent: "space-between",
//                     paddingHorizontal: scale(10),

//                     elevation: 15,
//                 }}
//             >
//                 {state.routes.map((route, index) => {
//                     const isFocused = state.index === index;
//                     const isCenter =
//                         index === Math.floor(state.routes.length / 2);

//                     // ⭐ CENTER FAB
//                     if (isCenter) {
//                         return (
//                             <TouchableOpacity
//                                 key={route.key}
//                                 onPress={() => navigation.navigate(route.name)}
//                                 activeOpacity={0.9}
//                                 style={{
//                                     width: scale(64),
//                                     height: scale(64),
//                                     borderRadius: 100,
//                                     backgroundColor: "#2563EB",
//                                     justifyContent: "center",
//                                     alignItems: "center",
//                                     marginTop: -scale(32),

//                                     zIndex: 50,
//                                     elevation: 50,
//                                 }}
//                             >
//                                 <Text style={{ color: "#fff", fontWeight: "bold" }}>
//                                     {route.name[0]}
//                                 </Text>
//                             </TouchableOpacity>
//                         );
//                     }

//                     // ⭐ NORMAL TABS
//                     return (
//                         <TouchableOpacity
//                             key={route.key}
//                             onPress={() => navigation.navigate(route.name)}
//                             style={{
//                                 flex: 1,
//                                 alignItems: "center",
//                                 justifyContent: "center",
//                             }}
//                         >
//                             <View
//                                 style={{
//                                     width: 6,
//                                     height: 6,
//                                     borderRadius: 3,
//                                     marginBottom: 4,
//                                     backgroundColor: isFocused ? "#2563EB" : "#CBD5E1",
//                                 }}
//                             />

//                             <Text
//                                 style={{
//                                     fontSize: scale(11),
//                                     color: isFocused ? "#2563EB" : "#64748B",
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
import { View, Text, TouchableOpacity, Dimensions } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import ArcCarousel from "./ArcCarousel";

const { width } = Dimensions.get("window");
const scale = (s) => (width / 375) * s;

export default function CustomTabBar({ state, navigation }) {
    const insets = useSafeAreaInsets();

    const steps = [
        "Home",
        "History",
        "Geo",
        "Summary",
        "Report",
        "Alert",
        "More",
        "Home",
        "History",
        "Geo",
        "Summary",
        "Report",
        "Alert",
        "More",
    ];

    return (
        <View style={{ paddingBottom: insets.bottom }}>

            {/* 🔥 Arc */}
            <ArcCarousel data={steps} navigation={navigation} />

            {/* 🔥 Bottom Sheet */}
            <View
                style={{
                    height: scale(62),
                    backgroundColor: "#fff",
                    borderTopLeftRadius: 28,
                    borderTopRightRadius: 28,
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "space-between",
                    paddingHorizontal: scale(10),
                    elevation: 20,
                }}
            >
                {state.routes.map((route, index) => {
                    const focused = state.index === index;
                    const center = index === Math.floor(state.routes.length / 2);

                    // ⭐ Center FAB
                    if (center) {
                        return (
                            <TouchableOpacity
                                key={route.key}
                                onPress={() => navigation.navigate(route.name)}
                                style={{
                                    width: scale(60),
                                    height: scale(60),
                                    borderRadius: 100,
                                    backgroundColor: "#2563EB",
                                    justifyContent: "center",
                                    alignItems: "center",

                                    marginTop: -scale(36), // ⭐ lift up
                                    elevation: 40,
                                    zIndex: 40,
                                }}
                            >
                                <Text style={{ color: "#fff", fontWeight: "bold" }}>
                                    {route.name[0]}
                                </Text>
                            </TouchableOpacity>
                        );
                    }

                    // ⭐ normal tabs
                    return (
                        <TouchableOpacity
                            key={route.key}
                            onPress={() => navigation.navigate(route.name)}
                            style={{ flex: 1, alignItems: "center" }}
                        >
                            <Text
                                style={{
                                    fontSize: scale(11),
                                    color: focused ? "#2563EB" : "#94A3B8",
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
