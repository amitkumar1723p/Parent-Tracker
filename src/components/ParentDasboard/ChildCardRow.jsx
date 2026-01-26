// import React from "react";
// import { View, Text, StyleSheet, Image } from "react-native";
// import Ionicons from "react-native-vector-icons/Ionicons";

// /**
//  * ✅ ChildCardRow
//  * child expected shape (backend):
//  * {
//  *   _id,
//  *   name,
//  *   email,
//  *   avatarUrl,
//  *
//  *   batteryLevel,
//  *   coordinates
//  * }
//  */
// export default function ChildCardRow({ child }) {

//     console.log(child, "child")
//     const name = child?.name || "Unnamed";
//     const avatar = child?.avatarUrl || "https://randomuser.me/api/portraits/lego/1.jpg";
//     const battery = child?.batteryLevel != null ? `${child.batteryLevel}%` : "--";
//     const location = child?.coordinates
//         ? `Lat: ${child.coordinates.lat}, Lng: ${child.coordinates.lng}`
//         : "Location not available";

//     // ✅ status decide (optional simple logic)
//     const status = child?.coordinates ? "safe" : "no coordinates";

//     return (
//         <View style={styles.childRow}>
//             <Image source={{ uri: avatar }} style={styles.childAvatar} />

//             <View style={{ flex: 1, marginLeft: 10 }}>
//                 <Text style={styles.childName}>{name}</Text>
//                 <Text style={styles.childLocation}>{location}</Text>

//                 <View style={styles.childStatusRow}>
//                     <Ionicons name="battery-charging" size={14} color="#28A745" />
//                     <Text style={styles.childBattery}>{battery}</Text>

//                     <View
//                         style={[
//                             styles.statusBadge,
//                             status === "safe"
//                                 ? { backgroundColor: "#E8F8F1" }
//                                 : { backgroundColor: "#E0ECFF" },
//                         ]}
//                     >
//                         <Text
//                             style={[
//                                 styles.statusText,
//                                 status === "safe"
//                                     ? { color: "#28A745" }
//                                     : { color: "#007BFF" },
//                             ]}
//                         >
//                             {status}
//                         </Text>
//                     </View>
//                 </View>
//             </View>

//             <Text style={styles.childTime}>Live (static)</Text>
//         </View>
//     );
// }

// const styles = StyleSheet.create({
//     childRow: {
//         flexDirection: "row",
//         alignItems: "center",
//         marginTop: 14,
//     },
//     childAvatar: { width: 50, height: 50, borderRadius: 14 },
//     childName: {
//         fontSize: 15,
//         fontFamily: "Roboto-Bold",
//         color: "#111",
//     },
//     childLocation: {
//         fontSize: 13,
//         color: "#666",
//         marginTop: 2,
//         fontFamily: "Roboto-Regular",
//     },
//     childStatusRow: {
//         flexDirection: "row",
//         alignItems: "center",
//         marginTop: 6,
//     },
//     childBattery: {
//         fontSize: 12,
//         marginLeft: 6,
//         marginRight: 10,
//         color: "#111",
//         fontFamily: "Roboto-Regular",
//     },
//     statusBadge: {
//         borderRadius: 10,
//         paddingVertical: 2,
//         paddingHorizontal: 8,
//     },
//     statusText: {
//         fontSize: 12,
//         fontFamily: "Roboto-SemiBold",
//     },
//     childTime: {
//         fontSize: 12,
//         color: "#888",
//         fontFamily: "Roboto-Regular",
//     },
// });



import React from "react";
import { View, Text, StyleSheet, Image } from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";

function getStatusBadge(status) {
    if (status === "RUNNING") return { bg: "#FFE8E8", color: "#FF3B30", text: "running" };
    if (status === "MOVING") return { bg: "#E0ECFF", color: "#007BFF", text: "moving" };
    return { bg: "#E8F8F1", color: "#28A745", text: "stopped" };
}

export default function ChildCardRow({ child }) {
    const name = child?.name || "Unnamed";
    const avatar = child?.avatarUrl || "https://randomuser.me/api/portraits/lego/1.jpg";

    const battery = child?.batteryLevel != null ? `${child.batteryLevel}%` : "--";

    const statusData = getStatusBadge(child?.movementStatus);

    const hasLocation =
        typeof child?.coordinates?.lat === "number" &&
        typeof child?.coordinates?.lng === "number";

    const locationText = hasLocation
        ? `Lat: ${child.coordinates.lat.toFixed(4)}, Lng: ${child.coordinates.lng.toFixed(4)}`
        : "Location not available";

    return (
        <View style={styles.childRow}>
            <Image source={{ uri: avatar }} style={styles.childAvatar} />

            <View style={{ flex: 1, marginLeft: 10 }}>
                <Text style={styles.childName}>{name}</Text>
                <Text style={styles.childLocation}>{locationText}</Text>

                <View style={styles.childStatusRow}>
                    <Ionicons name="battery-charging" size={14} color="#28A745" />
                    <Text style={styles.childBattery}>{battery}</Text>

                    <View style={[styles.statusBadge, { backgroundColor: statusData.bg }]}>
                        <Text style={[styles.statusText, { color: statusData.color }]}>
                            {statusData.text}
                        </Text>
                    </View>
                </View>
            </View>

            <Text style={styles.childTime}>Live</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    childRow: { flexDirection: "row", alignItems: "center", marginTop: 14 },
    childAvatar: { width: 50, height: 50, borderRadius: 14 },
    childName: { fontSize: 15, fontFamily: "Roboto-Bold", color: "#111" },
    childLocation: { fontSize: 13, color: "#666", marginTop: 2, fontFamily: "Roboto-Regular" },
    childStatusRow: { flexDirection: "row", alignItems: "center", marginTop: 6 },
    childBattery: {
        fontSize: 12,
        marginLeft: 6,
        marginRight: 10,
        color: "#111",
        fontFamily: "Roboto-Regular",
    },
    statusBadge: { borderRadius: 10, paddingVertical: 2, paddingHorizontal: 8 },
    statusText: { fontSize: 12, fontFamily: "Roboto-SemiBold" },
    childTime: { fontSize: 12, color: "#888", fontFamily: "Roboto-Regular" },
});
