



import React from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { navigate } from "../../navigation/NavigationService";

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



                {/* SAFE ZONE BUTTON */}
                <TouchableOpacity
                    style={styles.safeBtn}
                    onPress={() =>
                        navigate("add-safe-zone", {
                            childId: child._id,
                            childName: child.name
                        })
                    }
                >
                    <Ionicons name="shield-checkmark-outline" size={16} color="#fff" />
                    <Text style={styles.safeBtnText}>Add Safe Zone</Text>
                </TouchableOpacity>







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

    safeBtn: {
        marginTop: 8,
        backgroundColor: "#007BFF",
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 8
    },
    safeBtnText: {
        color: "#fff",
        marginLeft: 6,
        fontSize: 12
    }
});
